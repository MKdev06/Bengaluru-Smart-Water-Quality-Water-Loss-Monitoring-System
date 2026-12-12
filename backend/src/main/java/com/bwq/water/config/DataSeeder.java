package com.bwq.water.config;

import com.bwq.water.model.*;
import com.bwq.water.repo.ComplaintRepository;
import com.bwq.water.repo.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ComplaintRepository complaintRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository,
                      ComplaintRepository complaintRepository,
                      PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.complaintRepository = complaintRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        // Clean and reseed if old Bhopal demo data exists or table is empty
        if (complaintRepository.count() > 0) {
            Complaint first = complaintRepository.findAll().get(0);
            if (first.getWard() != null && first.getWard().contains("Koramangala")) {
                return; // Already seeded with Bengaluru data
            }
            complaintRepository.deleteAll();
            userRepository.deleteAll();
        }

        System.out.println(">>> BWSSB: Seeding Bengaluru Smart Water Quality Demo Data...");

        // 1. Seed Bengaluru Demo Users
        User citizen = new User(
                "Praveen Rao",
                "citizen@bwssb.in",
                passwordEncoder.encode("citizen123"),
                "9845012345",
                Role.CITIZEN,
                "Ward 151 - Koramangala"
        );
        userRepository.save(citizen);

        User admin = new User(
                "BWSSB Executive Engineer Kulkarni",
                "admin@bwssb.in",
                passwordEncoder.encode("admin123"),
                "9448098765",
                Role.ADMIN,
                "Bengaluru Central Division"
        );
        userRepository.save(admin);

        // 2. Seed Bengaluru Sample Complaints (Step 7 & 8)
        // Complaint 1: Major pipeline leak in Indiranagar
        Complaint c1 = new Complaint();
        c1.setComplaintCode("BWQ-2026-00001");
        c1.setCitizenName("Praveen Rao");
        c1.setCitizenEmail("citizen@bwssb.in");
        c1.setCitizenPhone("9845012345");
        c1.setUser(citizen);
        c1.setIssueType(IssueType.PIPELINE_LEAKAGE);
        c1.setWard("Ward 112 - Indiranagar");
        c1.setAddress("100 Feet Road, Near CMH Junction");
        c1.setLandmark("Opposite Metro Pillar 84");
        c1.setLatitude(12.9784);
        c1.setLongitude(77.6408);
        c1.setDescription("Underground Cauvery water trunk line crack. Continuous high pressure potable water gushing on 100 Feet Road pavement.");
        c1.setSeverity("Major");
        c1.setEstimatedWaterLossLitersPerHour(800.0);
        c1.setStatus(ComplaintStatus.ACTION_IN_PROGRESS);
        c1.setCreatedAt(LocalDateTime.now().minusHours(6));
        c1.setUpdatedAt(LocalDateTime.now().minusHours(1));

        c1.addStatusUpdate(new StatusUpdate(c1, ComplaintStatus.SUBMITTED, "Complaint logged via Bengaluru citizen portal. Dispatched to BWSSB East Division.", "System"));
        c1.addStatusUpdate(new StatusUpdate(c1, ComplaintStatus.UNDER_VERIFICATION, "Field Junior Engineer verified pipeline joint rupture on site.", "BWSSB JE Ramesh"));
        c1.addStatusUpdate(new StatusUpdate(c1, ComplaintStatus.ACTION_IN_PROGRESS, "Excavation and pipe-clamp repair crew deployed with water tanker bypass.", "BWSSB Executive Engineer Kulkarni"));
        complaintRepository.save(c1);

        // Complaint 2: Sewage Mixing near Bellandur Lake boundary
        Complaint c2 = new Complaint();
        c2.setComplaintCode("BWQ-2026-00002");
        c2.setCitizenName("Ananya Hegde");
        c2.setCitizenEmail("ananya.hegde@outlook.com");
        c2.setCitizenPhone("9880123456");
        c2.setIssueType(IssueType.SEWAGE_MIXING);
        c2.setWard("Ward 150 - Bellandur");
        c2.setAddress("Yemalur Main Road, Near Lake Inflow Channel");
        c2.setLandmark("Behind Wind Tunnel Road");
        c2.setLatitude(12.9304);
        c2.setLongitude(77.6784);
        c2.setDescription("Overflowing storm water drain with sewage seeping into the residential drinking water delivery line chambers.");
        c2.setSeverity("Major");
        c2.setEstimatedWaterLossLitersPerHour(0.0);
        c2.setStatus(ComplaintStatus.UNDER_VERIFICATION);
        c2.setCreatedAt(LocalDateTime.now().minusHours(4));
        c2.setUpdatedAt(LocalDateTime.now().minusHours(2));

        c2.addStatusUpdate(new StatusUpdate(c2, ComplaintStatus.SUBMITTED, "High priority civic hygiene alert logged in portal.", "System"));
        c2.addStatusUpdate(new StatusUpdate(c2, ComplaintStatus.UNDER_VERIFICATION, "Sanitary inspector assigned for water sample coliform contamination testing.", "BWSSB South Division"));
        complaintRepository.save(c2);

        // Complaint 3: Dirty / Colour Change in Koramangala
        Complaint c3 = new Complaint();
        c3.setComplaintCode("BWQ-2026-00003");
        c3.setCitizenName("Karthik Murthy");
        c3.setCitizenEmail("karthik.m@gmail.com");
        c3.setCitizenPhone("9742112233");
        c3.setIssueType(IssueType.DIRTY_COLOUR_CHANGE);
        c3.setWard("Ward 151 - Koramangala");
        c3.setAddress("80 Feet Road, 5th Block Koramangala");
        c3.setLandmark("Near Sony World Signal");
        c3.setLatitude(12.9352);
        c3.setLongitude(77.6245);
        c3.setDescription("Tap water supplied from morning Cauvery cycle is brownish and muddy with sediment buildup in sump tank.");
        c3.setSeverity("Moderate");
        c3.setEstimatedWaterLossLitersPerHour(0.0);
        c3.setStatus(ComplaintStatus.SUBMITTED);
        c3.setCreatedAt(LocalDateTime.now().minusHours(3));
        c3.setUpdatedAt(LocalDateTime.now().minusHours(3));

        c3.addStatusUpdate(new StatusUpdate(c3, ComplaintStatus.SUBMITTED, "Complaint received and scheduled for main line flushing.", "System"));
        complaintRepository.save(c3);

        // Complaint 4: Pipeline Leakage on Outer Ring Road, Marathahalli
        Complaint c4 = new Complaint();
        c4.setComplaintCode("BWQ-2026-00004");
        c4.setCitizenName("Deepak Gowda");
        c4.setCitizenEmail("deepak.gowda@gmail.com");
        c4.setCitizenPhone("9844332211");
        c4.setIssueType(IssueType.PIPELINE_LEAKAGE);
        c4.setWard("Ward 148 - Marathahalli");
        c4.setAddress("Outer Ring Road service lane near Kalamandir");
        c4.setLandmark("Near Multiplex Foot Overbridge");
        c4.setLatitude(12.9591);
        c4.setLongitude(77.6974);
        c4.setDescription("Medium pipeline leak at feeder valve causing drinking water stream into roadside drain.");
        c4.setSeverity("Moderate");
        c4.setEstimatedWaterLossLitersPerHour(250.0);
        c4.setStatus(ComplaintStatus.SUBMITTED);
        c4.setCreatedAt(LocalDateTime.now().minusDays(1));
        c4.setUpdatedAt(LocalDateTime.now().minusDays(1));

        c4.addStatusUpdate(new StatusUpdate(c4, ComplaintStatus.SUBMITTED, "Water leakage grievance logged. Hourly loss estimated at 250 L/hr.", "System"));
        complaintRepository.save(c4);

        // Complaint 5: Bad Smell / Odour in HSR Layout
        Complaint c5 = new Complaint();
        c5.setComplaintCode("BWQ-2026-00005");
        c5.setCitizenName("Swati Deshmukh");
        c5.setCitizenEmail("swati.d@rediffmail.com");
        c5.setCitizenPhone("9900112233");
        c5.setIssueType(IssueType.BAD_SMELL);
        c5.setWard("Ward 174 - HSR Layout");
        c5.setAddress("27th Main Road, Sector 1, HSR Layout");
        c5.setLandmark("Near Agara Lake Park Exit");
        c5.setLatitude(12.9121);
        c5.setLongitude(77.6446);
        c5.setDescription("Strong foul pungent smell from household Cauvery pipeline tap. Not potable for cooking or drinking.");
        c5.setSeverity("Major");
        c5.setEstimatedWaterLossLitersPerHour(0.0);
        c5.setStatus(ComplaintStatus.ACTION_IN_PROGRESS);
        c5.setCreatedAt(LocalDateTime.now().minusHours(8));
        c5.setUpdatedAt(LocalDateTime.now().minusHours(2));

        c5.addStatusUpdate(new StatusUpdate(c5, ComplaintStatus.SUBMITTED, "Complaint registered.", "System"));
        c5.addStatusUpdate(new StatusUpdate(c5, ComplaintStatus.UNDER_VERIFICATION, "Line sample taken for residual chlorine and pH assessment.", "BWSSB Quality Lab"));
        c5.addStatusUpdate(new StatusUpdate(c5, ComplaintStatus.ACTION_IN_PROGRESS, "Feeder line isolate valve opened for chemical hyperchlorination flush.", "BWSSB Executive Engineer Kulkarni"));
        complaintRepository.save(c5);

        // Complaint 6: Other / Valve block resolved in Malleshwaram
        Complaint c6 = new Complaint();
        c6.setComplaintCode("BWQ-2026-00006");
        c6.setCitizenName("Narasimha Swamy");
        c6.setCitizenEmail("n.swamy@gmail.com");
        c6.setCitizenPhone("9845998877");
        c6.setIssueType(IssueType.OTHER);
        c6.setWard("Ward 45 - Malleshwaram");
        c6.setAddress("8th Cross Road, Margosa Road Corner");
        c6.setLandmark("Opposite Malleshwaram Grounds");
        c6.setLatitude(13.0031);
        c6.setLongitude(77.5643);
        c6.setDescription("Sluice control valve jammed during evening distribution cycle, depriving households of water pressure.");
        c6.setSeverity("Minor");
        c6.setEstimatedWaterLossLitersPerHour(0.0);
        c6.setStatus(ComplaintStatus.RESOLVED);
        c6.setCreatedAt(LocalDateTime.now().minusDays(2));
        c6.setUpdatedAt(LocalDateTime.now().minusHours(5));

        c6.addStatusUpdate(new StatusUpdate(c6, ComplaintStatus.SUBMITTED, "Complaint registered.", "System"));
        c6.addStatusUpdate(new StatusUpdate(c6, ComplaintStatus.ACTION_IN_PROGRESS, "Valve maintenance team replaced worn spindle gear.", "BWSSB West Crew"));
        c6.addStatusUpdate(new StatusUpdate(c6, ComplaintStatus.RESOLVED, "Sluice valve fully serviced and operational. Normal pressure restored.", "BWSSB Executive Engineer Kulkarni"));
        complaintRepository.save(c6);

        // Complaint 7: Suspected Contamination in Whitefield
        Complaint c7 = new Complaint();
        c7.setComplaintCode("BWQ-2026-00007");
        c7.setCitizenName("Rohit Verma");
        c7.setCitizenEmail("rohit.v@techcorp.in");
        c7.setCitizenPhone("9810998811");
        c7.setIssueType(IssueType.SUSPECTED_CONTAMINATION);
        c7.setWard("Ward 84 - Whitefield");
        c7.setAddress("ITPL Main Road near Hope Farm Junction");
        c7.setLandmark("Near Channasandra Metro Station");
        c7.setLatitude(12.9698);
        c7.setLongitude(77.7499);
        c7.setDescription("Water has white milky turbidity and foam accumulation when filled in bucket.");
        c7.setSeverity("Moderate");
        c7.setEstimatedWaterLossLitersPerHour(0.0);
        c7.setStatus(ComplaintStatus.SUBMITTED);
        c7.setCreatedAt(LocalDateTime.now().minusHours(2));
        c7.setUpdatedAt(LocalDateTime.now().minusHours(2));

        c7.addStatusUpdate(new StatusUpdate(c7, ComplaintStatus.SUBMITTED, "Turbidity alert logged. Quality testing team notified.", "System"));
        complaintRepository.save(c7);

        System.out.println(">>> BWSSB Bengaluru Demo Data Seeded! Total Complaints: " + complaintRepository.count());
    }
}
