package com.billingwebapplication.service;

import com.billingwebapplication.entity.Customer;
import com.billingwebapplication.repository.CustomerRepository;
import com.billingwebapplication.exception.CustomerNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class CustomerService {
    
    @Autowired
    private CustomerRepository customerRepository;
    
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }
    
    public Customer getCustomerById(Long id) {
        return customerRepository.findById(id)
                .orElseThrow(() -> new CustomerNotFoundException("Customer not found with id: " + id));
    }
    
    public Customer createCustomer(Customer customer) {
        return customerRepository.save(customer);
    }
    
    public Customer updateCustomer(Long id, Customer customerDetails) {
        Customer customer = getCustomerById(id);
        customer.setCustomerName(customerDetails.getCustomerName());
        customer.setPhoneNumber(customerDetails.getPhoneNumber());
        return customerRepository.save(customer);
    }
    
    public void deleteCustomer(Long id) {
        Customer customer = getCustomerById(id);
        customerRepository.delete(customer);
    }
    
    public List<Customer> searchCustomers(String query) {
    	List<Customer> byName = customerRepository.searchCustomers(query);
//        List<Customer> byName = customerRepository.findTop10ByCustomerNameIgnoreCaseContaining(query);
        List<Customer> byPhone = customerRepository.findTop10ByPhoneNumberContaining(query);
        
        // Combine and remove duplicates
        byName.addAll(byPhone);
        return byName.stream().distinct().limit(10).toList();
    }
}
