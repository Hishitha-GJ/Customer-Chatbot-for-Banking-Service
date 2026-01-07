using BankingChatbot.DataLayer.Models;

namespace BankingChatbot.DataLayer.Repositories.Interfaces
{
    public interface ICardRepository
    {
        Task<List<Card>> GetByAccountIdAsync(int accountId);
        Task<Card?> GetByCardNumberAsync(string cardNumber);
        Task<List<Card>> GetByUserIdAsync(int userId);
        Task<List<Card>> GetAllAsync();
    }
}