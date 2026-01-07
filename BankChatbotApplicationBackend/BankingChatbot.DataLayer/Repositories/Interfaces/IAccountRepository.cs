using BankingChatbot.DataLayer.Models;

namespace BankingChatbot.DataLayer.Repositories.Interfaces
{
    public interface IAccountRepository
    {
        Task<Account?> GetByIdAsync(int accountId);
        Task<Account?> GetByUserIdAsync(int userId);
        Task<List<Account>> GetAllByUserIdAsync(int userId);
        Task<Account?> GetByAccountNumberAsync(string accountNumber);
        Task<List<Account>> GetAllAsync();
    }
}
