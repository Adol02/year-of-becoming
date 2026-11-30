package com.chapter25.web;

import com.chapter25.service.ContentService;
import com.chapter25.web.Requests.AboutRequest;
import com.chapter25.web.Requests.BucketRequest;
import com.chapter25.web.Requests.ChapterRequest;
import com.chapter25.web.Requests.ExperimentRequest;
import com.chapter25.web.Requests.FactRequest;
import com.chapter25.web.Requests.GoalRequest;
import com.chapter25.web.Requests.JournalRequest;
import com.chapter25.web.Requests.LessonRequest;
import com.chapter25.web.Requests.LetterRequest;
import com.chapter25.web.Requests.MetricRequest;
import com.chapter25.web.Requests.ModerateRequest;
import com.chapter25.web.Requests.NowRequest;
import com.chapter25.web.Requests.PhotoRequest;
import com.chapter25.web.Requests.SettingsRequest;
import com.chapter25.web.Requests.VisionRequest;
import com.chapter25.web.Requests.WishlistRequest;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
public class AdminController {
    private final ContentService content;

    public AdminController(ContentService content) {
        this.content = content;
    }

    @GetMapping("/overview")
    public Object overview() { return content.overview(); }

    @GetMapping("/settings")
    public Object settings() { return content.settings(); }

    @PutMapping("/settings")
    public Object updateSettings(@RequestBody SettingsRequest request) { return content.updateSettings(request); }

    @GetMapping("/about")
    public Object about() { return content.about(); }

    @PutMapping("/about")
    public Object updateAbout(@RequestBody AboutRequest request) { return content.updateAbout(request); }

    @GetMapping("/facts")
    public Object facts() { return content.facts(); }

    @PostMapping("/facts")
    public Object createFact(@RequestBody FactRequest request) { return content.createFact(request); }

    @PutMapping("/facts/{id}")
    public Object updateFact(@PathVariable Long id, @RequestBody FactRequest request) { return content.updateFact(id, request); }

    @DeleteMapping("/facts/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteFact(@PathVariable Long id) { content.deleteFact(id); }

    @GetMapping("/vision")
    public Object vision() { return content.vision(); }

    @PostMapping("/vision")
    public Object createVision(@RequestBody VisionRequest request) { return content.createVision(request); }

    @PutMapping("/vision/{id}")
    public Object updateVision(@PathVariable Long id, @RequestBody VisionRequest request) { return content.updateVision(id, request); }

    @DeleteMapping("/vision/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteVision(@PathVariable Long id) { content.deleteVision(id); }

    @GetMapping("/goals")
    public Object goals() { return content.allGoals(); }

    @PostMapping("/goals")
    public Object createGoal(@RequestBody GoalRequest request) { return content.createGoal(request); }

    @PutMapping("/goals/{id}")
    public Object updateGoal(@PathVariable Long id, @RequestBody GoalRequest request) { return content.updateGoal(id, request); }

    @DeleteMapping("/goals/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteGoal(@PathVariable Long id) { content.deleteGoal(id); }

    @GetMapping("/wishlist")
    public Object wishlist() { return content.wishlist(); }

    @PostMapping("/wishlist")
    public Object createWish(@RequestBody WishlistRequest request) { return content.createWish(request); }

    @PutMapping("/wishlist/{id}")
    public Object updateWish(@PathVariable Long id, @RequestBody WishlistRequest request) { return content.updateWish(id, request); }

    @DeleteMapping("/wishlist/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteWish(@PathVariable Long id) { content.deleteWish(id); }

    @DeleteMapping("/wishlist/{id}/reservation")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void unreserve(@PathVariable Long id) { content.unreserve(id); }

    @GetMapping("/bucket")
    public Object bucket() { return content.bucket(); }

    @PostMapping("/bucket")
    public Object createBucket(@RequestBody BucketRequest request) { return content.createBucket(request); }

    @PutMapping("/bucket/{id}")
    public Object updateBucket(@PathVariable Long id, @RequestBody BucketRequest request) { return content.updateBucket(id, request); }

    @DeleteMapping("/bucket/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteBucket(@PathVariable Long id) { content.deleteBucket(id); }

    @GetMapping("/now")
    public Object now() { return content.now(); }

    @PutMapping("/now/{id}")
    public Object updateNow(@PathVariable Long id, @RequestBody NowRequest request) { return content.updateNow(id, request); }

    @GetMapping("/experiments")
    public Object experiments() { return content.allExperiments(); }

    @PostMapping("/experiments")
    public Object createExperiment(@RequestBody ExperimentRequest request) { return content.createExperiment(request); }

    @PutMapping("/experiments/{id}")
    public Object updateExperiment(@PathVariable Long id, @RequestBody ExperimentRequest request) { return content.updateExperiment(id, request); }

    @DeleteMapping("/experiments/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteExperiment(@PathVariable Long id) { content.deleteExperiment(id); }

    @GetMapping("/journal")
    public Object journal() { return content.allJournal(); }

    @PostMapping("/journal")
    public Object createJournal(@RequestBody JournalRequest request) { return content.createJournal(request); }

    @PutMapping("/journal/{id}")
    public Object updateJournal(@PathVariable Long id, @RequestBody JournalRequest request) { return content.updateJournal(id, request); }

    @DeleteMapping("/journal/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteJournal(@PathVariable Long id) { content.deleteJournal(id); }

    @GetMapping("/lessons")
    public Object lessons() { return content.lessons(); }

    @PostMapping("/lessons")
    public Object createLesson(@RequestBody LessonRequest request) { return content.createLesson(request); }

    @PutMapping("/lessons/{id}")
    public Object updateLesson(@PathVariable Long id, @RequestBody LessonRequest request) { return content.updateLesson(id, request); }

    @DeleteMapping("/lessons/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteLesson(@PathVariable Long id) { content.deleteLesson(id); }

    @GetMapping("/letter")
    public Object letter() { return content.letter(); }

    @PutMapping("/letter")
    public Object updateLetter(@RequestBody LetterRequest request) { return content.updateLetter(request); }

    @GetMapping("/photos")
    public Object photos() { return content.photos(); }

    @PostMapping("/photos")
    public Object createPhoto(@RequestBody PhotoRequest request) { return content.createPhoto(request); }

    @PutMapping("/photos/{id}")
    public Object updatePhoto(@PathVariable Long id, @RequestBody PhotoRequest request) { return content.updatePhoto(id, request); }

    @DeleteMapping("/photos/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deletePhoto(@PathVariable Long id) { content.deletePhoto(id); }

    @GetMapping("/guestbook")
    public Object guestbook() { return content.allNotes(); }

    @PostMapping("/guestbook/{id}/moderate")
    public Object moderate(@PathVariable Long id, @RequestBody ModerateRequest request) { return content.moderate(id, request.status()); }

    @DeleteMapping("/guestbook/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteNote(@PathVariable Long id) { content.deleteNote(id); }

    @GetMapping("/chapters")
    public Object chapters() { return content.chapters(); }

    @PostMapping("/chapters")
    public Object createChapter(@RequestBody ChapterRequest request) { return content.createChapter(request); }

    @PutMapping("/chapters/{id}")
    public Object updateChapter(@PathVariable Long id, @RequestBody ChapterRequest request) { return content.updateChapter(id, request); }

    @DeleteMapping("/chapters/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteChapter(@PathVariable Long id) { content.deleteChapter(id); }

    @GetMapping("/metrics")
    public Object metrics() { return content.metrics(); }

    @PutMapping("/metrics/{id}")
    public Object updateMetric(@PathVariable Long id, @RequestBody MetricRequest request) { return content.updateMetric(id, request); }
}
