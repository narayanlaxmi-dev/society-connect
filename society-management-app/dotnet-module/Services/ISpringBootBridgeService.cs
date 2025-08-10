using SocietyManagementDotNet.Models;

namespace SocietyManagementDotNet.Services
{
    public interface ISpringBootBridgeService
    {
        Task<bool> SyncMaintenanceBillAsync(long billId);
        Task<bool> UpdateBillStatusAsync(long billId, string status);
        Task<IEnumerable<object>> GetBillsFromSpringBootAsync();
        Task<bool> SendNotificationToSpringBootAsync(long userId, string message);
        Task<object> GetUserFromSpringBootAsync(long userId);
    }
}
