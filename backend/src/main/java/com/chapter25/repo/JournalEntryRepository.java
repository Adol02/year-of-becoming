package com.chapter25.repo;

import com.chapter25.domain.Models.JournalEntry;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JournalEntryRepository extends JpaRepository<JournalEntry, Long> {
    List<JournalEntry> findByPublishedTrueOrderByEntryDateDesc();
    List<JournalEntry> findAllByOrderByEntryDateDesc();
}
