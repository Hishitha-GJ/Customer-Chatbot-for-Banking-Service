using BankingChatbot.DataLayer.DTOs.Card;

namespace BankingChatbot.Business.Services.Interfaces
{
    public interface ICardService
    {
        Task<List<CardDto>> GetByAccountIdAsync(int accountId);
        Task<List<CardDto>> GetCardsByUserIdAsync(int userId);
        Task<List<CardDto>> GetActiveCardsByUserIdAsync(int userId);
        Task<CardDto?> GetCardByNumberAsync(string cardNumber);
        Task<bool> IsCardExpiredAsync(string cardNumber);
        Task<List<AdminCardDto>> GetAllCardsAsync();
    }
}