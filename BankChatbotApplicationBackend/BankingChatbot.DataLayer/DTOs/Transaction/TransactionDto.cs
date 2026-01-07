using BankingChatbot.DataLayer.Enum;

namespace BankingChatbot.DataLayer.DTOs.Transaction
{
    public class TransactionDto
    {
        public int Id { get; set; }
        public int AccountId { get; set; }
        public DateTime TransactionDate { get; set; }
        public TransactionType TxnType { get; set; }
        public decimal Amount { get; set; }
        public string? Description { get; set; }
        public string ReferenceId { get; set; } = string.Empty;
    }
}
