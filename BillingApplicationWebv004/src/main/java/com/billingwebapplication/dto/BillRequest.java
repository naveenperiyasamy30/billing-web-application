package com.billingwebapplication.dto;

import lombok.Data;
import java.util.List;

@Data
public class BillRequest {
    private Long customerId;
    private String customerName;
    private String customerPhone;
    private List<BillItemRequest> items;
    private Double amountGiven;
}
