using BankingChatbot.DataLayer.Enum;

namespace BankingChatbot.DataLayer.DTOs.Loan
{
    public class LoanDto
    {
        public int Id { get; set; }
        public string LoanType { get; set; } = string.Empty;
        public decimal Amount { get; set; }
        public decimal InterestRate { get; set; }
        public DateTime AppliedDate { get; set; }
        public LoanStatus Status { get; set; }
    }
}
