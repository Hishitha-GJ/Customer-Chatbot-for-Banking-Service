namespace BankingChatbot.DataLayer.DTOs.Chat
{
    public class ChatResponseDto
    {
        public string Reply { get; set; } = string.Empty;
        public string Intent { get; set; } = string.Empty;
        public string? SessionId { get; set; }
        public bool IsResolved { get; set; } = true;
        public DateTime Timestamp { get; set; } = DateTime.UtcNow;
    }
}
