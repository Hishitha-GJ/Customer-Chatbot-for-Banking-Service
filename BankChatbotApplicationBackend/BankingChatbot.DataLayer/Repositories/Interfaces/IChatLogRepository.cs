using BankingChatbot.DataLayer.Models;

namespace BankingChatbot.DataLayer.Repositories.Interfaces
{
    public interface IChatLogRepository
    {
        Task<ChatLog> AddAsync(ChatLog chatLog);
        Task<ChatLog?> GetByIdAsync(int id);
        Task<List<ChatLog>> GetByUserIdAsync(int userId, int count = 10);
        Task<List<ChatLog>> GetAllAsync(int count = 50);
        Task<List<ChatLog>> GetResolvedAsync(int count = 50);
        Task<List<ChatLog>> GetUnresolvedAsync(int count = 50);
        Task<bool> UpdateAsync(ChatLog chatLog);
        Task<bool> DeleteAsync(int id);
    }
}