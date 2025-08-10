# Society Management .NET Module

This .NET module works alongside the Spring Boot backend to provide additional functionality for the Society Management System.

## Features

- **Payment Processing**: Handles payment processing with external gateways
- **Notification System**: Manages email and SMS notifications
- **Reporting**: Generates various reports
- **Audit Logging**: Tracks all system activities
- **Spring Boot Integration**: Seamlessly integrates with the Spring Boot backend

## Prerequisites

- .NET 8.0 SDK
- MySQL Database
- Spring Boot backend running on port 8081

## Configuration

1. Update `appsettings.json` with your database connection string:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=society_db;User=root;Password=your_password;"
  }
}
```

2. Configure JWT settings:
```json
{
  "Jwt": {
    "Key": "your-super-secret-key-here",
    "Issuer": "SocietyManagementDotNet",
    "Audience": "SocietyManagementApp"
  }
}
```

## Running the Application

1. Navigate to the dotnet-module directory:
```bash
cd dotnet-module
```

2. Restore dependencies:
```bash
dotnet restore
```

3. Run the application:
```bash
dotnet run
```

The application will start on `https://localhost:7000` (or the next available port).

## API Endpoints

### Payment Endpoints
- `POST /api/payment` - Process a new payment
- `GET /api/payment/{id}` - Get payment by ID
- `GET /api/payment/user/{userId}` - Get payments by user
- `GET /api/payment/bill/{billId}` - Get payments by bill
- `PUT /api/payment/{id}/status` - Update payment status
- `GET /api/payment/total` - Get total payments in date range

### Notification Endpoints
- `POST /api/notification` - Create notification
- `GET /api/notification/{id}` - Get notification by ID
- `GET /api/notification/user/{userId}` - Get notifications by user
- `PUT /api/notification/{id}/read` - Mark notification as read

## Integration with Spring Boot

The .NET module communicates with the Spring Boot backend through HTTP APIs. The bridge service handles:

- Syncing maintenance bills
- Updating bill statuses
- Sending notifications
- User data synchronization

## Database Schema

The .NET module uses the same MySQL database as the Spring Boot application and adds additional tables:

- `payments` - Payment records
- `notifications` - System notifications
- `reports` - Generated reports
- `audit_logs` - System audit trail

## Development

### Adding New Features

1. Create models in the `Models` folder
2. Add services in the `Services` folder
3. Create controllers in the `Controllers` folder
4. Update the database context if needed

### Testing

Run tests with:
```bash
dotnet test
```

## Deployment

1. Build the application:
```bash
dotnet publish -c Release
```

2. Deploy the published files to your server

3. Ensure the Spring Boot backend is running and accessible

## Troubleshooting

- Check that the Spring Boot backend is running on port 8081
- Verify database connection string
- Check JWT configuration
- Review logs for detailed error messages
