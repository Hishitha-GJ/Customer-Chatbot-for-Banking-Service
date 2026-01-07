namespace BankingChatbot.DataLayer.DTOs.Chat
{
    public class AdminChatLogDto
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string UserName { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;
        public string Reply { get; set; } = string.Empty;
        public string Intent { get; set; } = string.Empty;
        public bool IsResolved { get; set; }
        public DateTime Timestamp { get; set; }
    }
}
