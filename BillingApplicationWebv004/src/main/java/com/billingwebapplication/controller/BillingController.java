package com.billingwebapplication.controller;

import com.billingwebapplication.entity.Bill;
import com.billingwebapplication.service.BillService;
import com.billingwebapplication.service.PdfBillService;
import com.billingwebapplication.dto.BillRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/bills")
@CrossOrigin(origins = "*")
public class BillingController {
    
    @Autowired
    private BillService billService;
    
    @Autowired
    private PdfBillService pdfBillService;
    
    @PostMapping
    public ResponseEntity<Bill> createBill(@RequestBody BillRequest billRequest) {
        return ResponseEntity.ok(billService.createBill(billRequest));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Bill> getBillById(@PathVariable Long id) {
        return ResponseEntity.ok(billService.getBillById(id));
    }
    
    @GetMapping("/recent")
    public ResponseEntity<List<Bill>> getRecentBills() {
        return ResponseEntity.ok(billService.getRecentBills());
    }
    
    @GetMapping("/{id}/print")
    public ResponseEntity<byte[]> printBill(@PathVariable Long id) {
        Bill bill = billService.getBillById(id);
        byte[] pdfBytes = pdfBillService.generateBillPdf(bill);
        
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_PDF);
        headers.setContentDispositionFormData("attachment", "bill-" + id + ".pdf");
        
        return ResponseEntity.ok()
                .headers(headers)
                .body(pdfBytes);
    }
}
