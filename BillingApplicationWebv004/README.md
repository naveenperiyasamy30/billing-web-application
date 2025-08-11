# Supermarket Billing System

A complete supermarket billing web application built with Spring Boot 3.5.4, Java 17, and Oracle Database with a modern responsive frontend.

## Features

### Backend (Spring Boot)
- **RESTful APIs** with layered architecture (Controller → Service → Repository)
- **Oracle Database** integration with proper sequence generators
- **PDF Generation** using OpenPDF for bill printing
- **Exception Handling** with global exception handler
- **Transaction Management** for data consistency

### Frontend (HTML/CSS/JavaScript)
- **Responsive Design** with Bootstrap 5
- **Premium Black & Blue Theme** with modern UI
- **Real-time Search** with dropdown suggestions
- **Dynamic Bill Management** with quantity controls
- **PDF Download** functionality
- **Cross-browser Compatibility**

### Core Modules

#### 1. Product Management
- Create, Read, Update, Delete products
- Unique barcode validation
- Search by product name or barcode
- Price management with proper decimal handling

#### 2. Customer Management
- Complete CRUD operations for customers
- Search by name or phone number
- Customer selection for billing

#### 3. Billing System
- Dynamic bill creation with real-time calculations
- Product search and selection
- Quantity management with +/- controls
- Automatic subtotal calculation
- Payment processing with change calculation
- PDF bill generation and download

## Technology Stack

### Backend
- **Spring Boot 3.5.4**
- **Java 17**
- **Spring Data JPA**
- **Oracle Database** (ojdbc11)
- **OpenPDF 1.3.40** for PDF generation
- **Lombok** for boilerplate reduction

### Frontend
- **HTML5/CSS3**
- **Vanilla JavaScript (ES6+)**
- **Bootstrap 5.1.3**
- **Font Awesome 6.0.0** for icons

### Database
- **Oracle Database** with sequences for primary keys
- **Hibernate** with Oracle dialect
- **JPA** with proper column definitions

## Database Schema

### Tables
1. **products** - Product information with barcode
2. **customers** - Customer details
3. **bills** - Bill headers with totals
4. **bill_items** - Individual items in bills

### Key Features
- Oracle sequences for auto-generated IDs
- Proper NUMBER(10,2) column definitions for monetary values
- Foreign key relationships with cascade operations
- Timestamp tracking for bills

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product
- `GET /api/products/search/name?q=` - Search by product name
- `GET /api/products/search/barcode?q=` - Search by barcode

### Customers
- `GET /api/customers` - Get all customers
- `GET /api/customers/{id}` - Get customer by ID
- `POST /api/customers` - Create new customer
- `PUT /api/customers/{id}` - Update customer
- `DELETE /api/customers/{id}` - Delete customer
- `GET /api/customers/search?q=` - Search customers

### Bills
- `POST /api/bills` - Create new bill
- `GET /api/bills/{id}` - Get bill by ID
- `GET /api/bills/recent` - Get recent bills
- `GET /api/bills/{id}/print` - Download bill PDF

## Installation & Setup

### Prerequisites
- Java 17 or higher
- Oracle Database (XE or higher)
- Maven 3.6+

### Database Setup
1. Create Oracle database schema
2. Update `application.properties` with your database credentials:
   ```properties
   spring.datasource.url=jdbc:oracle:thin:@localhost:1521:xe
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

### Application Setup
1. Clone the repository
2. Navigate to project directory
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```
4. Access the application at `http://localhost:9090`

## Usage

### Starting the Application
1. Ensure Oracle Database is running
2. Start the Spring Boot application
3. Open browser and navigate to `http://localhost:9090`

### Adding Products
1. Go to Products page
2. Click "Add Product"
3. Enter barcode, product name, and price
4. Save the product

### Adding Customers
1. Go to Customers page
2. Click "Add Customer"
3. Enter customer name and phone number
4. Save the customer

### Creating Bills
1. Go to the main billing page
2. Search and select a customer
3. Search and add products to the bill
4. Adjust quantities as needed
5. Enter amount given
6. Click "Paid" then "Print Bill"
7. PDF will be automatically downloaded

## File Structure

```
src/
├── main/
│   ├── java/com/billingwebapplication/
│   │   ├── controller/
│   │   │   ├── ProductsController.java
│   │   │   ├── CustomersController.java
│   │   │   └── BillingController.java
│   │   ├── service/
│   │   │   ├── ProductService.java
│   │   │   ├── CustomerService.java
│   │   │   ├── BillService.java
│   │   │   └── PdfBillService.java
│   │   ├── repository/
│   │   │   ├── ProductRepository.java
│   │   │   ├── CustomerRepository.java
│   │   │   ├── BillRepository.java
│   │   │   └── BillItemRepository.java
│   │   ├── entity/
│   │   │   ├── Product.java
│   │   │   ├── Customer.java
│   │   │   ├── Bill.java
│   │   │   └── BillItem.java
│   │   ├── dto/
│   │   │   ├── BillRequest.java
│   │   │   └── BillItemRequest.java
│   │   ├── exception/
│   │   │   ├── ProductNotFoundException.java
│   │   │   ├── CustomerNotFoundException.java
│   │   │   ├── BillNotFoundException.java
│   │   │   └── GlobalExceptionHandler.java
│   │   └── BillingApplicationWebv004Application.java
│   └── resources/
│       ├── static/
│       │   ├── index.html
│       │   ├── products.html
│       │   ├── customers.html
│       │   └── js/
│       │       ├── billing.js
│       │       ├── products.js
│       │       └── customers.js
│       └── application.properties
```

## Configuration

### Application Properties
- Server port: 9090
- Database: Oracle with Hibernate DDL auto-update
- JPA show SQL: enabled for debugging
- Oracle dialect configured

### Frontend Configuration
- API base URL: `http://localhost:9090/api`
- Bootstrap 5 for responsive design
- Font Awesome for icons
- Custom CSS for premium theme

## Features in Detail

### Billing Process
1. **Customer Selection**: Search and select existing customers or create new ones
2. **Product Addition**: Search products by name or barcode, add to bill
3. **Quantity Management**: Adjust quantities with +/- buttons or direct input
4. **Real-time Calculation**: Subtotal updates automatically
5. **Payment Processing**: Enter amount given, calculate change
6. **PDF Generation**: Generate and download professional bill PDF

### Search Functionality
- **Debounced Search**: Prevents excessive API calls
- **Dropdown Suggestions**: Real-time search results
- **Keyboard Navigation**: Escape key to close suggestions
- **Click Outside**: Auto-close suggestion dropdowns

### PDF Features
- **Professional Layout**: Clean, receipt-style design
- **Complete Information**: Customer details, items, totals
- **Automatic Download**: Browser triggers download automatically
- **Proper Formatting**: Currency formatting and alignment

## Error Handling

### Backend
- Global exception handler with JSON responses
- Custom exceptions for different error types
- Proper HTTP status codes
- Detailed error messages

### Frontend
- User-friendly alert messages
- Form validation
- Network error handling
- Graceful degradation

## Browser Support
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Performance Considerations
- Debounced search to reduce API calls
- Efficient database queries with proper indexing
- Optimized PDF generation
- Responsive design for mobile devices

## Security Notes
- No authentication implemented (as per requirements)
- CORS enabled for development
- Input validation on both frontend and backend
- SQL injection protection via JPA

## Troubleshooting

### Common Issues
1. **Database Connection**: Ensure Oracle is running and credentials are correct
2. **Port Conflicts**: Change server.port in application.properties if 9090 is busy
3. **CORS Issues**: Check browser console for CORS errors
4. **PDF Download**: Ensure browser allows downloads

### Logs
- Application logs show SQL queries and errors
- Browser console shows frontend errors
- Network tab shows API call details

## Future Enhancements
- User authentication and authorization
- Inventory management
- Sales reports and analytics
- Receipt printer integration
- Barcode scanner support
- Multi-language support
- Backup and restore functionality

## License
This project is for educational and commercial use.

## Support
For issues and questions, please check the troubleshooting section or create an issue in the repository.
