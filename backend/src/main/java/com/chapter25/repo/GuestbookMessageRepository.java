package com.chapter25.repo;

import com.chapter25.domain.Models.GuestbookMessage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface GuestbookMessageRepository extends JpaRepository<GuestbookMessage, Long> {
    List<GuestbookMessage> findByStatusOrderByCreatedAtAsc(String status);
    List<GuestbookMessage> findAllByOrderByCreatedAtDesc();
    long countByStatus(String status);
}
