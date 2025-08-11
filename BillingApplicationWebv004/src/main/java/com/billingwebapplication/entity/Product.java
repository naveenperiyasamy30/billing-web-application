package com.billingwebapplication.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "products")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Product {
    
    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "products_seq")
    @SequenceGenerator(name = "products_seq", sequenceName = "products_seq", allocationSize = 1)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String barcode;
    
    @Column(nullable = false)
    private String productName;
    
    @Column(nullable = false, columnDefinition = "NUMBER(10,2)")
    private Double price;
}
