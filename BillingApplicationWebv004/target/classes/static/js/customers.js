// Global variables
let customers = [];
let editingCustomerId = null;

// API Base URL
const API_BASE = 'http://localhost:9090/api';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadCustomers();
});

// Load all customers
async function loadCustomers() {
    try {
        const response = await fetch(`${API_BASE}/customers`);
        customers = await response.json();
        renderCustomersTable();
    } catch (error) {
        showAlert('Error loading customers: ' + error.message, 'danger');
    }
}

// Render customers table
function renderCustomersTable() {
    const tbody = document.getElementById('customersTable');
    tbody.innerHTML = '';
    
    if (customers.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="4" class="text-center">No customers found</td>
            </tr>
        `;
        return;
    }
    
    customers.forEach(customer => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${customer.id}</td>
            <td>${customer.customerName}</td>
            <td>${customer.phoneNumber}</td>
            <td>
                <button class="btn btn-warning btn-sm me-2" onclick="editCustomer(${customer.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-danger btn-sm" onclick="deleteCustomer(${customer.id}, '${customer.customerName}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Open add customer modal
function openAddModal() {
    editingCustomerId = null;
    document.getElementById('modalTitle').textContent = 'Add Customer';
    document.getElementById('customerForm').reset();
    document.getElementById('customerId').value = '';
    
    const modal = new bootstrap.Modal(document.getElementById('customerModal'));
    modal.show();
}

// Edit customer
function editCustomer(customerId) {
    const customer = customers.find(c => c.id === customerId);
    if (!customer) {
        showAlert('Customer not found', 'danger');
        return;
    }
    
    editingCustomerId = customerId;
    document.getElementById('modalTitle').textContent = 'Edit Customer';
    document.getElementById('customerId').value = customer.id;
    document.getElementById('customerName').value = customer.customerName;
    document.getElementById('phoneNumber').value = customer.phoneNumber;
    
    const modal = new bootstrap.Modal(document.getElementById('customerModal'));
    modal.show();
}

// Save customer (create or update)
async function saveCustomer() {
    const form = document.getElementById('customerForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const customerData = {
        customerName: document.getElementById('customerName').value,
        phoneNumber: document.getElementById('phoneNumber').value
    };
    
    try {
        let response;
        if (editingCustomerId) {
            // Update existing customer
            response = await fetch(`${API_BASE}/customers/${editingCustomerId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(customerData)
            });
        } else {
            // Create new customer
            response = await fetch(`${API_BASE}/customers`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(customerData)
            });
        }
        
        if (!response.ok) {
            throw new Error('Failed to save customer');
        }
        
        const savedCustomer = await response.json();
        
        if (editingCustomerId) {
            // Update existing customer in array
            const index = customers.findIndex(c => c.id === editingCustomerId);
            if (index !== -1) {
                customers[index] = savedCustomer;
            }
            showAlert('Customer updated successfully!', 'success');
        } else {
            // Add new customer to array
            customers.push(savedCustomer);
            showAlert('Customer created successfully!', 'success');
        }
        
        renderCustomersTable();
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('customerModal'));
        modal.hide();
        
    } catch (error) {
        showAlert('Error saving customer: ' + error.message, 'danger');
    }
}

// Delete customer
function deleteCustomer(customerId, customerName) {
    document.getElementById('deleteCustomerName').textContent = customerName;
    const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
    modal.show();
    
    // Store the customer ID for confirmation
    window.deleteCustomerId = customerId;
}

// Confirm delete
async function confirmDelete() {
    const customerId = window.deleteCustomerId;
    
    try {
        const response = await fetch(`${API_BASE}/customers/${customerId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error('Failed to delete customer');
        }
        
        // Remove from array
        customers = customers.filter(c => c.id !== customerId);
        renderCustomersTable();
        
        showAlert('Customer deleted successfully!', 'success');
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('deleteModal'));
        modal.hide();
        
    } catch (error) {
        showAlert('Error deleting customer: ' + error.message, 'danger');
    }
}

// Show alert message
function showAlert(message, type) {
    const container = document.getElementById('alertContainer');
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-dismissible fade show`;
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    container.appendChild(alert);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (alert.parentNode) {
            alert.remove();
        }
    }, 5000);
}
