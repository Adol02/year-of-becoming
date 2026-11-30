package com.chapter25.repo;

import com.chapter25.domain.Models.Photo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PhotoRepository extends JpaRepository<Photo, Long> {
    List<Photo> findAllByOrderByTakenOnDescIdAsc();
}
