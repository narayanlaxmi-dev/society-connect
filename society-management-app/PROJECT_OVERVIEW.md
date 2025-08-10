# Society Management System - Complete Overview

## Project Architecture

This Society Management System is built with a **microservices architecture** combining:

1. **Frontend**: React.js with Vite
2. **Backend**: Spring Boot (Java)
3. **Additional Module**: .NET Core for specialized services
4. **Database**: MySQL (shared between Spring Boot and .NET)

## 🏗️ System Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Frontend │    │  Spring Boot    │    │   .NET Module   │
│                 │    │   Backend       │    │                 │
│  - User Interface│◄──►│  - Core Business│◄──►│  - Payment Proc │
│  - Validation   │    │  - Data Models  │    │  - Notifications│
│  - State Mgmt   │    │  - API Endpoints│    │  - Reporting    │
│  - Real-time UI │    │  - Security     │    │  - Audit Logging│
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │                       │
                                ▼                       ▼
                       ┌─────────────────────────────────────────┐
                       │           MySQL Database                │
                       │                                         │
                       │  - Users, Flats, Bills, Complaints     │
                       │  - Payments, Notifications, Reports    │
                       │  - Audit Logs, Documents, Visitors     │
                       └─────────────────────────────────────────┘
```

## 📁 Project Structure

```
society-management-app/
├── backend/                    # Spring Boot Backend
│   ├── src/main/java/com/example/demo/
│   │   ├── controller/         # REST Controllers
│   │   ├── entity/            # JPA Entities with validation
│   │   ├── repository/        # Data Access Layer
│   │   └── SecurityConfig.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
├── dotnet-module/             # .NET Core Module
│   ├── Controllers/           # API Controllers
│   ├── Models/               # Entity Models
│   ├── Services/             # Business Logic
│   ├── Data/                 # Database Context
│   └── appsettings.json
├── src/                      # React Frontend
│   ├── components/           # Reusable Components
│   ├── pages/               # Page Components
│   ├── contexts/            # React Contexts
│   ├── services/            # API Services
│   ├── utils/               # Utilities & Validation
│   └── main.jsx
└── README.md
```

## 🔧 Key Features Implemented

### 1. **Enhanced Validation System**
- **Frontend**: Comprehensive client-side validation with real-time feedback
- **Backend**: Bean Validation with custom annotations
- **Database**: Constraint-level validation

### 2. **Database Normalization & Relationships**
- **Proper Entity Relationships**: One-to-Many, Many-to-One mappings
- **Normalized Schema**: Eliminated data redundancy
- **Referential Integrity**: Foreign key constraints
- **Indexing**: Optimized query performance

### 3. **Maintenance Bill Module (Fixed)**
- **Enhanced Entity**: Proper relationships with User and Flat
- **Status Management**: PENDING, PAID, OVERDUE, CANCELLED
- **Payment Processing**: Integration with .NET payment service
- **Validation**: Amount, dates, and business rules
- **Filtering**: By status, user, flat, date range

### 4. **.NET Module Integration**
- **Payment Processing**: External gateway integration
- **Notification System**: Email and SMS capabilities
- **Reporting Engine**: Dynamic report generation
- **Audit Logging**: Complete system activity tracking
- **Spring Boot Bridge**: Seamless communication

### 5. **Frontend Improvements**
- **Real-time Validation**: Instant feedback on form inputs
- **Enhanced UI/UX**: Modern, responsive design
- **Error Handling**: Comprehensive error management
- **Loading States**: Better user experience
- **Filtering & Search**: Advanced data filtering

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Node.js 18+
- .NET 8.0 SDK
- MySQL 8.0+
- Maven

### 1. Database Setup
```sql
-- Run the provided SQL script
source society_db_setup.sql
```

### 2. Spring Boot Backend
```bash
cd backend
mvn spring-boot:run
```
- Runs on: http://localhost:8081
- API Documentation: http://localhost:8081/swagger-ui.html

### 3. .NET Module
```bash
cd dotnet-module
dotnet restore
dotnet run
```
- Runs on: https://localhost:7000
- API Documentation: https://localhost:7000/swagger

### 4. React Frontend
```bash
npm install
npm run dev
```
- Runs on: http://localhost:5173

## 📊 Database Schema

### Core Tables (Spring Boot)
- `users` - User accounts and profiles
- `flats` - Flat information with user relationships
- `maintenance_bills` - Bills with proper relationships
- `complaints` - User complaints
- `notices` - Society notices
- `visitors` - Visitor management
- `documents` - Document storage

### Additional Tables (.NET Module)
- `payments` - Payment processing records
- `notifications` - System notifications
- `reports` - Generated reports
- `audit_logs` - System audit trail

## 🔐 Security Features

### Authentication & Authorization
- JWT-based authentication
- Role-based access control (ADMIN, RESIDENT, SECURITY)
- Password encryption with BCrypt
- Session management

### Data Validation
- Input sanitization
- SQL injection prevention
- XSS protection
- CSRF protection

## 📈 Performance Optimizations

### Database
- Proper indexing on frequently queried columns
- Optimized queries with JPA/Hibernate
- Connection pooling
- Query result caching

### Frontend
- Code splitting and lazy loading
- Optimized bundle size
- Efficient state management
- Memoized components

### Backend
- Response caching
- Async processing
- Database connection pooling
- API rate limiting

## 🔄 API Integration

### Spring Boot ↔ .NET Communication
- HTTP REST APIs for data synchronization
- Shared database for consistency
- Bridge service for seamless integration
- Error handling and retry mechanisms

### Frontend ↔ Backend Communication
- Axios for HTTP requests
- JWT token authentication
- Error interceptors
- Request/response logging

## 🧪 Testing Strategy

### Backend Testing
- Unit tests for services
- Integration tests for controllers
- Repository layer testing
- Security testing

### Frontend Testing
- Component testing with React Testing Library
- Integration testing
- E2E testing with Cypress
- Validation testing

## 📝 Validation Rules

### User Registration
- Email: Valid email format, unique
- Password: Min 6 chars, uppercase, lowercase, number
- Phone: 10 digits
- Name: 2-50 characters

### Flat Management
- Flat Number: Format A001, B002, etc.
- Block: Single letter A-Z
- Floor: 1-50
- Residents: 1-10

### Maintenance Bills
- Amount: 0.01 - 999,999.99
- Month: Format "Month YYYY"
- Due Date: Future date
- Description: Optional, max 500 chars

## 🚀 Deployment

### Production Setup
1. **Database**: Configure production MySQL instance
2. **Spring Boot**: Deploy to application server
3. **.NET Module**: Deploy to IIS or Azure
4. **Frontend**: Build and deploy to CDN/web server
5. **Environment Variables**: Configure production settings

### Docker Support
- Multi-stage builds for optimization
- Environment-specific configurations
- Health checks and monitoring
- Load balancing setup

## 🔧 Maintenance & Monitoring

### Logging
- Structured logging with correlation IDs
- Error tracking and alerting
- Performance monitoring
- Audit trail maintenance

### Backup Strategy
- Database backups (daily)
- Application state backups
- Configuration backups
- Disaster recovery plan

## 📞 Support & Documentation

### API Documentation
- Swagger/OpenAPI for Spring Boot
- Swagger for .NET module
- Postman collections available
- Integration examples

### Code Documentation
- Inline code comments
- README files for each module
- Architecture documentation
- Deployment guides

## 🎯 Future Enhancements

### Planned Features
- Mobile app development
- Real-time notifications
- Advanced reporting dashboard
- Payment gateway integration
- Document management system
- Visitor QR code system
- Maintenance scheduling
- Emergency contact system

### Technical Improvements
- Microservices decomposition
- Event-driven architecture
- GraphQL API implementation
- Real-time WebSocket communication
- Advanced caching strategies
- Performance monitoring
- Automated testing pipeline
- CI/CD implementation

---

This comprehensive system provides a robust foundation for society management with proper validation, normalization, relationships, and a modern microservices architecture that can scale with your needs.
