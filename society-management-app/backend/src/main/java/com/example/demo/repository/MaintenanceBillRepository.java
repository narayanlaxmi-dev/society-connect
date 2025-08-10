package com.example.demo.repository;

import com.example.demo.entity.MaintenanceBill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface MaintenanceBillRepository extends JpaRepository<MaintenanceBill, Long> {
    
    List<MaintenanceBill> findByUserId(Long userId);
    
    List<MaintenanceBill> findByFlatId(Long flatId);
    
    List<MaintenanceBill> findByStatus(MaintenanceBill.BillStatus status);
    
    List<MaintenanceBill> findByUserIdAndStatus(Long userId, MaintenanceBill.BillStatus status);
    
    List<MaintenanceBill> findByFlatIdAndStatus(Long flatId, MaintenanceBill.BillStatus status);
    
    @Query("SELECT mb FROM MaintenanceBill mb WHERE mb.dueDate < :currentDate AND mb.status = 'PENDING'")
    List<MaintenanceBill> findOverdueBills(@Param("currentDate") LocalDateTime currentDate);
    
    @Query("SELECT mb FROM MaintenanceBill mb WHERE mb.user.id = :userId AND mb.month = :month")
    List<MaintenanceBill> findByUserIdAndMonth(@Param("userId") Long userId, @Param("month") String month);
    
    @Query("SELECT SUM(mb.amount) FROM MaintenanceBill mb WHERE mb.status = 'PAID' AND mb.paidDate BETWEEN :startDate AND :endDate")
    Double getTotalPaidAmountInPeriod(@Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT COUNT(mb) FROM MaintenanceBill mb WHERE mb.status = 'PENDING' AND mb.dueDate < :currentDate")
    Long countOverdueBills(@Param("currentDate") LocalDateTime currentDate);
}
