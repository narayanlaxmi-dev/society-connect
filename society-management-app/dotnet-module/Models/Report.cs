using System.ComponentModel.DataAnnotations;

namespace SocietyManagementDotNet.Models
{
    public class Report
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(200)]
        public string Title { get; set; } = string.Empty;
        
        [Required]
        [StringLength(50)]
        public string Type { get; set; } = string.Empty;
        
        public string Content { get; set; } = string.Empty;
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        
        public DateTime? GeneratedAt { get; set; }
        
        [StringLength(100)]
        public string? GeneratedBy { get; set; }
        
        public string? Parameters { get; set; }
    }
}
