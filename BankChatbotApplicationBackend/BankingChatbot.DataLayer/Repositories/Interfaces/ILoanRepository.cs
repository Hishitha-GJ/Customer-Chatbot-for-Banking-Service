using BankingChatbot.DataLayer.Models;

namespace BankingChatbot.DataLayer.Repositories.Interfaces
{
    public interface ILoanRepository
    {
        Task<List<Loan>> GetByUserIdAsync(int userId);
        Task<List<Loan>> GetActiveLoansByUserIdAsync(int userId);
        Task<Loan?> GetByIdAsync(int loanId);
        Task<decimal> GetTotalLoanAmountAsync(int userId);
        Task<List<Loan>> GetAllAsync();
    }
}
