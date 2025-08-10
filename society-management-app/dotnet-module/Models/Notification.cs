using System.ComponentModel.DataAnnotations;

namespace SocietyManagementDotNet.Models
{
    public class Notification
    {
        public int Id { get; set; }
        
        [Required]
        public long UserId { get; set; }
        
        [Required]
        [StringLength(200)]
        public string Title { get; set; } = string.Empty;
        
        [Required]
        [StringLength(1000)]
        public string Message { get; set; } = string.Empty;
        
        [Required]
        [StringLength(50)]
        public string Type { get; set; } = "INFO";
        
        public bool IsRead { get; set; } = false;
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        
        public DateTime? ReadAt { get; set; }
        
        [StringLength(100)]
        public string? ActionUrl { get; set; }
    }
}
