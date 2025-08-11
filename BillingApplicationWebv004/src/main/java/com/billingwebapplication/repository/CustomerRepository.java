package com.billingwebapplication.repository;

import com.billingwebapplication.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long> {
	
	    // Name search using ROWNUM
	    @Query(
	        value = "SELECT * FROM customers c " +
	                "WHERE UPPER(c.customer_name) LIKE UPPER('%' || :q || '%') ESCAPE '\\' " +
	                "AND ROWNUM <= 10",
	        nativeQuery = true
	    )
	    List<Customer> findTop10ByCustomerNameIgnoreCaseContaining(String q);

	    // Alias method for name search
	    @Query(
	        value = "SELECT * FROM customers c " +
	                "WHERE UPPER(c.customer_name) LIKE UPPER('%' || :q || '%') ESCAPE '\\' " +
	                "AND ROWNUM <= 10",
	        nativeQuery = true
	    )
	    List<Customer> searchCustomers(String q);

	    // Phone number search — FIXED: replaced CONCAT with ||
	    @Query(
	        value = "SELECT * FROM customers c " +
	                "WHERE c.phone_number LIKE '%' || :q || '%' " +
	                "AND ROWNUM <= 10",
	        nativeQuery = true
	    )
	    List<Customer> findTop10ByPhoneNumberContaining(String q);
	}


