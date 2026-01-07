using BankingChatbot.DataLayer.DTOs.Loan;

namespace BankingChatbot.Business.Services.Interfaces
{
    public interface ILoanService
    {
        Task<List<LoanDto>> GetLoansByUserIdAsync(int userId);
        Task<List<LoanDto>> GetActiveLoansByUserIdAsync(int userId);
        Task<LoanDto?> GetByIdAsync(int loanId);
        Task<decimal> GetTotalLoanAmountAsync(int userId);
        Task<List<AdminLoanDto>> GetAllLoansAsync();
    }
}
