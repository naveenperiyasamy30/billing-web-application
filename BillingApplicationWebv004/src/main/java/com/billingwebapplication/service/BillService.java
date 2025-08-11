package com.billingwebapplication.service;

import com.billingwebapplication.entity.Bill;
import com.billingwebapplication.entity.BillItem;
import com.billingwebapplication.entity.Customer;
import com.billingwebapplication.entity.Product;
import com.billingwebapplication.repository.BillRepository;
import com.billingwebapplication.dto.BillRequest;
import com.billingwebapplication.exception.BillNotFoundException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.ArrayList;

@Service
@Transactional
public class BillService {
    
    @Autowired
    private BillRepository billRepository;
    
    @Autowired
    private ProductService productService;
    
    @Autowired
    private CustomerService customerService;
    
    public Bill createBill(BillRequest billRequest) {
        Bill bill = new Bill();
        
        // Set customer information
        if (billRequest.getCustomerId() != null) {
            Customer customer = customerService.getCustomerById(billRequest.getCustomerId());
            bill.setCustomerName(customer.getCustomerName());
            bill.setCustomerPhone(customer.getPhoneNumber());
        } else {
            bill.setCustomerName(billRequest.getCustomerName());
            bill.setCustomerPhone(billRequest.getCustomerPhone());
        }
        
        bill.setAmountGiven(billRequest.getAmountGiven());
        
        // Calculate totals and create bill items
        double totalAmount = 0.0;
        List<BillItem> items = new ArrayList<>();
        
        for (var itemRequest : billRequest.getItems()) {
            Product product = productService.getProductById(itemRequest.getProductId());
            
            BillItem item = new BillItem();
            item.setProduct(product);
            item.setQuantity(itemRequest.getQuantity());
            item.setUnitPrice(product.getPrice());
            item.setTotalPrice(product.getPrice() * itemRequest.getQuantity());
            item.setBill(bill);
            
            items.add(item);
            totalAmount += item.getTotalPrice();
        }
        
        bill.setTotalAmount(totalAmount);
        bill.setBalanceReturned(billRequest.getAmountGiven() - totalAmount);
        bill.setItems(items);
        
        return billRepository.save(bill);
    }
    
    public Bill getBillById(Long id) {
        return billRepository.findById(id)
                .orElseThrow(() -> new BillNotFoundException("Bill not found with id: " + id));
    }
    
    public List<Bill> getRecentBills() {
        return billRepository.findRecentBills();
    }
}
