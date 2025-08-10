using SocietyManagementDotNet.Models;

namespace SocietyManagementDotNet.Services
{
    public interface INotificationService
    {
        Task<Notification> CreateNotificationAsync(Notification notification);
        Task<Notification> GetNotificationByIdAsync(int id);
        Task<IEnumerable<Notification>> GetNotificationsByUserIdAsync(long userId);
        Task<IEnumerable<Notification>> GetUnreadNotificationsByUserIdAsync(long userId);
        Task<Notification> MarkAsReadAsync(int id);
        Task<bool> MarkAllAsReadAsync(long userId);
        Task<bool> DeleteNotificationAsync(int id);
        Task SendEmailNotificationAsync(string email, string subject, string message);
        Task SendSmsNotificationAsync(string phoneNumber, string message);
    }
}
