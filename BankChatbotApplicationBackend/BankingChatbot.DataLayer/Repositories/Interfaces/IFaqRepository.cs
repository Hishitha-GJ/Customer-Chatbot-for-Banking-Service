using BankingChatbot.DataLayer.Models;

namespace BankingChatbot.DataLayer.Repositories.Interfaces
{
    public interface IFaqRepository
    {
        Task<List<Faq>> GetAllAsync();
        Task<List<Faq>> SearchByKeywordAsync(string keyword);
        Task<Faq> CreateAsync(Faq faq);
        Task<bool> UpdateAsync(Faq faq);
        Task<bool> DeleteAsync(int id);
    }
}
