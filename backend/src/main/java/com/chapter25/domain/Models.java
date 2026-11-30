package com.chapter25.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.time.Instant;
import java.time.LocalDate;

public final class Models {
    private Models() {}

    @Entity
    @Table(name = "admin_users")
    public static class AdminUser {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        public Long id;
        @Column(nullable = false, length = 80, unique = true)
        public String username;
        @Column(name = "password_hash", nullable = false, length = 255)
        public String passwordHash;
    }

    @Entity
    @Table(name = "site_settings")
    public static class SiteSettings {
        @Id
        public Integer id;
        @Column(nullable = false, length = 120)
        public String ownerName;
        @Column(nullable = false)
        public LocalDate birthday;
        @Column(nullable = false)
        public int chapterNumber;
        @Column(nullable = false, length = 40)
        public String chapterSpan;
        @Column(nullable = false, length = 300)
        public String tagline;
        @Column(length = 400)
        public String altTagline;
        @Column(length = 500)
        public String instagramUrl;
        @Column(length = 80)
        public String annotationDate;
        @Column(length = 4000)
        public String heroSupport;
        @Column(length = 4000)
        public String heroSecond;
        @Column(length = 4000)
        public String welcomeTitle;
        @Column(length = 4000)
        public String welcomeBody;
        @Column(length = 4000)
        public String surpriseHeading;
        @Column(length = 4000)
        public String surpriseBody;
        @Column(length = 4000)
        public String surpriseSignoff;
        public LocalDate letterUnlockDate;
        public Instant updatedAt;
    }

    @Entity
    @Table(name = "about_profile")
    public static class AboutProfile {
        @Id
        public Integer id;
        @Column(nullable = false, length = 120)
        public String name;
        @Column(length = 80)
        public String ageLabel;
        @Column(length = 240)
        public String profession;
        @Column(length = 4000)
        public String personality;
        @Column(length = 4000)
        public String dreams;
        @Column(length = 4000)
        public String priorities;
        @Column(length = 4000)
        public String story;
        @Column(length = 4000)
        public String interests;
    }

    @Entity
    @Table(name = "facts")
    public static class Fact {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        public Long id;
        @Column(nullable = false)
        public int position;
        @Column(nullable = false, length = 4000)
        public String body;
    }

    @Entity
    @Table(name = "vision_cards")
    public static class VisionCard {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        public Long id;
        @Column(nullable = false, length = 80)
        public String category;
        @Column(nullable = false, length = 200)
        public String title;
        @Column(length = 4000)
        public String description;
        @Column(length = 1000)
        public String imageUrl;
        @Column(nullable = false)
        public int sortOrder;
    }

    @Entity
    @Table(name = "goals")
    public static class Goal {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        public Long id;
        @Column(nullable = false, length = 80)
        public String category;
        @Column(nullable = false, length = 200)
        public String title;
        @Column(length = 4000)
        public String description;
        public LocalDate targetDate;
        @Column(nullable = false)
        public int progress;
        @Column(nullable = false, length = 40)
        public String status;
        @Column(length = 1000)
        public String imageUrl;
        @Column(name = "is_public", nullable = false)
        public boolean visible = true;
    }

    @Entity
    @Table(name = "wishlist_items")
    public static class WishlistItem {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        public Long id;
        @Column(nullable = false, length = 80)
        public String category;
        @Column(nullable = false, length = 200)
        public String name;
        @Column(length = 4000)
        public String description;
        public Integer priceAmount;
        @Column(nullable = false, length = 8)
        public String currency;
        @Column(length = 800)
        public String purchaseUrl;
        @Column(nullable = false, length = 40)
        public String priority;
        @Column(nullable = false, length = 40)
        public String status;
        @Column(length = 1000)
        public String imageUrl;
        @Column(nullable = false)
        public int sortOrder;
    }

    @Entity
    @Table(name = "wishlist_reservations")
    public static class WishlistReservation {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        public Long id;
        @ManyToOne(optional = false, fetch = FetchType.LAZY)
        @JoinColumn(name = "item_id", nullable = false, unique = true)
        public WishlistItem item;
        @Column(nullable = false)
        public Instant createdAt;
    }

    @Entity
    @Table(name = "bucket_items")
    public static class BucketItem {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        public Long id;
        @Column(nullable = false, length = 240)
        public String title;
        @Column(nullable = false)
        public boolean completed;
        public LocalDate completedOn;
        @Column(length = 4000)
        public String note;
        @Column(length = 1000)
        public String imageUrl;
        @Column(nullable = false)
        public int sortOrder;
    }

    @Entity
    @Table(name = "now_cards")
    public static class NowCard {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        public Long id;
        @Column(nullable = false, length = 40, unique = true)
        public String sectionKey;
        @Column(nullable = false, length = 80)
        public String label;
        @Column(length = 200)
        public String title;
        @Column(length = 4000)
        public String body;
        public LocalDate updatedOn;
    }

    @Entity
    @Table(name = "experiments")
    public static class Experiment {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        public Long id;
        @Column(nullable = false, length = 200)
        public String title;
        @Column(length = 4000)
        public String why;
        @Column(length = 4000)
        public String researchNotes;
        @Column(length = 4000)
        public String investmentNote;
        public Integer investmentAmount;
        @Column(nullable = false, length = 40)
        public String stage;
        @Column(length = 4000)
        public String lessons;
        public Integer revenueAmount;
        @Column(length = 4000)
        public String nextSteps;
        @Column(nullable = false)
        public int sortOrder;
    }

    @Entity
    @Table(name = "journal_entries")
    public static class JournalEntry {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        public Long id;
        @Column(nullable = false)
        public LocalDate entryDate;
        @Column(nullable = false, length = 200)
        public String title;
        @Column(length = 1000)
        public String imageUrl;
        @Column(length = 4000)
        public String whatHappened;
        @Column(length = 4000)
        public String whatLearned;
        @Column(length = 4000)
        public String whatMadeHappy;
        @Column(length = 4000)
        public String thoughts;
        @Column(nullable = false)
        public boolean published;
    }

    @Entity
    @Table(name = "lessons")
    public static class Lesson {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        public Long id;
        @Column(nullable = false)
        public int position;
        @Column(nullable = false, length = 4000)
        public String body;
    }

    @Entity
    @Table(name = "future_letter")
    public static class FutureLetter {
        @Id
        public Integer id;
        @Column(length = 4000)
        public String dreaming;
        @Column(length = 4000)
        public String afraid;
        @Column(length = 4000)
        public String accomplish;
        @Column(length = 4000)
        public String becomePerson;
        @Column(length = 4000)
        public String hopeLife;
        @Column(length = 4000)
        public String remember;
        @Column(length = 4000)
        public String closing;
        @Column(nullable = false)
        public boolean releaseOnDate;
        public Instant updatedAt;
    }

    @Entity
    @Table(name = "photos")
    public static class Photo {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        public Long id;
        @Column(nullable = false, length = 1000)
        public String imageUrl;
        @Column(length = 300)
        public String caption;
        public Integer year;
        public Integer month;
        @Column(nullable = false, length = 40)
        public String category;
        public LocalDate takenOn;
        @Column(nullable = false)
        public int sortOrder;
    }

    @Entity
    @Table(name = "guestbook_messages")
    public static class GuestbookMessage {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        public Long id;
        @Column(length = 80)
        public String authorName;
        @Column(nullable = false, length = 40)
        public String kind;
        @Column(nullable = false, length = 4000)
        public String message;
        @Column(nullable = false, length = 40)
        public String status;
        @Column(nullable = false)
        public Instant createdAt;
    }

    @Entity
    @Table(name = "chapters")
    public static class Chapter {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        public Long id;
        @Column(nullable = false)
        public int number;
        @Column(nullable = false, length = 160)
        public String title;
        @Column(length = 40)
        public String spanLabel;
        @Column(length = 4000)
        public String summary;
        @Column(nullable = false, length = 40)
        public String status;
        @Column(nullable = false)
        public int sortOrder;
    }

    @Entity
    @Table(name = "life_metrics")
    public static class LifeMetric {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        public Long id;
        @Column(nullable = false, length = 40, unique = true)
        public String metricKey;
        @Column(nullable = false, length = 80)
        public String label;
        public Integer targetValue;
        @Column(nullable = false)
        public int progressValue;
        @Column(nullable = false)
        public boolean unlimited;
        @Column(nullable = false)
        public int sortOrder;
    }
}
