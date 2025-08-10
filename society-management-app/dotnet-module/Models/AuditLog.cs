using System.ComponentModel.DataAnnotations;

namespace SocietyManagementDotNet.Models
{
    public class AuditLog
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(100)]
        public string Action { get; set; } = string.Empty;
        
        [Required]
        [StringLength(100)]
        public string EntityType { get; set; } = string.Empty;
        
        public long? EntityId { get; set; }
        
        public long? UserId { get; set; }
        
        public string? OldValues { get; set; }
        
        public string? NewValues { get; set; }
        
        [StringLength(500)]
        public string? Description { get; set; }
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        
        [StringLength(45)]
        public string? IpAddress { get; set; }
        
        [StringLength(200)]
        public string? UserAgent { get; set; }
    }
}
