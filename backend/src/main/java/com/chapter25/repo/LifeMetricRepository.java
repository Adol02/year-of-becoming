package com.chapter25.repo;

import com.chapter25.domain.Models.LifeMetric;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LifeMetricRepository extends JpaRepository<LifeMetric, Long> {
    List<LifeMetric> findAllByOrderBySortOrderAsc();
}
