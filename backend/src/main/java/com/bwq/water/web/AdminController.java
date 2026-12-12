package com.bwq.water.web;

import com.bwq.water.model.Complaint;
import com.bwq.water.model.ComplaintStatus;
import com.bwq.water.model.IssueType;
import com.bwq.water.service.ComplaintService;
import com.bwq.water.web.dto.DashboardStatsDto;
import com.bwq.water.web.dto.StatusUpdateRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final ComplaintService complaintService;

    public AdminController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardStatsDto> getDashboard() {
        DashboardStatsDto stats = complaintService.getDashboardStats();
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/complaints")
    public ResponseEntity<List<Complaint>> getComplaints(
            @RequestParam(required = false) String ward,
            @RequestParam(required = false) ComplaintStatus status,
            @RequestParam(required = false) IssueType issueType
    ) {
        List<Complaint> list = complaintService.getAllComplaints(ward, status, issueType);
        return ResponseEntity.ok(list);
    }

    @PutMapping("/complaints/{id}/status")
    public ResponseEntity<?> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusUpdateRequest req
    ) {
        try {
            Complaint updated = complaintService.updateComplaintStatus(
                    id,
                    req.getStatus(),
                    req.getRemarks(),
                    req.getUpdatedBy()
            );
            return ResponseEntity.ok(updated);
        } catch (NoSuchElementException e) {
            return ResponseEntity.status(404).body(Map.of("error", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/hotspots")
    public ResponseEntity<List<Map<String, Object>>> getHotspots() {
        List<Map<String, Object>> hotspots = complaintService.getHotspotsData();
        return ResponseEntity.ok(hotspots);
    }
}
