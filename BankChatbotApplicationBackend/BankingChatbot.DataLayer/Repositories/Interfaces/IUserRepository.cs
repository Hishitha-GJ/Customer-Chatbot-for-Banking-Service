using BankingChatbot.DataLayer.Models;

namespace BankingChatbot.DataLayer.Repositories.Interfaces
{
    public interface IUserRepository
    {
        Task<User?> GetByEmailAsync(string email);
        Task<User?> GetByIdAsync(int id);
        Task<User?> GetByCustomerNoAsync(string customerNo);
        Task<User?> GetUserWithAccountsAsync(int userId);
        Task<User?> GetUserWithLoansAsync(int userId);
        Task<List<User>> GetAllAsync();
        Task<bool> UpdateAsync(User user);
    }
}