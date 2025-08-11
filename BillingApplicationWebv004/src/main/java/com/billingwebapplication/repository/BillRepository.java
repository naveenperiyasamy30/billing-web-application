package com.billingwebapplication.repository;

import com.billingwebapplication.entity.Bill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface BillRepository extends JpaRepository<Bill, Long> {
    
    @Query("SELECT b FROM Bill b ORDER BY b.createdAt DESC")
    List<Bill> findRecentBills();
}
