using System.ComponentModel.DataAnnotations;

namespace BankingChatbot.DataLayer.DTOs.Chat
{
    public class ChatRequestDto
    {
        [Required]
        public string Message { get; set; } = string.Empty;
        
        public string? SessionId { get; set; }
    }
}
