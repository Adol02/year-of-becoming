package com.chapter25.repo;

import com.chapter25.domain.Models.VisionCard;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface VisionCardRepository extends JpaRepository<VisionCard, Long> {
    List<VisionCard> findAllByOrderBySortOrderAscIdAsc();
}
