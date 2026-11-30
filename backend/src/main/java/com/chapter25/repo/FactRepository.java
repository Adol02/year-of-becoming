package com.chapter25.repo;

import com.chapter25.domain.Models.Fact;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FactRepository extends JpaRepository<Fact, Long> {
    List<Fact> findAllByOrderByPositionAsc();
}
