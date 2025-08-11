// Global variables
let products = [];
let editingProductId = null;

// API Base URL
const API_BASE = 'http://localhost:9090/api';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
});

// Load all products
async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE}/products`);
        products = await response.json();
        renderProductsTable();
    } catch (error) {
        showAlert('Error loading products: ' + error.message, 'danger');
    }
}

// Render products table
function renderProductsTable() {
    const tbody = document.getElementById('productsTable');
    tbody.innerHTML = '';
    
    if (products.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center">No products found</td>
            </tr>
        `;
        return;
    }
    
    products.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.id}</td>
            <td>${product.barcode}</td>
            <td>${product.productName}</td>
            <td>₹${product.price.toFixed(2)}</td>
            <td>
                <button class="btn btn-warning btn-sm me-2" onclick="editProduct(${product.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-danger btn-sm" onclick="deleteProduct(${product.id}, '${product.productName}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Open add product modal
function openAddModal() {
    editingProductId = null;
    document.getElementById('modalTitle').textContent = 'Add Product';
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    
    const modal = new bootstrap.Modal(document.getElementById('productModal'));
    modal.show();
}

// Edit product
function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) {
        showAlert('Product not found', 'danger');
        return;
    }
    
    editingProductId = productId;
    document.getElementById('modalTitle').textContent = 'Edit Product';
    document.getElementById('productId').value = product.id;
    document.getElementById('barcode').value = product.barcode;
    document.getElementById('productName').value = product.productName;
    document.getElementById('price').value = product.price;
    
    const modal = new bootstrap.Modal(document.getElementById('productModal'));
    modal.show();
}

// Save product (create or update)
async function saveProduct() {
    const form = document.getElementById('productForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const productData = {
        barcode: document.getElementById('barcode').value,
        productName: document.getElementById('productName').value,
        price: parseFloat(document.getElementById('price').value)
    };
    
    try {
        let response;
        if (editingProductId) {
            // Update existing product
            response = await fetch(`${API_BASE}/products/${editingProductId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(productData)
            });
        } else {
            // Create new product
            response = await fetch(`${API_BASE}/products`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(productData)
            });
        }
        
        if (!response.ok) {
            throw new Error('Failed to save product');
        }
        
        const savedProduct = await response.json();
        
        if (editingProductId) {
            // Update existing product in array
            const index = products.findIndex(p => p.id === editingProductId);
            if (index !== -1) {
                products[index] = savedProduct;
            }
            showAlert('Product updated successfully!', 'success');
        } else {
            // Add new product to array
            products.push(savedProduct);
            showAlert('Product created successfully!', 'success');
        }
        
        renderProductsTable();
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('productModal'));
        modal.hide();
        
    } catch (error) {
        showAlert('Error saving product: ' + error.message, 'danger');
    }
}

// Delete product
function deleteProduct(productId, productName) {
    document.getElementById('deleteProductName').textContent = productName;
    const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
    modal.show();
    
    // Store the product ID for confirmation
    window.deleteProductId = productId;
}

// Confirm delete
async function confirmDelete() {
    const productId = window.deleteProductId;
    
    try {
        const response = await fetch(`${API_BASE}/products/${productId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error('Failed to delete product');
        }
        
        // Remove from array
        products = products.filter(p => p.id !== productId);
        renderProductsTable();
        
        showAlert('Product deleted successfully!', 'success');
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('deleteModal'));
        modal.hide();
        
    } catch (error) {
        showAlert('Error deleting product: ' + error.message, 'danger');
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
