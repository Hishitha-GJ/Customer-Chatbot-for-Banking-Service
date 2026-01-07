using BankingChatbot.DataLayer.Models;

namespace BankingChatbot.DataLayer.Repositories.Interfaces
{
    public interface ITransactionRepository
    {
        Task<List<Transaction>> GetByAccountIdAsync(int accountId, int count = 20);
        Task<Transaction?> GetByIdAsync(int id);
        Task<List<Transaction>> GetByDateRangeAsync(int accountId, DateTime fromDate, DateTime toDate);
        Task<decimal> GetTotalCreditAmountAsync(int accountId, DateTime fromDate, DateTime toDate);
        Task<decimal> GetTotalDebitAmountAsync(int accountId, DateTime fromDate, DateTime toDate);
        Task<Transaction?> GetLastTransactionAsync(int accountId);
        Task<List<Transaction>> GetAllAsync(int count);
    }
}
