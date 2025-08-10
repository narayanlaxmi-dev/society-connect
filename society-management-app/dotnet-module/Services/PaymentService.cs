using SocietyManagementDotNet.Data;
using SocietyManagementDotNet.Models;
using Microsoft.EntityFrameworkCore;

namespace SocietyManagementDotNet.Services
{
    public class PaymentService : IPaymentService
    {
        private readonly SocietyDbContext _context;
        private readonly ILogger<PaymentService> _logger;

        public PaymentService(SocietyDbContext context, ILogger<PaymentService> logger)
        {
            _context = context;
            _logger = logger;
        }

        public async Task<Payment> ProcessPaymentAsync(Payment payment)
        {
            try
            {
                // Validate payment
                if (!await ValidatePaymentAsync(payment))
                {
                    throw new InvalidOperationException("Payment validation failed");
                }

                // Process payment through external gateway (simulated)
                payment.Status = await ProcessExternalPaymentAsync(payment);
                payment.ProcessedAt = DateTime.UtcNow;

                // Save to database
                _context.Payments.Add(payment);
                await _context.SaveChangesAsync();

                _logger.LogInformation($"Payment processed successfully. ID: {payment.Id}, Amount: {payment.Amount}");
                return payment;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error processing payment");
                throw;
            }
        }

        public async Task<Payment> GetPaymentByIdAsync(int id)
        {
            return await _context.Payments.FindAsync(id) 
                ?? throw new KeyNotFoundException($"Payment with ID {id} not found");
        }

        public async Task<IEnumerable<Payment>> GetPaymentsByUserIdAsync(long userId)
        {
            return await _context.Payments
                .Where(p => p.UserId == userId)
                .OrderByDescending(p => p.CreatedAt)
                .ToListAsync();
        }

        public async Task<IEnumerable<Payment>> GetPaymentsByBillIdAsync(long billId)
        {
            return await _context.Payments
                .Where(p => p.MaintenanceBillId == billId)
                .OrderByDescending(p => p.CreatedAt)
                .ToListAsync();
        }

        public async Task<Payment> UpdatePaymentStatusAsync(int id, string status)
        {
            var payment = await GetPaymentByIdAsync(id);
            payment.Status = status;
            payment.ProcessedAt = DateTime.UtcNow;
            
            await _context.SaveChangesAsync();
            return payment;
        }

        public async Task<bool> ValidatePaymentAsync(Payment payment)
        {
            // Check if payment already exists
            var existingPayment = await _context.Payments
                .FirstOrDefaultAsync(p => p.TransactionId == payment.TransactionId);
            
            if (existingPayment != null)
            {
                return false;
            }

            // Validate amount
            if (payment.Amount <= 0)
            {
                return false;
            }

            // Validate required fields
            if (string.IsNullOrEmpty(payment.TransactionId) || 
                string.IsNullOrEmpty(payment.PaymentMethod))
            {
                return false;
            }

            return true;
        }

        public async Task<decimal> GetTotalPaymentsByDateRangeAsync(DateTime startDate, DateTime endDate)
        {
            return await _context.Payments
                .Where(p => p.CreatedAt >= startDate && p.CreatedAt <= endDate && p.Status == "SUCCESS")
                .SumAsync(p => p.Amount);
        }

        private async Task<string> ProcessExternalPaymentAsync(Payment payment)
        {
            // Simulate external payment processing
            await Task.Delay(1000); // Simulate API call delay
            
            // Simulate success/failure based on transaction ID
            if (payment.TransactionId.StartsWith("SUCCESS"))
            {
                return "SUCCESS";
            }
            else if (payment.TransactionId.StartsWith("FAILED"))
            {
                return "FAILED";
            }
            else
            {
                // Random success/failure for demo
                return new Random().Next(1, 10) > 2 ? "SUCCESS" : "FAILED";
            }
        }
    }
}
