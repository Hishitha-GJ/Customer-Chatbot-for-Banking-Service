using BankingChatbot.DataLayer.DTOs.Chat;

namespace BankingChatbot.Business.Services.Interfaces
{
    public interface IChatService
    {
        Task<ChatResponseDto> ProcessMessageAsync(ChatRequestDto request, int userId);
        Task<List<string>> GetSuggestionsAsync(string query);
    }
}
