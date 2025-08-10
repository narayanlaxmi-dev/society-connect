using SocietyManagementDotNet.Models;

namespace SocietyManagementDotNet.Services
{
    public interface IPaymentService
    {
        Task<Payment> ProcessPaymentAsync(Payment payment);
        Task<Payment> GetPaymentByIdAsync(int id);
        Task<IEnumerable<Payment>> GetPaymentsByUserIdAsync(long userId);
        Task<IEnumerable<Payment>> GetPaymentsByBillIdAsync(long billId);
        Task<Payment> UpdatePaymentStatusAsync(int id, string status);
        Task<bool> ValidatePaymentAsync(Payment payment);
        Task<decimal> GetTotalPaymentsByDateRangeAsync(DateTime startDate, DateTime endDate);
    }
}
