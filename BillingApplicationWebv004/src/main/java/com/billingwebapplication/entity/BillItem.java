package com.billingwebapplication.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "bill_items")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class BillItem {
    
    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "bill_items_seq")
    @SequenceGenerator(name = "bill_items_seq", sequenceName = "bill_items_seq", allocationSize = 1)
    private Long id;
    
    @Column(nullable = false)
    private Integer quantity;
    
    @Column(nullable = false, columnDefinition = "NUMBER(10,2)")
    private Double unitPrice;
    
    @Column(nullable = false, columnDefinition = "NUMBER(10,2)")
    private Double totalPrice;
    
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "bill_id", nullable = false)
    @JsonBackReference
    private Bill bill;
}
