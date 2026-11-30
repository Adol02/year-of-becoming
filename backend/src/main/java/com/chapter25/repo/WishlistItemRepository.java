package com.chapter25.repo;

import com.chapter25.domain.Models.WishlistItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface WishlistItemRepository extends JpaRepository<WishlistItem, Long> {
    List<WishlistItem> findAllByOrderBySortOrderAscIdAsc();
}
