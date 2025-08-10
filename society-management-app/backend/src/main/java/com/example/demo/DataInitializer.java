package com.example.demo;

import com.example.demo.entity.User;
import com.example.demo.entity.Flat;
import com.example.demo.entity.Notice;
import com.example.demo.repository.UserRepository;
import com.example.demo.repository.FlatRepository;
import com.example.demo.repository.NoticeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FlatRepository flatRepository;

    @Autowired
    private NoticeRepository noticeRepository;

    @Override
    public void run(String... args) throws Exception {
        // Create sample users
        if (userRepository.count() == 0) {
            BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
            
            User admin = new User();
            admin.setName("Admin User");
            admin.setEmail("admin@society.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole("admin");
            admin.setPhone("1234567890");
            userRepository.save(admin);

            User resident = new User();
            resident.setName("John Resident");
            resident.setEmail("resident@society.com");
            resident.setPassword(passwordEncoder.encode("resident123"));
            resident.setRole("resident");
            resident.setPhone("9876543210");
            userRepository.save(resident);

            User security = new User();
            security.setName("Security Guard");
            security.setEmail("security@society.com");
            security.setPassword(passwordEncoder.encode("security123"));
            security.setRole("security");
            security.setPhone("5555555555");
            userRepository.save(security);
        }

        // Create sample flats
        if (flatRepository.count() == 0) {
            Flat flat1 = new Flat();
            flat1.setNumber("A101");
            flat1.setBlock("A");
            flat1.setFloor(1);
            flat1.setResidents(4);
            flatRepository.save(flat1);

            Flat flat2 = new Flat();
            flat2.setNumber("B202");
            flat2.setBlock("B");
            flat2.setFloor(2);
            flat2.setResidents(3);
            flatRepository.save(flat2);

            Flat flat3 = new Flat();
            flat3.setNumber("C303");
            flat3.setBlock("C");
            flat3.setFloor(3);
            flat3.setResidents(2);
            flatRepository.save(flat3);
        }

        // Create sample notices
        if (noticeRepository.count() == 0) {
            Notice notice1 = new Notice();
            notice1.setTitle("Water Supply Maintenance");
            notice1.setContent("Water supply will be interrupted tomorrow from 10 AM to 2 PM for maintenance work.");
            notice1.setCreatedAt(LocalDateTime.now());
            noticeRepository.save(notice1);

            Notice notice2 = new Notice();
            notice2.setTitle("Society Meeting");
            notice2.setContent("Monthly society meeting scheduled for Sunday at 6 PM in the community hall.");
            notice2.setCreatedAt(LocalDateTime.now());
            noticeRepository.save(notice2);
        }

        System.out.println("Sample data initialized successfully!");
    }
}
