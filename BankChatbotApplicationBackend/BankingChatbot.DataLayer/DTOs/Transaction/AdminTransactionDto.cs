using BankingChatbot.DataLayer.Enum;

namespace BankingChatbot.DataLayer.DTOs.Transaction
{
    public class AdminTransactionDto
    {
        public int Id { get; set; }
        public decimal Amount { get; set; }
        public TransactionType TxnType { get; set; }
        public string? Description { get; set; }
        public DateTime TransactionDate { get; set; }
        public string ReferenceId { get; set; } = string.Empty;
        public string AccountNumber { get; set; } = string.Empty;
        public string UserName { get; set; } = string.Empty;
    }
}