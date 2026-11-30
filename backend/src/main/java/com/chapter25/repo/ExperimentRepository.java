package com.chapter25.repo;

import com.chapter25.domain.Models.Experiment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExperimentRepository extends JpaRepository<Experiment, Long> {
    List<Experiment> findAllByOrderBySortOrderAscIdAsc();
    long countByStage(String stage);
}
