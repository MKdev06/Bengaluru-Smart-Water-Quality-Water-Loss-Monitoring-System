package com.bwq.water.repo;

import com.bwq.water.model.StatusUpdate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StatusUpdateRepository extends JpaRepository<StatusUpdate, Long> {
    List<StatusUpdate> findByComplaintIdOrderByUpdatedAtDesc(Long complaintId);
}
