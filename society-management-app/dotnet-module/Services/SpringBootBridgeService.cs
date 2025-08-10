using System.Text;
using System.Text.Json;

namespace SocietyManagementDotNet.Services
{
    public class SpringBootBridgeService : ISpringBootBridgeService
    {
        private readonly HttpClient _httpClient;
        private readonly ILogger<SpringBootBridgeService> _logger;
        private readonly IConfiguration _configuration;

        public SpringBootBridgeService(HttpClient httpClient, ILogger<SpringBootBridgeService> logger, IConfiguration configuration)
        {
            _httpClient = httpClient;
            _logger = logger;
            _configuration = configuration;
            
            // Configure base address for Spring Boot API
            _httpClient.BaseAddress = new Uri("http://localhost:8081/api/");
            _httpClient.Timeout = TimeSpan.FromSeconds(30);
        }

        public async Task<bool> SyncMaintenanceBillAsync(long billId)
        {
            try
            {
                var response = await _httpClient.GetAsync($"maintenance-bills/{billId}");
                if (response.IsSuccessStatusCode)
                {
                    var content = await response.Content.ReadAsStringAsync();
                    _logger.LogInformation($"Successfully synced bill {billId} from Spring Boot");
                    return true;
                }
                
                _logger.LogWarning($"Failed to sync bill {billId}. Status: {response.StatusCode}");
                return false;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error syncing bill {billId} from Spring Boot");
                return false;
            }
        }

        public async Task<bool> UpdateBillStatusAsync(long billId, string status)
        {
            try
            {
                var updateData = new
                {
                    status = status
                };
                
                var json = JsonSerializer.Serialize(updateData);
                var content = new StringContent(json, Encoding.UTF8, "application/json");
                
                var response = await _httpClient.PutAsync($"maintenance-bills/{billId}", content);
                if (response.IsSuccessStatusCode)
                {
                    _logger.LogInformation($"Successfully updated bill {billId} status to {status}");
                    return true;
                }
                
                _logger.LogWarning($"Failed to update bill {billId} status. Status: {response.StatusCode}");
                return false;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error updating bill {billId} status in Spring Boot");
                return false;
            }
        }

        public async Task<IEnumerable<object>> GetBillsFromSpringBootAsync()
        {
            try
            {
                var response = await _httpClient.GetAsync("maintenance-bills");
                if (response.IsSuccessStatusCode)
                {
                    var content = await response.Content.ReadAsStringAsync();
                    var bills = JsonSerializer.Deserialize<IEnumerable<object>>(content);
                    _logger.LogInformation($"Successfully retrieved {bills?.Count() ?? 0} bills from Spring Boot");
                    return bills ?? Enumerable.Empty<object>();
                }
                
                _logger.LogWarning($"Failed to get bills from Spring Boot. Status: {response.StatusCode}");
                return Enumerable.Empty<object>();
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting bills from Spring Boot");
                return Enumerable.Empty<object>();
            }
        }

        public async Task<bool> SendNotificationToSpringBootAsync(long userId, string message)
        {
            try
            {
                var notificationData = new
                {
                    userId = userId,
                    message = message,
                    timestamp = DateTime.UtcNow
                };
                
                var json = JsonSerializer.Serialize(notificationData);
                var content = new StringContent(json, Encoding.UTF8, "application/json");
                
                // Assuming Spring Boot has a notification endpoint
                var response = await _httpClient.PostAsync("notifications", content);
                if (response.IsSuccessStatusCode)
                {
                    _logger.LogInformation($"Successfully sent notification to user {userId}");
                    return true;
                }
                
                _logger.LogWarning($"Failed to send notification to user {userId}. Status: {response.StatusCode}");
                return false;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error sending notification to user {userId} via Spring Boot");
                return false;
            }
        }

        public async Task<object> GetUserFromSpringBootAsync(long userId)
        {
            try
            {
                var response = await _httpClient.GetAsync($"users/{userId}");
                if (response.IsSuccessStatusCode)
                {
                    var content = await response.Content.ReadAsStringAsync();
                    var user = JsonSerializer.Deserialize<object>(content);
                    _logger.LogInformation($"Successfully retrieved user {userId} from Spring Boot");
                    return user ?? new { };
                }
                
                _logger.LogWarning($"Failed to get user {userId} from Spring Boot. Status: {response.StatusCode}");
                return new { };
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Error getting user {userId} from Spring Boot");
                return new { };
            }
        }
    }
}
