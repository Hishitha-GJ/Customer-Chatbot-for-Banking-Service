using BankingChatbot.DataLayer.Data;
using BankingChatbot.DataLayer.Models;
using BankingChatbot.DataLayer.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace BankingChatbot.DataLayer.Repositories
{
    public class FaqRepository : IFaqRepository
    {
        private readonly AppDbContext _context;

        public FaqRepository(AppDbContext context)
        {
            _context = context;
        }

        public Task<List<Faq>> GetAllAsync() =>
            _context.Faqs
                .OrderBy(f => f.Id)
                .ToListAsync();

        public Task<List<Faq>> SearchByKeywordAsync(string keyword) =>
            _context.Faqs
                .Where(f => f.Question.Contains(keyword) || f.Answer.Contains(keyword))
                .OrderBy(f => f.Id)
                .ToListAsync();

        public async Task<Faq> CreateAsync(Faq faq)
        {
            _context.Faqs.Add(faq);
            await _context.SaveChangesAsync();
            return faq;
        }

        public async Task<bool> UpdateAsync(Faq faq)
        {
            var existingFaq = await _context.Faqs.FindAsync(faq.Id);
            if (existingFaq == null) return false;

            existingFaq.Question = faq.Question;
            existingFaq.Answer = faq.Answer;
            existingFaq.Category = faq.Category;

            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var faq = await _context.Faqs.FindAsync(id);
            if (faq == null) return false;

            _context.Faqs.Remove(faq);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
