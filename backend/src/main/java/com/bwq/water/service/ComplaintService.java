package com.bwq.water.service;

import com.bwq.water.model.*;
import com.bwq.water.repo.ComplaintRepository;
import com.bwq.water.repo.StatusUpdateRepository;
import com.bwq.water.repo.UserRepository;
import com.bwq.water.web.dto.ComplaintRequest;
import com.bwq.water.web.dto.DashboardStatsDto;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.time.Year;
import java.util.*;

@Service
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final StatusUpdateRepository statusUpdateRepository;
    private final UserRepository userRepository;

    @Value("${app.upload.dir:./uploads}")
    private String uploadDir;

    public ComplaintService(ComplaintRepository complaintRepository,
                            StatusUpdateRepository statusUpdateRepository,
                            UserRepository userRepository) {
        this.complaintRepository = complaintRepository;
        this.statusUpdateRepository = statusUpdateRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public synchronized String generateComplaintCode() {
        int currentYear = Year.now().getValue();
        long count = complaintRepository.count() + 1;
        return String.format("BWQ-%d-%05d", currentYear, count);
    }

    @Transactional
    public Complaint submitComplaint(ComplaintRequest req, MultipartFile photo) throws IOException {
        Complaint complaint = new Complaint();
        complaint.setComplaintCode(generateComplaintCode());
        complaint.setCitizenName(req.getCitizenName().trim());
        complaint.setCitizenPhone(req.getCitizenPhone() != null ? req.getCitizenPhone().trim() : "");
        complaint.setCitizenEmail(req.getCitizenEmail() != null ? req.getCitizenEmail().trim().toLowerCase() : "");

        if (req.getCitizenEmail() != null && !req.getCitizenEmail().isBlank()) {
            userRepository.findByEmail(req.getCitizenEmail().trim().toLowerCase())
                    .ifPresent(complaint::setUser);
        }

        complaint.setIssueType(req.getIssueType());
        complaint.setWard(req.getWard().trim());
        complaint.setAddress(req.getAddress());
        complaint.setLandmark(req.getLandmark());
        // Default to Bengaluru Center coordinates
        complaint.setLatitude(req.getLatitude() != null ? req.getLatitude() : 12.9716);
        complaint.setLongitude(req.getLongitude() != null ? req.getLongitude() : 77.5946);
        complaint.setDescription(req.getDescription());
        complaint.setStatus(ComplaintStatus.SUBMITTED);
        complaint.setSeverity(req.getSeverity() != null ? req.getSeverity() : "Moderate");

        // Calculate water loss if pipeline leakage
        if (req.getIssueType() == IssueType.PIPELINE_LEAKAGE) {
            double lossLph = calculateWaterLoss(req.getSeverity());
            complaint.setEstimatedWaterLossLitersPerHour(lossLph);
        } else {
            complaint.setEstimatedWaterLossLitersPerHour(0.0);
        }

        // Handle photo upload
        if (photo != null && !photo.isEmpty()) {
            String photoUrl = saveUploadedFile(photo);
            complaint.setPhotoUrl(photoUrl);
        }

        complaint.setCreatedAt(LocalDateTime.now());
        complaint.setUpdatedAt(LocalDateTime.now());

        // Create initial StatusUpdate
        StatusUpdate initialUpdate = new StatusUpdate(
                complaint,
                ComplaintStatus.SUBMITTED,
                "Complaint received at BWSSB Bengaluru grievance portal. Assigned to " + req.getWard() + " subdivision maintenance crew.",
                "BWSSB Central System"
        );
        complaint.addStatusUpdate(initialUpdate);

        return complaintRepository.save(complaint);
    }

    public Complaint trackComplaint(String complaintCode) {
        return complaintRepository.findByComplaintCodeIgnoreCase(complaintCode.trim())
                .orElseThrow(() -> new NoSuchElementException("Complaint with code " + complaintCode + " not found."));
    }

    public Complaint getById(Long id) {
        return complaintRepository.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Complaint with ID " + id + " not found."));
    }

    public List<Complaint> getComplaintsByEmail(String email) {
        return complaintRepository.findByCitizenEmailOrderByCreatedAtDesc(email.trim().toLowerCase());
    }

    public List<Complaint> getAllComplaints(String ward, ComplaintStatus status, IssueType issueType) {
        List<Complaint> list = complaintRepository.findAllByOrderByCreatedAtDesc();
        return list.stream()
                .filter(c -> ward == null || ward.isBlank() || c.getWard().equalsIgnoreCase(ward.trim()))
                .filter(c -> status == null || c.getStatus() == status)
                .filter(c -> issueType == null || c.getIssueType() == issueType)
                .toList();
    }

    @Transactional
    public Complaint updateComplaintStatus(Long id, ComplaintStatus newStatus, String remarks, String updatedBy) {
        Complaint complaint = getById(id);
        complaint.setStatus(newStatus);
        complaint.setUpdatedAt(LocalDateTime.now());

        if (newStatus == ComplaintStatus.RESOLVED || newStatus == ComplaintStatus.REJECTED) {
            complaint.setEstimatedWaterLossLitersPerHour(0.0);
        }

        StatusUpdate update = new StatusUpdate(
                complaint,
                newStatus,
                remarks != null && !remarks.isBlank() ? remarks : "Status updated to " + newStatus.getLabelEn(),
                updatedBy != null && !updatedBy.isBlank() ? updatedBy : "BWSSB Assistant Executive Engineer"
        );
        complaint.addStatusUpdate(update);

        return complaintRepository.save(complaint);
    }

    public DashboardStatsDto getDashboardStats() {
        DashboardStatsDto dto = new DashboardStatsDto();
        dto.setTotalComplaints(complaintRepository.count());
        dto.setSubmittedCount(complaintRepository.countByStatus(ComplaintStatus.SUBMITTED));
        dto.setUnderVerificationCount(complaintRepository.countByStatus(ComplaintStatus.UNDER_VERIFICATION));
        dto.setActionInProgressCount(complaintRepository.countByStatus(ComplaintStatus.ACTION_IN_PROGRESS));
        dto.setResolvedCount(complaintRepository.countByStatus(ComplaintStatus.RESOLVED));
        dto.setRejectedCount(complaintRepository.countByStatus(ComplaintStatus.REJECTED));

        Double activeLoss = complaintRepository.sumActiveWaterLossRate();
        dto.setActiveWaterLossRateLph(activeLoss != null ? activeLoss : 0.0);

        List<Object[]> wardCounts = complaintRepository.findWardCounts();
        List<Map<String, Object>> hotspots = new ArrayList<>();
        for (Object[] row : wardCounts) {
            String ward = (String) row[0];
            Long count = (Long) row[1];
            Map<String, Object> map = new HashMap<>();
            map.put("ward", ward);
            map.put("count", count);
            hotspots.add(map);
        }
        dto.setWardHotspots(hotspots);

        return dto;
    }

    public List<Map<String, Object>> getHotspotsData() {
        List<Complaint> complaints = complaintRepository.findAllByOrderByCreatedAtDesc();
        List<Map<String, Object>> list = new ArrayList<>();

        for (Complaint c : complaints) {
            Map<String, Object> item = new HashMap<>();
            item.put("id", c.getId());
            item.put("code", c.getComplaintCode());
            item.put("issueType", c.getIssueType().name());
            item.put("issueLabel", c.getIssueType().getLabelEn());
            item.put("status", c.getStatus().name());
            item.put("statusLabel", c.getStatus().getLabelEn());
            item.put("ward", c.getWard());
            item.put("address", c.getAddress());
            item.put("landmark", c.getLandmark());
            item.put("latitude", c.getLatitude());
            item.put("longitude", c.getLongitude());
            item.put("waterLossLph", c.getEstimatedWaterLossLitersPerHour());
            item.put("photoUrl", c.getPhotoUrl());
            item.put("createdAt", c.getCreatedAt().toString());
            list.add(item);
        }
        return list;
    }

    private double calculateWaterLoss(String severity) {
        if (severity == null) return 250.0;
        return switch (severity.toLowerCase().trim()) {
            case "major" -> 800.0;
            case "minor" -> 50.0;
            default -> 250.0;
        };
    }

    private String saveUploadedFile(MultipartFile file) throws IOException {
        Path uploadPath = Paths.get(uploadDir);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        String originalName = file.getOriginalFilename();
        String extension = "";
        if (originalName != null && originalName.contains(".")) {
            extension = originalName.substring(originalName.lastIndexOf(".")).toLowerCase();
        }

        // Whitelist allowed image extensions for security
        Set<String> allowedExtensions = Set.of(".jpg", ".jpeg", ".png", ".webp", ".gif");
        if (!allowedExtensions.contains(extension)) {
            extension = ".jpg";
        }

        String fileName = UUID.randomUUID() + extension;
        Path targetPath = uploadPath.resolve(fileName);
        Files.copy(file.getInputStream(), targetPath, StandardCopyOption.REPLACE_EXISTING);

        return "/uploads/" + fileName;
    }
}
