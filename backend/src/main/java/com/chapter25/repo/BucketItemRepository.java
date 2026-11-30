package com.chapter25.repo;

import com.chapter25.domain.Models.BucketItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BucketItemRepository extends JpaRepository<BucketItem, Long> {
    List<BucketItem> findAllByOrderBySortOrderAscIdAsc();
}
