using BankingChatbot.DataLayer.DTOs.Transaction;

namespace BankingChatbot.Business.Services.Interfaces
{
    public interface ITransactionService
    {
        Task<List<TransactionDto>> GetTransactionsByAccountIdAsync(int accountId, int count = 20);
        Task<List<TransactionDto>> GetRecentTransactionsByUserIdAsync(int userId, int? accountId, int count);
        Task<TransactionDto?> GetTransactionByIdAsync(int id);
        Task<List<TransactionDto>> GetTransactionsByDateRangeAsync(int accountId, DateTime fromDate, DateTime toDate);
        Task<decimal> GetTotalCreditAmountAsync(int accountId, DateTime fromDate, DateTime toDate);
        Task<decimal> GetTotalDebitAmountAsync(int accountId, DateTime fromDate, DateTime toDate);
        Task<TransactionDto?> GetLastTransactionAsync(int accountId);
        Task<List<AdminTransactionDto>> GetAllTransactionsAsync(int count);
    }
}