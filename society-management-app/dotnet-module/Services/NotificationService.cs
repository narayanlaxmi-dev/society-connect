using SocietyManagementDotNet.Data;
using SocietyManagementDotNet.Models;
using Microsoft.EntityFrameworkCore;

namespace SocietyManagementDotNet.Services
{
    public class NotificationService : INotificationService
    {
        private readonly SocietyDbContext _context;
        private readonly ILogger<NotificationService> _logger;
        private readonly IConfiguration _configuration;

        public NotificationService(SocietyDbContext context, ILogger<NotificationService> logger, IConfiguration configuration)
        {
            _context = context;
            _logger = logger;
            _configuration = configuration;
        }

        public async Task<Notification> CreateNotificationAsync(Notification notification)
        {
            try
            {
                _context.Notifications.Add(notification);
                await _context.SaveChangesAsync();
                
                _logger.LogInformation($"Notification created successfully. ID: {notification.Id}, Type: {notification.Type}");
                return notification;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error creating notification");
                throw;
            }
        }

        public async Task<Notification> GetNotificationByIdAsync(int id)
        {
            return await _context.Notifications.FindAsync(id) 
                ?? throw new KeyNotFoundException($"Notification with ID {id} not found");
        }

        public async Task<IEnumerable<Notification>> GetNotificationsByUserIdAsync(long userId)
        {
            return await _context.Notifications
                .Where(n => n.UserId == userId)
                .OrderByDescending(n => n.CreatedAt)
                .ToListAsync();
        }

        public async Task<IEnumerable<Notification>> GetUnreadNotificationsByUserIdAsync(long userId)
        {
            return await _context.Notifications
                .Where(n => n.UserId == userId && !n.IsRead)
                .OrderByDescending(n => n.CreatedAt)
                .ToListAsync();
        }

        public async Task<Notification> MarkAsReadAsync(int id)
        {
            var notification = await GetNotificationByIdAsync(id);
            notification.IsRead = true;
            notification.ReadAt = DateTime.UtcNow;
            
            await _context.SaveChangesAsync();
            return notification;
        }

        public async Task<bool> MarkAllAsReadAsync(long userId)
        {
            var unreadNotifications = await GetUnreadNotificationsByUserIdAsync(userId);
            
            foreach (var notification in unreadNotifications)
            {
                notification.IsRead = true;
                notification.ReadAt = DateTime.UtcNow;
            }
            
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteNotificationAsync(int id)
        {
            var notification = await GetNotificationByIdAsync(id);
            _context.Notifications.Remove(notification);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task SendEmailNotificationAsync(string email, string subject, string message)
        {
            try
            {
                // Simulate email sending
                await Task.Delay(500); // Simulate email service delay
                
                _logger.LogInformation($"Email sent to {email}: {subject}");
                
                // In a real implementation, you would use a service like SendGrid, MailKit, etc.
                // var emailService = new EmailService(_configuration);
                // await emailService.SendEmailAsync(email, subject, message);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error sending email to {email}");
                throw;
            }
        }

        public async Task SendSmsNotificationAsync(string phoneNumber, string message)
        {
            try
            {
                // Simulate SMS sending
                await Task.Delay(300); // Simulate SMS service delay
                
                _logger.LogInformation($"SMS sent to {phoneNumber}: {message}");
                
                // In a real implementation, you would use a service like Twilio, etc.
                // var smsService = new SmsService(_configuration);
                // await smsService.SendSmsAsync(phoneNumber, message);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error sending SMS to {phoneNumber}");
                throw;
            }
        }
    }
}
