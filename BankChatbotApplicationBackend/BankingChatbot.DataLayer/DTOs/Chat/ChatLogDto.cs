using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BankingChatbot.DataLayer.DTOs.Chat
{
    public class ChatLogDto
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public string Message { get; set; } = string.Empty;
        public string Reply { get; set; } = string.Empty;
        public string Intent { get; set; } = string.Empty;
        public DateTime Timestamp { get; set; }
    }
}
