using BankingChatbot.DataLayer.Enum;

namespace BankingChatbot.DataLayer.DTOs.Card
{
    public class CardDto
    {
        public int Id { get; set; }
        public int AccountId { get; set; }
        public string CardNumber { get; set; } = string.Empty;
        public CardType CardType { get; set; }
        public decimal? CreditLimit { get; set; }
        public decimal? AvailableLimit { get; set; }
        public DateTime ExpiryDate { get; set; }
        public bool IsActive { get; set; }
        public bool IsBlocked { get; set; }
        public DateTime IssuedDate { get; set; }
    }
}