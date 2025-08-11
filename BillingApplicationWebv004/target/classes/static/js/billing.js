// Global variables
let selectedCustomer = null;
let billItems = [];
let subtotal = 0;

// API Base URL
const API_BASE = 'http://localhost:9090/api';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    updateSubtotal();
});

function setupEventListeners() {
    // Customer search
    const customerSearch = document.getElementById('customerSearch');
    customerSearch.addEventListener('input', debounce(handleCustomerSearch, 300));
    customerSearch.addEventListener('keydown', handleCustomerKeydown);
    
    // Product search
    const productSearch = document.getElementById('productSearch');
    productSearch.addEventListener('input', debounce(handleProductSearch, 300));
    productSearch.addEventListener('keydown', handleProductKeydown);
    
    // Amount given
    const amountGiven = document.getElementById('amountGiven');
    amountGiven.addEventListener('input', handleAmountGivenChange);
    
    // Buttons
    document.getElementById('paidBtn').addEventListener('click', handlePaid);
    document.getElementById('printBtn').addEventListener('click', handlePrint);
}

// Customer search functionality
async function handleCustomerSearch(e) {
    const query = e.target.value.trim();
    if (query.length < 2) {
        hideSuggestions('customerSuggestions');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/customers/search?q=${encodeURIComponent(query)}`);
        const customers = await response.json();
        showCustomerSuggestions(customers);
    } catch (error) {
        showAlert('Error searching customers', 'danger');
    }
}

function showCustomerSuggestions(customers) {
    const container = document.getElementById('customerSuggestions');
    container.innerHTML = '';
    
    if (customers.length === 0) {
        container.innerHTML = '<div class="suggestion-item">No customers found</div>';
    } else {
        customers.forEach(customer => {
            const item = document.createElement('div');
            item.className = 'suggestion-item';
            item.textContent = `${customer.customerName} - ${customer.phoneNumber}`;
            item.addEventListener('click', () => selectCustomer(customer));
            container.appendChild(item);
        });
    }
    
    container.style.display = 'block';
}

function selectCustomer(customer) {
    selectedCustomer = customer;
    document.getElementById('customerSearch').value = `${customer.customerName} - ${customer.phoneNumber}`;
    document.getElementById('customerName').textContent = customer.customerName;
    document.getElementById('customerPhone').textContent = customer.phoneNumber;
    document.getElementById('selectedCustomer').style.display = 'block';
    hideSuggestions('customerSuggestions');
    updatePaidButton();
}

// Product search functionality
async function handleProductSearch(e) {
    const query = e.target.value.trim();
    if (query.length < 2) {
        hideSuggestions('productSuggestions');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/products/search/name?q=${encodeURIComponent(query)}`);
        const products = await response.json();
        showProductSuggestions(products);
    } catch (error) {
        showAlert('Error searching products', 'danger');
    }
}

function showProductSuggestions(products) {
    const container = document.getElementById('productSuggestions');
    container.innerHTML = '';
    
    if (products.length === 0) {
        container.innerHTML = '<div class="suggestion-item">No products found</div>';
    } else {
        products.forEach(product => {
            const item = document.createElement('div');
            item.className = 'suggestion-item';
            item.textContent = `${product.productName} - ₹${product.price.toFixed(2)}`;
            item.addEventListener('click', () => addProductToBill(product));
            container.appendChild(item);
        });
    }
    
    container.style.display = 'block';
}

function addProductToBill(product) {
    // Check if product already exists in bill
    const existingItem = billItems.find(item => item.product.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
        updateItemTotal(existingItem);
    } else {
        const newItem = {
            product: product,
            quantity: 1,
            unitPrice: product.price,
            totalPrice: product.price
        };
        billItems.push(newItem);
    }
    
    document.getElementById('productSearch').value = '';
    hideSuggestions('productSuggestions');
    renderBillItems();
    updateSubtotal();
    updatePaidButton();
}

// Bill items rendering
function renderBillItems() {
    const tbody = document.getElementById('billItems');
    tbody.innerHTML = '';
    
    billItems.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.product.productName}</td>
            <td>₹${item.unitPrice.toFixed(2)}</td>
            <td>
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="changeQuantity(${index}, -1)">-</button>
                    <input type="number" class="form-control quantity-input" value="${item.quantity}" 
                           min="1" onchange="updateQuantity(${index}, this.value)">
                    <button class="quantity-btn" onclick="changeQuantity(${index}, 1)">+</button>
                </div>
            </td>
            <td>₹${item.totalPrice.toFixed(2)}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="removeItem(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function changeQuantity(index, delta) {
    const item = billItems[index];
    const newQuantity = Math.max(1, item.quantity + delta);
    item.quantity = newQuantity;
    updateItemTotal(item);
    renderBillItems();
    updateSubtotal();
    updatePaidButton();
}

function updateQuantity(index, newQuantity) {
    const item = billItems[index];
    item.quantity = Math.max(1, parseInt(newQuantity) || 1);
    updateItemTotal(item);
    renderBillItems();
    updateSubtotal();
    updatePaidButton();
}

function updateItemTotal(item) {
    item.totalPrice = item.unitPrice * item.quantity;
}

function removeItem(index) {
    billItems.splice(index, 1);
    renderBillItems();
    updateSubtotal();
    updatePaidButton();
}

function updateSubtotal() {
    subtotal = billItems.reduce((sum, item) => sum + item.totalPrice, 0);
    document.getElementById('subtotal').value = `₹${subtotal.toFixed(2)}`;
}

function handleAmountGivenChange() {
    const amountGiven = parseFloat(document.getElementById('amountGiven').value) || 0;
    const change = amountGiven - subtotal;
    document.getElementById('change').value = `₹${change.toFixed(2)}`;
    updatePaidButton();
}

function updatePaidButton() {
    const paidBtn = document.getElementById('paidBtn');
    const amountGiven = parseFloat(document.getElementById('amountGiven').value) || 0;
    const canPay = selectedCustomer && billItems.length > 0 && amountGiven >= subtotal;
    paidBtn.disabled = !canPay;
}

// Payment and printing
function handlePaid() {
    const amountGiven = parseFloat(document.getElementById('amountGiven').value);
    if (amountGiven < subtotal) {
        showAlert('Amount given must be greater than or equal to subtotal', 'warning');
        return;
    }
    
    document.getElementById('printBtn').disabled = false;
    showAlert('Payment processed successfully!', 'success');
}

async function handlePrint() {
    if (!selectedCustomer || billItems.length === 0) {
        showAlert('Please select a customer and add items first', 'warning');
        return;
    }
    
    const amountGiven = parseFloat(document.getElementById('amountGiven').value) || 0;
    
	if (!billItems || billItems.length === 0) {
	    showAlert('Please add at least one product to the bill', 'warning');
	    return;
	}

	const billRequest = {
	    customerId: selectedCustomer.id,
	    customerName: selectedCustomer.customerName,
	    customerPhone: selectedCustomer.phoneNumber,
	    items: billItems
	        .filter(item => item && item.product && item.product.id) // ensures valid objects
	        .map(item => ({
	            productId: item.product.id,
	            quantity: item.quantity
	        })),
	    amountGiven: amountGiven
	};

	// Debug log to check JSON before sending
	console.log("Sending Bill Request:", JSON.stringify(billRequest, null, 2));
    
    try {
        // Create bill
        const createResponse = await fetch(`${API_BASE}/bills`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(billRequest)
        });
        
        if (!createResponse.ok) {
            throw new Error('Failed to create bill');
        }
        
        const bill = await createResponse.json();
        
        // Download PDF
        const pdfResponse = await fetch(`${API_BASE}/bills/${bill.id}/print`);
        if (!pdfResponse.ok) {
            throw new Error('Failed to generate PDF');
        }
        
        const blob = await pdfResponse.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `bill-${bill.id}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        
        showAlert('Bill created and PDF downloaded successfully!', 'success');
        clearBill();
        
    } catch (error) {
        showAlert('Error creating bill: ' + error.message, 'danger');
    }
}

function clearBill() {
    selectedCustomer = null;
    billItems = [];
    subtotal = 0;
    
    document.getElementById('customerSearch').value = '';
    document.getElementById('productSearch').value = '';
    document.getElementById('amountGiven').value = '';
    document.getElementById('subtotal').value = '₹0.00';
    document.getElementById('change').value = '₹0.00';
    document.getElementById('selectedCustomer').style.display = 'none';
    document.getElementById('billItems').innerHTML = '';
    document.getElementById('paidBtn').disabled = true;
    document.getElementById('printBtn').disabled = true;
    
    hideSuggestions('customerSuggestions');
    hideSuggestions('productSuggestions');
}

// Utility functions
function hideSuggestions(containerId) {
    document.getElementById(containerId).style.display = 'none';
}

function handleCustomerKeydown(e) {
    if (e.key === 'Escape') {
        hideSuggestions('customerSuggestions');
    }
}

function handleProductKeydown(e) {
    if (e.key === 'Escape') {
        hideSuggestions('productSuggestions');
    }
}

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

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Close suggestions when clicking outside
document.addEventListener('click', function(e) {
    if (!e.target.closest('.position-relative')) {
        hideSuggestions('customerSuggestions');
        hideSuggestions('productSuggestions');
    }
});
