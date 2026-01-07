using BankingChatbot.DataLayer.DTOs.Chat;

namespace BankingChatbot.Business.Services.Interfaces
{
    public interface IChatLogService
    {
        Task<ChatLogDto> AddChatLogAsync(ChatLogDto chatLogDto);
        Task<List<ChatLogDto>> GetChatHistoryAsync(int userId, int count = 10);
        Task<List<AdminChatLogDto>> GetAllChatLogsAsync(int count = 50);
        Task<List<AdminChatLogDto>> GetResolvedChatLogsAsync(int count = 50);
        Task<List<AdminChatLogDto>> GetUnresolvedChatLogsAsync(int count = 50);
        Task<bool> MarkAsResolvedAsync(int id);
        Task<bool> DeleteChatLogAsync(int id);
        Task<bool> UpdateChatReplyAsync(int id, string reply);
    }
}