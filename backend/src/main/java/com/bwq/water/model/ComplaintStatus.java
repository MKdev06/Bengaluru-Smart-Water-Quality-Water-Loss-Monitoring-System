package com.bwq.water.model;

public enum ComplaintStatus {
    SUBMITTED("Submitted", "ಸಲ್ಲಿಸಲಾಗಿದೆ"),
    UNDER_VERIFICATION("Under Verification", "ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ"),
    ACTION_IN_PROGRESS("Action in Progress", "ಕಾರ್ಯ ಪ್ರಗತಿಯಲ್ಲಿದೆ"),
    RESOLVED("Resolved", "ಪರಿಹರಿಸಲಾಗಿದೆ"),
    REJECTED("Rejected", "ತಿರಸ್ಕರಿಸಲಾಗಿದೆ");

    private final String labelEn;
    private final String labelKn;

    ComplaintStatus(String labelEn, String labelKn) {
        this.labelEn = labelEn;
        this.labelKn = labelKn;
    }

    public String getLabelEn() {
        return labelEn;
    }

    public String getLabelKn() {
        return labelKn;
    }

    public String getFullLabel() {
        return labelEn + " (" + labelKn + ")";
    }
}
