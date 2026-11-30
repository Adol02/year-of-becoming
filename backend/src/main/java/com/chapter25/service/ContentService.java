package com.chapter25.service;

import com.chapter25.domain.Models.AboutProfile;
import com.chapter25.domain.Models.BucketItem;
import com.chapter25.domain.Models.Chapter;
import com.chapter25.domain.Models.Experiment;
import com.chapter25.domain.Models.Fact;
import com.chapter25.domain.Models.FutureLetter;
import com.chapter25.domain.Models.Goal;
import com.chapter25.domain.Models.GuestbookMessage;
import com.chapter25.domain.Models.JournalEntry;
import com.chapter25.domain.Models.Lesson;
import com.chapter25.domain.Models.LifeMetric;
import com.chapter25.domain.Models.NowCard;
import com.chapter25.domain.Models.Photo;
import com.chapter25.domain.Models.SiteSettings;
import com.chapter25.domain.Models.VisionCard;
import com.chapter25.domain.Models.WishlistItem;
import com.chapter25.domain.Models.WishlistReservation;
import com.chapter25.repo.AboutProfileRepository;
import com.chapter25.repo.BucketItemRepository;
import com.chapter25.repo.ChapterRepository;
import com.chapter25.repo.ExperimentRepository;
import com.chapter25.repo.FactRepository;
import com.chapter25.repo.FutureLetterRepository;
import com.chapter25.repo.GoalRepository;
import com.chapter25.repo.GuestbookMessageRepository;
import com.chapter25.repo.JournalEntryRepository;
import com.chapter25.repo.LessonRepository;
import com.chapter25.repo.LifeMetricRepository;
import com.chapter25.repo.NowCardRepository;
import com.chapter25.repo.PhotoRepository;
import com.chapter25.repo.SiteSettingsRepository;
import com.chapter25.repo.VisionCardRepository;
import com.chapter25.repo.WishlistItemRepository;
import com.chapter25.repo.WishlistReservationRepository;
import com.chapter25.web.Requests.AboutRequest;
import com.chapter25.web.Requests.BucketRequest;
import com.chapter25.web.Requests.ChapterRequest;
import com.chapter25.web.Requests.ExperimentRequest;
import com.chapter25.web.Requests.FactRequest;
import com.chapter25.web.Requests.GoalRequest;
import com.chapter25.web.Requests.GuestbookRequest;
import com.chapter25.web.Requests.JournalRequest;
import com.chapter25.web.Requests.LessonRequest;
import com.chapter25.web.Requests.LetterRequest;
import com.chapter25.web.Requests.MetricRequest;
import com.chapter25.web.Requests.NowRequest;
import com.chapter25.web.Requests.PhotoRequest;
import com.chapter25.web.Requests.SettingsRequest;
import com.chapter25.web.Requests.VisionRequest;
import com.chapter25.web.Requests.WishlistRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Service
@Transactional
public class ContentService {
    public static final ZoneId CLOCK = ZoneId.of("Asia/Kolkata");
    private static final Set<String> GOAL_STATUS = Set.of("NOT_STARTED", "IN_PROGRESS", "COMPLETED", "ON_HOLD");
    private static final Set<String> WISH_STATUS = Set.of("DREAMING", "ON_WISHLIST", "RECEIVED", "PURCHASED");
    private static final Set<String> PRIORITY = Set.of("LOW", "MEDIUM", "HIGH");
    private static final Set<String> STAGES = Set.of("IDEA", "RESEARCHING", "PLANNING", "BUILDING", "LAUNCHED", "PAUSED");
    private static final Set<String> PHOTO_CATS = Set.of("FAMILY", "FRIENDS", "TRAVEL", "CELEBRATIONS", "EVERYDAY", "ADVENTURES", "MILESTONES");
    private static final Set<String> NOTE_KINDS = Set.of("BIRTHDAY", "MEMORY", "ADVICE");
    private static final Set<String> CHAPTER_STATUS = Set.of("ACTIVE", "UPCOMING", "ARCHIVED");

    private final SiteSettingsRepository settingsRepo;
    private final AboutProfileRepository aboutRepo;
    private final FactRepository facts;
    private final VisionCardRepository vision;
    private final GoalRepository goals;
    private final WishlistItemRepository wishlist;
    private final WishlistReservationRepository reservations;
    private final BucketItemRepository bucket;
    private final NowCardRepository nowCards;
    private final ExperimentRepository experiments;
    private final JournalEntryRepository journal;
    private final LessonRepository lessons;
    private final FutureLetterRepository letters;
    private final PhotoRepository photos;
    private final GuestbookMessageRepository guestbook;
    private final ChapterRepository chapters;
    private final LifeMetricRepository metrics;
    private final RateLimiter rateLimiter;

    public ContentService(
            SiteSettingsRepository settingsRepo,
            AboutProfileRepository aboutRepo,
            FactRepository facts,
            VisionCardRepository vision,
            GoalRepository goals,
            WishlistItemRepository wishlist,
            WishlistReservationRepository reservations,
            BucketItemRepository bucket,
            NowCardRepository nowCards,
            ExperimentRepository experiments,
            JournalEntryRepository journal,
            LessonRepository lessons,
            FutureLetterRepository letters,
            PhotoRepository photos,
            GuestbookMessageRepository guestbook,
            ChapterRepository chapters,
            LifeMetricRepository metrics,
            RateLimiter rateLimiter) {
        this.settingsRepo = settingsRepo;
        this.aboutRepo = aboutRepo;
        this.facts = facts;
        this.vision = vision;
        this.goals = goals;
        this.wishlist = wishlist;
        this.reservations = reservations;
        this.bucket = bucket;
        this.nowCards = nowCards;
        this.experiments = experiments;
        this.journal = journal;
        this.lessons = lessons;
        this.letters = letters;
        this.photos = photos;
        this.guestbook = guestbook;
        this.chapters = chapters;
        this.metrics = metrics;
        this.rateLimiter = rateLimiter;
    }

    public Map<String, Object> home() {
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("settings", publicSettings(settings()));
        body.put("numbers", numbers());
        body.put("goals", goalSummary());
        body.put("chapters", chapters.findAllByOrderBySortOrderAsc());
        return body;
    }

    public SettingsPublic publicSettings(SiteSettings site) {
        return new SettingsPublic(
                site.ownerName,
                site.birthday,
                site.chapterNumber,
                site.chapterSpan,
                site.tagline,
                site.altTagline,
                site.instagramUrl,
                site.annotationDate,
                site.heroSupport,
                site.heroSecond,
                site.welcomeTitle,
                site.welcomeBody,
                site.letterUnlockDate);
    }

    public List<NumberView> numbers() {
        Map<String, LifeMetric> byKey = new LinkedHashMap<>();
        for (LifeMetric metric : metrics.findAllByOrderBySortOrderAsc()) {
            byKey.put(metric.metricKey, metric);
        }
        long launched = experiments.countByStage("LAUNCHED");
        GoalSummary summary = goalSummary();
        List<NumberView> rows = new ArrayList<>();
        rows.add(new NumberView("age", "Age", String.valueOf(settings().chapterNumber)));
        rows.add(metricRow(byKey.get("books"), "books", "Books to read", 0));
        rows.add(metricRow(byKey.get("places"), "places", "Places to visit", 0));
        rows.add(new NumberView("goals", "Goals to achieve", String.valueOf(Math.max(0, summary.total() - summary.completed()))));
        rows.add(metricRow(byKey.get("skills"), "skills", "New skills to learn", 0));
        LifeMetric business = byKey.get("businesses");
        int businessTarget = business == null || business.targetValue == null ? 3 : business.targetValue;
        rows.add(new NumberView("businesses", business == null ? "Businesses to experiment with" : business.label,
                String.valueOf(Math.max(0, businessTarget - (int) launched))));
        LifeMetric memories = byKey.get("memories");
        rows.add(new NumberView("memories", memories == null ? "Memories to create" : memories.label, "Unlimited"));
        return rows;
    }

    public GoalSummary goalSummary() {
        return new GoalSummary(goals.countByVisibleTrueAndStatus("COMPLETED"), goals.countByVisibleTrue());
    }

    public AboutProfile about() {
        return aboutRepo.findById(1).orElseThrow(() -> missing("About page"));
    }

    public List<Fact> facts() { return facts.findAllByOrderByPositionAsc(); }
    public List<VisionCard> vision() { return vision.findAllByOrderBySortOrderAscIdAsc(); }
    public List<Goal> publicGoals() { return goals.findByVisibleTrueOrderByIdAsc(); }
    public List<Goal> allGoals() { return goals.findAllByOrderByIdAsc(); }

    public List<WishlistView> wishlist() {
        List<WishlistView> views = new ArrayList<>();
        for (WishlistItem item : wishlist.findAllByOrderBySortOrderAscIdAsc()) {
            views.add(toWish(item));
        }
        return views;
    }

    public WishlistView reserve(Long id, String ip) {
        rateLimiter.check("reserve:" + ip, 20, java.time.Duration.ofHours(1));
        WishlistItem item = wishlist.findById(id).orElseThrow(() -> missing("Wishlist item"));
        if ("RECEIVED".equals(item.status) || "PURCHASED".equals(item.status)) {
            throw bad("This one is no longer waiting.");
        }
        if (reservations.existsByItemId(id)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Someone is already planning to get this.");
        }
        WishlistReservation reservation = new WishlistReservation();
        reservation.item = item;
        reservation.createdAt = Instant.now();
        reservations.save(reservation);
        return toWish(item, true);
    }

    public void unreserve(Long id) {
        reservations.deleteByItemId(id);
    }

    public List<BucketItem> bucket() { return bucket.findAllByOrderBySortOrderAscIdAsc(); }
    public List<NowCard> now() { return nowCards.findAllByOrderByIdAsc(); }

    public List<ExperimentPublic> publicExperiments() {
        return experiments.findAllByOrderBySortOrderAscIdAsc().stream().map(this::toExperiment).toList();
    }

    public List<Experiment> allExperiments() { return experiments.findAllByOrderBySortOrderAscIdAsc(); }
    public List<JournalEntry> publicJournal() { return journal.findByPublishedTrueOrderByEntryDateDesc(); }
    public List<JournalEntry> allJournal() { return journal.findAllByOrderByEntryDateDesc(); }
    public List<Lesson> lessons() { return lessons.findAllByOrderByPositionAsc(); }

    public FuturePublic futurePublic() {
        FutureLetter letter = letter();
        SiteSettings site = settings();
        boolean released = letter.releaseOnDate
                && site.letterUnlockDate != null
                && !today().isBefore(site.letterUnlockDate);
        if (!released) {
            return new FuturePublic(site.letterUnlockDate, false, letter.releaseOnDate, null, null, null, null, null, null, null);
        }
        return new FuturePublic(site.letterUnlockDate, true, true, letter.dreaming, letter.afraid, letter.accomplish,
                letter.becomePerson, letter.hopeLife, letter.remember, letter.closing);
    }

    public FutureLetter letter() {
        return letters.findById(1).orElseThrow(() -> missing("Letter"));
    }

    public List<Photo> photos() { return photos.findAllByOrderByTakenOnDescIdAsc(); }

    public List<GuestbookMessage> approvedNotes() {
        return guestbook.findByStatusOrderByCreatedAtAsc("APPROVED");
    }

    public GuestbookMessage addNote(GuestbookRequest request, String ip) {
        if (request.website() != null && !request.website().isBlank()) {
            throw bad("That note could not be pinned.");
        }
        long now = System.currentTimeMillis();
        if (request.startedAt() == null || now - request.startedAt() < 1500 || request.startedAt() > now + 60_000
                || now - request.startedAt() > 1000L * 60 * 120) {
            throw bad("Take a breath, then send the note again.");
        }
        rateLimiter.check("guest:" + ip, 5, java.time.Duration.ofHours(1));
        GuestbookMessage note = new GuestbookMessage();
        note.authorName = optional(request.authorName(), 80);
        note.kind = oneOf(request.kind(), NOTE_KINDS, "Kind of note");
        note.message = required(request.message(), 800, "Message");
        if (note.message.length() < 2) {
            throw bad("Write a little more than that.");
        }
        note.status = "PENDING";
        note.createdAt = Instant.now();
        return guestbook.save(note);
    }

    public List<GuestbookMessage> allNotes() { return guestbook.findAllByOrderByCreatedAtDesc(); }
    public List<Chapter> chapters() { return chapters.findAllByOrderBySortOrderAsc(); }

    public Map<String, Object> surprise() {
        SiteSettings site = settings();
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("heading", site.surpriseHeading);
        body.put("body", site.surpriseBody);
        body.put("signoff", site.surpriseSignoff);
        body.put("ownerName", site.ownerName);
        body.put("annotationDate", site.annotationDate);
        List<Photo> all = photos.findAllByOrderByTakenOnDescIdAsc();
        body.put("photos", all.subList(0, Math.min(8, all.size())));
        return body;
    }

    public Map<String, Object> overview() {
        Map<String, Object> body = new LinkedHashMap<>();
        GoalSummary summary = goalSummary();
        body.put("goalsCompleted", summary.completed());
        body.put("goalsTotal", summary.total());
        body.put("wishlist", wishlist.count());
        long bucketDone = bucket.findAll().stream().filter(item -> item.completed).count();
        body.put("bucketDone", bucketDone);
        body.put("bucketTotal", bucket.count());
        body.put("pendingNotes", guestbook.countByStatus("PENDING"));
        body.put("photos", photos.count());
        body.put("journal", journal.count());
        body.put("experiments", experiments.count());
        body.put("numbers", numbers());
        return body;
    }

    public SiteSettings settings() {
        return settingsRepo.findById(1).orElseThrow(() -> missing("Settings"));
    }

    public SiteSettings updateSettings(SettingsRequest request) {
        SiteSettings site = settings();
        site.ownerName = required(request.ownerName(), 120, "Name");
        if (request.birthday() == null) throw bad("Birthday is required.");
        site.birthday = request.birthday();
        if (request.chapterNumber() < 1 || request.chapterNumber() > 120) throw bad("Chapter number looks wrong.");
        site.chapterNumber = request.chapterNumber();
        site.chapterSpan = required(request.chapterSpan(), 40, "Chapter years");
        site.tagline = required(request.tagline(), 300, "Tagline");
        site.altTagline = optional(request.altTagline(), 400);
        site.instagramUrl = httpUrl(request.instagramUrl(), true);
        site.annotationDate = optional(request.annotationDate(), 80);
        site.heroSupport = optional(request.heroSupport(), 4000);
        site.heroSecond = optional(request.heroSecond(), 4000);
        site.welcomeTitle = optional(request.welcomeTitle(), 4000);
        site.welcomeBody = optional(request.welcomeBody(), 4000);
        site.surpriseHeading = optional(request.surpriseHeading(), 4000);
        site.surpriseBody = optional(request.surpriseBody(), 4000);
        site.surpriseSignoff = optional(request.surpriseSignoff(), 4000);
        site.letterUnlockDate = request.letterUnlockDate();
        site.updatedAt = Instant.now();
        return settingsRepo.save(site);
    }

    public AboutProfile updateAbout(AboutRequest request) {
        AboutProfile about = about();
        about.name = required(request.name(), 120, "Name");
        about.ageLabel = optional(request.ageLabel(), 80);
        about.profession = optional(request.profession(), 240);
        about.personality = optional(request.personality(), 4000);
        about.dreams = optional(request.dreams(), 4000);
        about.priorities = optional(request.priorities(), 4000);
        about.story = optional(request.story(), 4000);
        about.interests = optional(request.interests(), 4000);
        return aboutRepo.save(about);
    }

    public Fact createFact(FactRequest request) { return facts.save(applyFact(new Fact(), request)); }
    public Fact updateFact(Long id, FactRequest request) { return facts.save(applyFact(fact(id), request)); }
    public void deleteFact(Long id) { facts.delete(fact(id)); }

    public VisionCard createVision(VisionRequest request) { return vision.save(applyVision(new VisionCard(), request)); }
    public VisionCard updateVision(Long id, VisionRequest request) { return vision.save(applyVision(vision(id), request)); }
    public void deleteVision(Long id) { vision.delete(vision(id)); }

    public Goal createGoal(GoalRequest request) { return goals.save(applyGoal(new Goal(), request)); }
    public Goal updateGoal(Long id, GoalRequest request) { return goals.save(applyGoal(goal(id), request)); }
    public void deleteGoal(Long id) { goals.delete(goal(id)); }

    public WishlistView createWish(WishlistRequest request) { return toWish(wishlist.save(applyWish(new WishlistItem(), request))); }
    public WishlistView updateWish(Long id, WishlistRequest request) { return toWish(wishlist.save(applyWish(wish(id), request))); }
    public void deleteWish(Long id) { wishlist.delete(wish(id)); }

    public BucketItem createBucket(BucketRequest request) { return bucket.save(applyBucket(new BucketItem(), request)); }
    public BucketItem updateBucket(Long id, BucketRequest request) { return bucket.save(applyBucket(bucketItem(id), request)); }
    public void deleteBucket(Long id) { bucket.delete(bucketItem(id)); }

    public NowCard updateNow(Long id, NowRequest request) {
        NowCard card = nowCards.findById(id).orElseThrow(() -> missing("Now card"));
        card.label = required(request.label(), 80, "Label");
        card.title = optional(request.title(), 200);
        card.body = optional(request.body(), 4000);
        card.updatedOn = today();
        return nowCards.save(card);
    }

    public Experiment createExperiment(ExperimentRequest request) { return experiments.save(applyExperiment(new Experiment(), request)); }
    public Experiment updateExperiment(Long id, ExperimentRequest request) { return experiments.save(applyExperiment(experiment(id), request)); }
    public void deleteExperiment(Long id) { experiments.delete(experiment(id)); }

    public JournalEntry createJournal(JournalRequest request) { return journal.save(applyJournal(new JournalEntry(), request)); }
    public JournalEntry updateJournal(Long id, JournalRequest request) { return journal.save(applyJournal(entry(id), request)); }
    public void deleteJournal(Long id) { journal.delete(entry(id)); }

    public Lesson createLesson(LessonRequest request) { return lessons.save(applyLesson(new Lesson(), request)); }
    public Lesson updateLesson(Long id, LessonRequest request) { return lessons.save(applyLesson(lesson(id), request)); }
    public void deleteLesson(Long id) { lessons.delete(lesson(id)); }

    public FutureLetter updateLetter(LetterRequest request) {
        FutureLetter letter = letter();
        letter.dreaming = optional(request.dreaming(), 4000);
        letter.afraid = optional(request.afraid(), 4000);
        letter.accomplish = optional(request.accomplish(), 4000);
        letter.becomePerson = optional(request.becomePerson(), 4000);
        letter.hopeLife = optional(request.hopeLife(), 4000);
        letter.remember = optional(request.remember(), 4000);
        letter.closing = optional(request.closing(), 4000);
        letter.releaseOnDate = Boolean.TRUE.equals(request.releaseOnDate());
        letter.updatedAt = Instant.now();
        return letters.save(letter);
    }

    public Photo createPhoto(PhotoRequest request) { return photos.save(applyPhoto(new Photo(), request)); }
    public Photo updatePhoto(Long id, PhotoRequest request) { return photos.save(applyPhoto(photo(id), request)); }
    public void deletePhoto(Long id) { photos.delete(photo(id)); }

    public GuestbookMessage moderate(Long id, String status) {
        GuestbookMessage note = guestbook.findById(id).orElseThrow(() -> missing("Note"));
        note.status = oneOf(status, Set.of("APPROVED", "REJECTED", "PENDING"), "Status");
        return guestbook.save(note);
    }

    public void deleteNote(Long id) {
        guestbook.delete(guestbook.findById(id).orElseThrow(() -> missing("Note")));
    }

    public Chapter createChapter(ChapterRequest request) { return chapters.save(applyChapter(new Chapter(), request)); }
    public Chapter updateChapter(Long id, ChapterRequest request) { return chapters.save(applyChapter(chapter(id), request)); }
    public void deleteChapter(Long id) { chapters.delete(chapter(id)); }

    public LifeMetric updateMetric(Long id, MetricRequest request) {
        LifeMetric metric = metrics.findById(id).orElseThrow(() -> missing("Number"));
        metric.label = required(request.label(), 80, "Label");
        metric.targetValue = request.targetValue();
        int progress = request.progressValue() == null ? 0 : request.progressValue();
        if (progress < 0) throw bad("Progress cannot be negative.");
        metric.progressValue = progress;
        metric.unlimited = Boolean.TRUE.equals(request.unlimited());
        return metrics.save(metric);
    }

    public List<LifeMetric> metrics() { return metrics.findAllByOrderBySortOrderAsc(); }

    private Fact applyFact(Fact fact, FactRequest request) {
        fact.position = request.position();
        fact.body = required(request.body(), 4000, "Fact");
        return fact;
    }

    private VisionCard applyVision(VisionCard card, VisionRequest request) {
        card.category = required(request.category(), 80, "Category");
        card.title = required(request.title(), 200, "Title");
        card.description = optional(request.description(), 4000);
        card.imageUrl = imageRef(request.imageUrl());
        card.sortOrder = request.sortOrder() == null ? 0 : request.sortOrder();
        return card;
    }

    private Goal applyGoal(Goal goal, GoalRequest request) {
        goal.category = required(request.category(), 80, "Category");
        goal.title = required(request.title(), 200, "Title");
        goal.description = optional(request.description(), 4000);
        goal.targetDate = request.targetDate();
        int progress = request.progress() == null ? 0 : request.progress();
        if (progress < 0 || progress > 100) throw bad("Progress should be between 0 and 100.");
        String status = oneOf(request.status(), GOAL_STATUS, "Status");
        if ("COMPLETED".equals(status)) progress = 100;
        goal.progress = progress;
        goal.status = status;
        goal.imageUrl = imageRef(request.imageUrl());
        goal.visible = request.visible() == null || request.visible();
        return goal;
    }

    private WishlistItem applyWish(WishlistItem item, WishlistRequest request) {
        item.category = required(request.category(), 80, "Category");
        item.name = required(request.name(), 200, "Name");
        item.description = optional(request.description(), 4000);
        if (request.priceAmount() != null && request.priceAmount() < 0) throw bad("Price cannot be negative.");
        item.priceAmount = request.priceAmount();
        item.currency = request.currency() == null || request.currency().isBlank() ? "INR" : required(request.currency(), 8, "Currency");
        item.purchaseUrl = httpUrl(request.purchaseUrl(), true);
        item.priority = oneOf(request.priority(), PRIORITY, "Priority");
        item.status = oneOf(request.status(), WISH_STATUS, "Status");
        item.imageUrl = imageRef(request.imageUrl());
        item.sortOrder = request.sortOrder() == null ? 0 : request.sortOrder();
        return item;
    }

    private BucketItem applyBucket(BucketItem item, BucketRequest request) {
        item.title = required(request.title(), 240, "Title");
        item.note = optional(request.note(), 4000);
        item.imageUrl = imageRef(request.imageUrl());
        item.sortOrder = request.sortOrder() == null ? item.sortOrder : request.sortOrder();
        boolean completed = Boolean.TRUE.equals(request.completed());
        item.completed = completed;
        if (!completed) {
            item.completedOn = null;
        } else if (request.completedOn() != null) {
            item.completedOn = request.completedOn();
        } else if (item.completedOn == null) {
            item.completedOn = today();
        }
        return item;
    }

    private Experiment applyExperiment(Experiment item, ExperimentRequest request) {
        item.title = required(request.title(), 200, "Title");
        item.why = optional(request.why(), 4000);
        item.researchNotes = optional(request.researchNotes(), 4000);
        item.investmentNote = optional(request.investmentNote(), 4000);
        if (request.investmentAmount() != null && request.investmentAmount() < 0) throw bad("Investment cannot be negative.");
        if (request.revenueAmount() != null && request.revenueAmount() < 0) throw bad("Revenue cannot be negative.");
        item.investmentAmount = request.investmentAmount();
        item.revenueAmount = request.revenueAmount();
        item.stage = oneOf(request.stage(), STAGES, "Stage");
        item.lessons = optional(request.lessons(), 4000);
        item.nextSteps = optional(request.nextSteps(), 4000);
        item.sortOrder = request.sortOrder() == null ? 0 : request.sortOrder();
        return item;
    }

    private JournalEntry applyJournal(JournalEntry entry, JournalRequest request) {
        if (request.entryDate() == null) throw bad("Date is required.");
        entry.entryDate = request.entryDate();
        entry.title = required(request.title(), 200, "Title");
        entry.imageUrl = imageRef(request.imageUrl());
        entry.whatHappened = optional(request.whatHappened(), 4000);
        entry.whatLearned = optional(request.whatLearned(), 4000);
        entry.whatMadeHappy = optional(request.whatMadeHappy(), 4000);
        entry.thoughts = optional(request.thoughts(), 4000);
        entry.published = Boolean.TRUE.equals(request.published());
        return entry;
    }

    private Lesson applyLesson(Lesson lesson, LessonRequest request) {
        lesson.position = request.position();
        lesson.body = required(request.body(), 4000, "Lesson");
        return lesson;
    }

    private Photo applyPhoto(Photo photo, PhotoRequest request) {
        photo.imageUrl = imageRef(request.imageUrl());
        if (photo.imageUrl == null) throw bad("A photograph needs an image.");
        photo.caption = optional(request.caption(), 300);
        if (request.month() != null && (request.month() < 1 || request.month() > 12)) throw bad("Month should be 1 to 12.");
        photo.year = request.year();
        photo.month = request.month();
        photo.category = oneOf(request.category(), PHOTO_CATS, "Category");
        photo.takenOn = request.takenOn();
        photo.sortOrder = request.sortOrder() == null ? 0 : request.sortOrder();
        return photo;
    }

    private Chapter applyChapter(Chapter chapter, ChapterRequest request) {
        chapter.number = request.number();
        chapter.title = required(request.title(), 160, "Title");
        chapter.spanLabel = optional(request.spanLabel(), 40);
        chapter.summary = optional(request.summary(), 4000);
        chapter.status = oneOf(request.status(), CHAPTER_STATUS, "Status");
        chapter.sortOrder = request.sortOrder() == null ? 0 : request.sortOrder();
        return chapter;
    }

    private WishlistView toWish(WishlistItem item) {
        return toWish(item, reservations.existsByItemId(item.id));
    }

    private WishlistView toWish(WishlistItem item, boolean reserved) {
        return new WishlistView(item.id, item.category, item.name, item.description, item.priceAmount, item.currency,
                item.purchaseUrl, item.priority, item.status, item.imageUrl, item.sortOrder, reserved);
    }

    private ExperimentPublic toExperiment(Experiment item) {
        return new ExperimentPublic(item.id, item.title, item.why, item.researchNotes, item.investmentNote,
                item.stage, item.lessons, item.nextSteps, item.sortOrder);
    }

    private NumberView metricRow(LifeMetric metric, String key, String fallback, int launchedExtra) {
        if (metric == null) return new NumberView(key, fallback, "0");
        if (metric.unlimited) return new NumberView(key, metric.label, "Unlimited");
        int target = metric.targetValue == null ? 0 : metric.targetValue;
        int remaining = Math.max(0, target - metric.progressValue - launchedExtra);
        return new NumberView(key, metric.label, String.valueOf(remaining));
    }

    private Fact fact(Long id) { return facts.findById(id).orElseThrow(() -> missing("Fact")); }
    private VisionCard vision(Long id) { return vision.findById(id).orElseThrow(() -> missing("Vision card")); }
    private Goal goal(Long id) { return goals.findById(id).orElseThrow(() -> missing("Goal")); }
    private WishlistItem wish(Long id) { return wishlist.findById(id).orElseThrow(() -> missing("Wishlist item")); }
    private BucketItem bucketItem(Long id) { return bucket.findById(id).orElseThrow(() -> missing("Bucket item")); }
    private Experiment experiment(Long id) { return experiments.findById(id).orElseThrow(() -> missing("Experiment")); }
    private JournalEntry entry(Long id) { return journal.findById(id).orElseThrow(() -> missing("Journal entry")); }
    private Lesson lesson(Long id) { return lessons.findById(id).orElseThrow(() -> missing("Lesson")); }
    private Photo photo(Long id) { return photos.findById(id).orElseThrow(() -> missing("Photograph")); }
    private Chapter chapter(Long id) { return chapters.findById(id).orElseThrow(() -> missing("Chapter")); }

    private static LocalDate today() { return LocalDate.now(CLOCK); }

    private static String required(String value, int max, String field) {
        if (value == null || value.isBlank()) throw bad(field + " is required.");
        String trimmed = value.trim();
        if (trimmed.length() > max) throw bad(field + " is too long.");
        return trimmed;
    }

    private static String optional(String value, int max) {
        if (value == null || value.isBlank()) return null;
        String trimmed = value.trim();
        if (trimmed.length() > max) throw bad("That text is too long.");
        return trimmed;
    }

    private static String oneOf(String value, Set<String> allowed, String field) {
        if (value == null || !allowed.contains(value)) throw bad(field + " is not one of the allowed choices.");
        return value;
    }

    private static String httpUrl(String value, boolean optional) {
        if (value == null || value.isBlank()) {
            if (optional) return null;
            throw bad("Link is required.");
        }
        String trimmed = value.trim();
        String lower = trimmed.toLowerCase();
        if (!lower.startsWith("https://") && !lower.startsWith("http://")) {
            throw bad("Links should start with http:// or https://");
        }
        if (trimmed.length() > 800) throw bad("That link is too long.");
        return trimmed;
    }

    static String imageRef(String value) {
        if (value == null || value.isBlank()) return null;
        String trimmed = value.trim();
        if (trimmed.startsWith("/uploads/") || trimmed.startsWith("/photos/")) {
            if (trimmed.contains("..") || trimmed.contains("\\")) throw bad("That image path is not allowed.");
            return trimmed;
        }
        String lower = trimmed.toLowerCase();
        if (lower.startsWith("https://") || lower.startsWith("http://")) {
            if (trimmed.length() > 1000) throw bad("That image link is too long.");
            return trimmed;
        }
        throw bad("Use an uploaded image or an http link.");
    }

    private static ResponseStatusException bad(String message) {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
    }

    private static ResponseStatusException missing(String name) {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, name + " is not in the scrapbook.");
    }

    public record SettingsPublic(
            String ownerName,
            LocalDate birthday,
            int chapterNumber,
            String chapterSpan,
            String tagline,
            String altTagline,
            String instagramUrl,
            String annotationDate,
            String heroSupport,
            String heroSecond,
            String welcomeTitle,
            String welcomeBody,
            LocalDate letterUnlockDate) {}

    public record NumberView(String key, String label, String value) {}
    public record GoalSummary(long completed, long total) {}
    public record WishlistView(Long id, String category, String name, String description, Integer priceAmount,
                               String currency, String purchaseUrl, String priority, String status, String imageUrl,
                               int sortOrder, boolean reserved) {}
    public record ExperimentPublic(Long id, String title, String why, String researchNotes, String investmentNote,
                                   String stage, String lessons, String nextSteps, int sortOrder) {}
    public record FuturePublic(LocalDate unlockDate, boolean released, boolean releaseOnDate, String dreaming,
                               String afraid, String accomplish, String becomePerson, String hopeLife,
                               String remember, String closing) {}
}
