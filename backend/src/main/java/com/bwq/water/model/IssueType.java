package com.bwq.water.model;

public enum IssueType {
    DIRTY_COLOUR_CHANGE("Dirty / Colour Change", "ಗಲೀಜು / ಬಣ್ಣ ಬದಲಾವಣೆ"),
    BAD_SMELL("Bad Smell / Odour", "ಕೆಟ್ಟ ವಾಸನೆ"),
    SUSPECTED_CONTAMINATION("Suspected Contamination", "ಕಲುಷಿತ ನೀರು"),
    PIPELINE_LEAKAGE("Pipeline Leakage", "ಪೈಪ್‌ಲೈನ್ ಸೋರಿಕೆ"),
    SEWAGE_MIXING("Sewage Mixing / Overflow", "ಒಳಚರಂಡಿ ನೀರು ಮಿಶ್ರಣ"),
    OTHER("Other Water Issue", "ಇತರ ಸಮಸ್ಯೆ");

    private final String labelEn;
    private final String labelKn;

    IssueType(String labelEn, String labelKn) {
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
