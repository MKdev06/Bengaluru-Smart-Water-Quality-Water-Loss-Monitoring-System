package com.bwq.water.repo;

import com.bwq.water.model.Complaint;
import com.bwq.water.model.ComplaintStatus;
import com.bwq.water.model.IssueType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Long> {

    Optional<Complaint> findByComplaintCodeIgnoreCase(String complaintCode);

    List<Complaint> findAllByOrderByCreatedAtDesc();

    List<Complaint> findByCitizenEmailOrderByCreatedAtDesc(String citizenEmail);

    List<Complaint> findByUserIdOrderByCreatedAtDesc(Long userId);

    List<Complaint> findByWardOrderByCreatedAtDesc(String ward);

    long countByStatus(ComplaintStatus status);

    long countByIssueType(IssueType issueType);

    @Query("SELECT c.ward, count(c) FROM Complaint c GROUP BY c.ward ORDER BY count(c) DESC")
    List<Object[]> findWardCounts();

    @Query("SELECT coalesce(SUM(c.estimatedWaterLossLitersPerHour), 0) FROM Complaint c " +
           "WHERE c.status IN (com.bwq.water.model.ComplaintStatus.SUBMITTED, com.bwq.water.model.ComplaintStatus.UNDER_VERIFICATION, com.bwq.water.model.ComplaintStatus.ACTION_IN_PROGRESS) " +
           "AND c.issueType = com.bwq.water.model.IssueType.PIPELINE_LEAKAGE")
    Double sumActiveWaterLossRate();
}
