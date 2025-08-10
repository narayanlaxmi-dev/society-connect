package com.example.demo.controller;

import com.example.demo.entity.MaintenanceBill;
import com.example.demo.entity.User;
import com.example.demo.repository.MaintenanceBillRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.repository.FlatRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/maintenance-bills")
@CrossOrigin(origins = "*")
@Validated
public class MaintenanceBillController {
    @Autowired
    private MaintenanceBillRepository maintenanceBillRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private FlatRepository flatRepository;

    @GetMapping
    public ResponseEntity<List<MaintenanceBill>> getAllMaintenanceBills() {
        try {
            List<MaintenanceBill> bills = maintenanceBillRepository.findAll();
            return ResponseEntity.ok(bills);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<MaintenanceBill> getMaintenanceBillById(@PathVariable @NotNull Long id) {
        try {
            Optional<MaintenanceBill> bill = maintenanceBillRepository.findById(id);
            return bill.map(ResponseEntity::ok)
                      .orElse(ResponseEntity.notFound().build());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<MaintenanceBill>> getBillsByUser(@PathVariable @NotNull Long userId) {
        try {
            List<MaintenanceBill> bills = maintenanceBillRepository.findByUserId(userId);
            return ResponseEntity.ok(bills);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/flat/{flatId}")
    public ResponseEntity<List<MaintenanceBill>> getBillsByFlat(@PathVariable @NotNull Long flatId) {
        try {
            List<MaintenanceBill> bills = maintenanceBillRepository.findByFlatId(flatId);
            return ResponseEntity.ok(bills);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<MaintenanceBill>> getBillsByStatus(@PathVariable @NotNull String status) {
        try {
            MaintenanceBill.BillStatus billStatus = MaintenanceBill.BillStatus.valueOf(status.toUpperCase());
            List<MaintenanceBill> bills = maintenanceBillRepository.findByStatus(billStatus);
            return ResponseEntity.ok(bills);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @PostMapping
    public ResponseEntity<MaintenanceBill> createMaintenanceBill(@Valid @RequestBody MaintenanceBill bill) {
        try {
            // Validate that user and flat exist
            if (bill.getUser() == null || bill.getUser().getId() == null) {
                return ResponseEntity.badRequest().build();
            }
            if (bill.getFlat() == null || bill.getFlat().getId() == null) {
                return ResponseEntity.badRequest().build();
            }
            
            Optional<User> user = userRepository.findById(bill.getUser().getId());
            if (user.isEmpty()) {
                return ResponseEntity.badRequest().build();
            }
            
            Optional<Flat> flat = flatRepository.findById(bill.getFlat().getId());
            if (flat.isEmpty()) {
                return ResponseEntity.badRequest().build();
            }
            
            bill.setUser(user.get());
            bill.setFlat(flat.get());
            bill.setGeneratedDate(LocalDateTime.now());
            bill.setStatus(MaintenanceBill.BillStatus.PENDING);
            
            MaintenanceBill savedBill = maintenanceBillRepository.save(bill);
            return ResponseEntity.ok(savedBill);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<MaintenanceBill> updateMaintenanceBill(
            @PathVariable @NotNull Long id, 
            @Valid @RequestBody MaintenanceBill bill) {
        try {
            Optional<MaintenanceBill> existingBill = maintenanceBillRepository.findById(id);
            if (existingBill.isEmpty()) {
                return ResponseEntity.notFound().build();
            }
            
            MaintenanceBill existing = existingBill.get();
            existing.setAmount(bill.getAmount());
            existing.setDueDate(bill.getDueDate());
            existing.setDescription(bill.getDescription());
            existing.setMonth(bill.getMonth());
            
            MaintenanceBill updatedBill = maintenanceBillRepository.save(existing);
            return ResponseEntity.ok(updatedBill);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @PutMapping("/{id}/pay")
    public ResponseEntity<MaintenanceBill> payBill(
            @PathVariable @NotNull Long id,
            @RequestBody PaymentRequest paymentRequest) {
        try {
            Optional<MaintenanceBill> billOpt = maintenanceBillRepository.findById(id);
            if (billOpt.isEmpty()) {
                return ResponseEntity.notFound().build();
            }
            
            MaintenanceBill bill = billOpt.get();
            if (bill.getStatus() == MaintenanceBill.BillStatus.PAID) {
                return ResponseEntity.badRequest().build();
            }
            
            bill.setStatus(MaintenanceBill.BillStatus.PAID);
            bill.setPaidDate(LocalDateTime.now());
            bill.setPaymentMode(paymentRequest.getPaymentMode());
            bill.setTransactionId(paymentRequest.getTransactionId());
            
            MaintenanceBill updatedBill = maintenanceBillRepository.save(bill);
            return ResponseEntity.ok(updatedBill);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMaintenanceBill(@PathVariable @NotNull Long id) {
        try {
            if (!maintenanceBillRepository.existsById(id)) {
                return ResponseEntity.notFound().build();
            }
            maintenanceBillRepository.deleteById(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    // DTO for payment request
    public static class PaymentRequest {
        @NotNull(message = "Payment mode is required")
        private String paymentMode;
        
        @NotNull(message = "Transaction ID is required")
        private String transactionId;

        public String getPaymentMode() { return paymentMode; }
        public void setPaymentMode(String paymentMode) { this.paymentMode = paymentMode; }
        
        public String getTransactionId() { return transactionId; }
        public void setTransactionId(String transactionId) { this.transactionId = transactionId; }
    }
}
