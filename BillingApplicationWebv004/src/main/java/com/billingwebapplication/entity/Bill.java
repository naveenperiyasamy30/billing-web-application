package com.billingwebapplication.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonManagedReference;

@Entity
@Table(name = "bills")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Bill {
    
    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "bills_seq")
    @SequenceGenerator(name = "bills_seq", sequenceName = "bills_seq", allocationSize = 1)
    private Long id;
    
    @Column(nullable = false)
    private String customerName;
    
    @Column(nullable = false)
    private String customerPhone;
    
    @Column(nullable = false, columnDefinition = "NUMBER(10,2)")
    private Double totalAmount;
    
    @Column(nullable = false, columnDefinition = "NUMBER(10,2)")
    private Double amountGiven;
    
    @Column(nullable = false, columnDefinition = "NUMBER(10,2)")
    private Double balanceReturned;
    
    @Column(nullable = false)
    private LocalDateTime createdAt;
    
    @OneToMany(mappedBy = "bill", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @JsonManagedReference
    private List<BillItem> items = new ArrayList<>();
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
