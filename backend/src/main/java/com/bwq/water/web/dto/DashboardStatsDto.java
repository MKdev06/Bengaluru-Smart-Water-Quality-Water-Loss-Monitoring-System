package com.bwq.water.web.dto;

import java.util.List;
import java.util.Map;

public class DashboardStatsDto {

    private long totalComplaints;
    private long submittedCount;
    private long underVerificationCount;
    private long actionInProgressCount;
    private long resolvedCount;
    private long rejectedCount;
    private double activeWaterLossRateLph;
    private List<Map<String, Object>> wardHotspots;

    public DashboardStatsDto() {
    }

    public long getTotalComplaints() {
        return totalComplaints;
    }

    public void setTotalComplaints(long totalComplaints) {
        this.totalComplaints = totalComplaints;
    }

    public long getSubmittedCount() {
        return submittedCount;
    }

    public void setSubmittedCount(long submittedCount) {
        this.submittedCount = submittedCount;
    }

    public long getUnderVerificationCount() {
        return underVerificationCount;
    }

    public void setUnderVerificationCount(long underVerificationCount) {
        this.underVerificationCount = underVerificationCount;
    }

    public long getActionInProgressCount() {
        return actionInProgressCount;
    }

    public void setActionInProgressCount(long actionInProgressCount) {
        this.actionInProgressCount = actionInProgressCount;
    }

    public long getResolvedCount() {
        return resolvedCount;
    }

    public void setResolvedCount(long resolvedCount) {
        this.resolvedCount = resolvedCount;
    }

    public long getRejectedCount() {
        return rejectedCount;
    }

    public void setRejectedCount(long rejectedCount) {
        this.rejectedCount = rejectedCount;
    }

    public double getActiveWaterLossRateLph() {
        return activeWaterLossRateLph;
    }

    public void setActiveWaterLossRateLph(double activeWaterLossRateLph) {
        this.activeWaterLossRateLph = activeWaterLossRateLph;
    }

    public List<Map<String, Object>> getWardHotspots() {
        return wardHotspots;
    }

    public void setWardHotspots(List<Map<String, Object>> wardHotspots) {
        this.wardHotspots = wardHotspots;
    }
}
