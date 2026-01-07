using BankingChatbot.DataLayer.DTOs.Account;
using BankingChatbot.DataLayer.DTOs.Transaction;

namespace BankingChatbot.Business.Services.Interfaces
{
    public interface IAccountService
    {
        Task<AccountDto?> GetByUserIdAsync(int userId);
        Task<List<AccountDto>> GetAccountsByUserIdAsync(int userId);
        Task<AccountDto?> GetAccountByNumberAsync(string accountNumber);
        Task<decimal> GetAccountBalanceAsync(int accountId);
        Task<List<TransactionDto>> GetRecentTransactionsAsync(int accountId, int count = 5);
        Task<List<AdminAccountDto>> GetAllAccountsAsync();
    }
}
