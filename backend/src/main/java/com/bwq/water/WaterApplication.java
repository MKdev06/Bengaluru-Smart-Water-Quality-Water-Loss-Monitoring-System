package com.bwq.water;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class WaterApplication {

    public static void main(String[] args) {
        SpringApplication.run(WaterApplication.class, args);
        System.out.println("==================================================================");
        System.out.println(">>> Bharat Water Quality (BWQ) Backend Started on port 8080! <<<");
        System.out.println(">>> Database:    PostgreSQL (Managed via pgAdmin 4)             <<<");
        System.out.println(">>> REST APIs:   http://localhost:8080/api/                     <<<");
        System.out.println("==================================================================");
    }
}
