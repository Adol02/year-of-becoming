package com.chapter25.repo;

import com.chapter25.domain.Models.NowCard;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NowCardRepository extends JpaRepository<NowCard, Long> {
    List<NowCard> findAllByOrderByIdAsc();
}
