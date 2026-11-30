package com.chapter25.repo;

import com.chapter25.domain.Models.Chapter;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ChapterRepository extends JpaRepository<Chapter, Long> {
    List<Chapter> findAllByOrderBySortOrderAsc();
}
