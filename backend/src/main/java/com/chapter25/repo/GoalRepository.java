package com.chapter25.repo;

import com.chapter25.domain.Models.Goal;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface GoalRepository extends JpaRepository<Goal, Long> {
    List<Goal> findByVisibleTrueOrderByIdAsc();
    List<Goal> findAllByOrderByIdAsc();
    long countByVisibleTrue();
    long countByVisibleTrueAndStatus(String status);
}
