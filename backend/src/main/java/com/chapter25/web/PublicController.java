package com.chapter25.web;

import com.chapter25.service.ContentService;
import com.chapter25.web.Requests.GuestbookRequest;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/public")
public class PublicController {
    private final ContentService content;

    public PublicController(ContentService content) {
        this.content = content;
    }

    @GetMapping("/home")
    public Map<String, Object> home() { return content.home(); }

    @GetMapping("/about")
    public Object about() { return Map.of("profile", content.about(), "facts", content.facts()); }

    @GetMapping("/vision")
    public Object vision() { return content.vision(); }

    @GetMapping("/goals")
    public Object goals() { return Map.of("goals", content.publicGoals(), "summary", content.goalSummary()); }

    @GetMapping("/wishlist")
    public Object wishlist() { return content.wishlist(); }

    @PostMapping("/wishlist/{id}/reserve")
    public Object reserve(@PathVariable Long id, HttpServletRequest request) {
        return content.reserve(id, AuthController.clientIp(request));
    }

    @GetMapping("/bucket")
    public Object bucket() { return content.bucket(); }

    @GetMapping("/now")
    public Object now() { return content.now(); }

    @GetMapping("/experiments")
    public Object experiments() { return content.publicExperiments(); }

    @GetMapping("/journal")
    public Object journal() { return content.publicJournal(); }

    @GetMapping("/lessons")
    public Object lessons() { return content.lessons(); }

    @GetMapping("/future")
    public Object future() { return content.futurePublic(); }

    @GetMapping("/photos")
    public Object photos() { return content.photos(); }

    @GetMapping("/guestbook")
    public Object guestbook() { return content.approvedNotes(); }

    @PostMapping("/guestbook")
    public Object addNote(@RequestBody GuestbookRequest request, HttpServletRequest http) {
        return content.addNote(request, AuthController.clientIp(http));
    }

    @GetMapping("/chapters")
    public Object chapters() { return content.chapters(); }

    @GetMapping("/surprise")
    public Object surprise() { return content.surprise(); }

    @GetMapping("/numbers")
    public Object numbers() { return content.numbers(); }
}
