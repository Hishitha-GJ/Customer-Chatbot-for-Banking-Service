using BankingChatbot.DataLayer.Enum;

namespace BankingChatbot.DataLayer.DTOs.Card
{
    public class AdminCardDto
    {
        public int Id { get; set; }
        public string CardNumber { get; set; } = string.Empty;
        public CardType CardType { get; set; }
        public bool IsActive { get; set; }
        public bool IsBlocked { get; set; }
        public DateTime ExpiryDate { get; set; }
        public string AccountNumber { get; set; } = string.Empty;
        public string UserName { get; set; } = string.Empty;
    }
}