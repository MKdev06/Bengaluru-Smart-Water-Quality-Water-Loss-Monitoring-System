package com.bwq.water.web;

import com.bwq.water.model.Complaint;
import com.bwq.water.model.IssueType;
import com.bwq.water.service.ComplaintService;
import com.bwq.water.web.dto.ComplaintRequest;
import jakarta.validation.Valid;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @PostMapping(consumes = {MediaType.MULTIPART_FORM_DATA_VALUE})
    public ResponseEntity<?> submitComplaintWithPhoto(
            @RequestParam("citizenName") String citizenName,
            @RequestParam(value = "citizenPhone", required = false) String citizenPhone,
            @RequestParam(value = "citizenEmail", required = false) String citizenEmail,
            @RequestParam("issueType") IssueType issueType,
            @RequestParam("ward") String ward,
            @RequestParam(value = "address", required = false) String address,
            @RequestParam(value = "landmark", required = false) String landmark,
            @RequestParam(value = "latitude", required = false) Double latitude,
            @RequestParam(value = "longitude", required = false) Double longitude,
            @RequestParam("description") String description,
            @RequestParam(value = "severity", required = false) String severity,
            @RequestParam(value = "photo", required = false) MultipartFile photo
    ) {
        try {
            ComplaintRequest req = new ComplaintRequest();
            req.setCitizenName(citizenName);
            req.setCitizenPhone(citizenPhone);
            req.setCitizenEmail(citizenEmail);
            req.setIssueType(issueType);
            req.setWard(ward);
            req.setAddress(address);
            req.setLandmark(landmark);
            req.setLatitude(latitude);
            req.setLongitude(longitude);
            req.setDescription(description);
            req.setSeverity(severity);

            Complaint created = complaintService.submitComplaint(req, photo);
            return ResponseEntity.ok(created);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping(consumes = {MediaType.APPLICATION_JSON_VALUE})
    public ResponseEntity<?> submitComplaintJson(@Valid @RequestBody ComplaintRequest req) {
        try {
            Complaint created = complaintService.submitComplaint(req, null);
            return ResponseEntity.ok(created);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/track/{code}")
    public ResponseEntity<?> trackComplaint(@PathVariable String code) {
        try {
            Complaint complaint = complaintService.trackComplaint(code);
            return ResponseEntity.ok(complaint);
        } catch (NoSuchElementException e) {
            return ResponseEntity.status(404).body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getComplaintById(@PathVariable Long id) {
        try {
            Complaint complaint = complaintService.getById(id);
            return ResponseEntity.ok(complaint);
        } catch (NoSuchElementException e) {
            return ResponseEntity.status(404).body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/my")
    public ResponseEntity<?> getMyComplaints(@RequestParam(value = "email") String email) {
        List<Complaint> list = complaintService.getComplaintsByEmail(email);
        return ResponseEntity.ok(list);
    }
}
