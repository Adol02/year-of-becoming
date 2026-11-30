package com.chapter25.web;

import java.time.LocalDate;

public final class Requests {
    private Requests() {}

    public record SettingsRequest(
            String ownerName, LocalDate birthday, int chapterNumber, String chapterSpan, String tagline,
            String altTagline, String instagramUrl, String annotationDate, String heroSupport, String heroSecond,
            String welcomeTitle, String welcomeBody, String surpriseHeading, String surpriseBody,
            String surpriseSignoff, LocalDate letterUnlockDate) {}

    public record AboutRequest(
            String name, String ageLabel, String profession, String personality, String dreams,
            String priorities, String story, String interests) {}

    public record FactRequest(int position, String body) {}
    public record VisionRequest(String category, String title, String description, String imageUrl, Integer sortOrder) {}
    public record GoalRequest(String category, String title, String description, LocalDate targetDate, Integer progress,
                              String status, String imageUrl, Boolean visible) {}
    public record WishlistRequest(String category, String name, String description, Integer priceAmount, String currency,
                                  String purchaseUrl, String priority, String status, String imageUrl, Integer sortOrder) {}
    public record BucketRequest(String title, Boolean completed, LocalDate completedOn, String note, String imageUrl, Integer sortOrder) {}
    public record NowRequest(String label, String title, String body) {}
    public record ExperimentRequest(String title, String why, String researchNotes, String investmentNote,
                                    Integer investmentAmount, String stage, String lessons, Integer revenueAmount,
                                    String nextSteps, Integer sortOrder) {}
    public record JournalRequest(LocalDate entryDate, String title, String imageUrl, String whatHappened,
                                 String whatLearned, String whatMadeHappy, String thoughts, Boolean published) {}
    public record LessonRequest(int position, String body) {}
    public record LetterRequest(String dreaming, String afraid, String accomplish, String becomePerson,
                                String hopeLife, String remember, String closing, Boolean releaseOnDate) {}
    public record PhotoRequest(String imageUrl, String caption, Integer year, Integer month, String category,
                               LocalDate takenOn, Integer sortOrder) {}
    public record GuestbookRequest(String authorName, String kind, String message, String website, Long startedAt) {}
    public record ModerateRequest(String status) {}
    public record ChapterRequest(int number, String title, String spanLabel, String summary, String status, Integer sortOrder) {}
    public record MetricRequest(String label, Integer targetValue, Integer progressValue, Boolean unlimited) {}
    public record LoginRequest(String username, String password) {}
}
