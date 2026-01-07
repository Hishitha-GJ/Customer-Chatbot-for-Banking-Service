using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BankingChatbot.DataLayer.Models
{
    [Table("ChatLogs")]
    public class ChatLog
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int UserId { get; set; }

        [Required, MaxLength(500)]
        public string Message { get; set; } = string.Empty;

        [Required, MaxLength(1000)]
        public string Reply { get; set; } = string.Empty;

        [MaxLength(50)]
        public string Intent { get; set; } = string.Empty;

        [MaxLength(100)]
        public string? SessionId { get; set; }

        public bool IsResolved { get; set; } = false;

        public DateTime Timestamp { get; set; } = DateTime.UtcNow;

        [ForeignKey(nameof(UserId))]
        public virtual User User { get; set; } = null!;
    }
}
