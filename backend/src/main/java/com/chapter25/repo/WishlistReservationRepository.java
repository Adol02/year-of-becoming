package com.chapter25.repo;

import com.chapter25.domain.Models.WishlistReservation;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WishlistReservationRepository extends JpaRepository<WishlistReservation, Long> {
    boolean existsByItemId(Long itemId);
    void deleteByItemId(Long itemId);
}
