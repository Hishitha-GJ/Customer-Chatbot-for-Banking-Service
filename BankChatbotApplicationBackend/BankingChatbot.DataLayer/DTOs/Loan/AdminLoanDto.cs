using BankingChatbot.DataLayer.Enum;

namespace BankingChatbot.DataLayer.DTOs.Loan
{
    public class AdminLoanDto
    {
        public int Id { get; set; }
        public string LoanType { get; set; } = string.Empty;
        public decimal Amount { get; set; }
        public decimal InterestRate { get; set; }
        public LoanStatus Status { get; set; }
        public DateTime AppliedDate { get; set; }
        public string UserName { get; set; } = string.Empty;
        public string UserEmail { get; set; } = string.Empty;
    }
}