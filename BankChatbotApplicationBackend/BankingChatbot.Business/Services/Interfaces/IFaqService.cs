using BankingChatbot.DataLayer.DTOs.FAQ;

namespace BankingChatbot.Business.Services.Interfaces
{
    public interface IFaqService
    {
        Task<List<FaqDto>> GetAllFaqsAsync();
        Task<List<FaqDto>> SearchFaqsAsync(string keyword);
        Task<FaqDto> CreateFaqAsync(FaqDto faqDto);
        Task<bool> UpdateFaqAsync(int id, FaqDto faqDto);
        Task<bool> DeleteFaqAsync(int id);
    }
}
