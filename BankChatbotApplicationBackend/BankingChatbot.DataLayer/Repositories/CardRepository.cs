using BankingChatbot.DataLayer.Repositories.Interfaces;
using BankingChatbot.DataLayer.Data;
using BankingChatbot.DataLayer.Models;
using Microsoft.EntityFrameworkCore;

namespace BankingChatbot.DataLayer.Repositories
{
    public class CardRepository : ICardRepository
    {
        private readonly AppDbContext _context;

        public CardRepository(AppDbContext context)
        {
            _context = context;
        }

        public Task<List<Card>> GetByAccountIdAsync(int accountId) =>
            _context.Cards.Where(c => c.AccountId == accountId).ToListAsync();

        public Task<Card?> GetByCardNumberAsync(string cardNumber) =>
            _context.Cards.FirstOrDefaultAsync(c => c.CardNumber == cardNumber);

        public Task<List<Card>> GetByUserIdAsync(int userId) =>
            _context.Cards
                .Include(c => c.Account)
                .Where(c => c.Account.UserId == userId)
                .ToListAsync();

        public Task<List<Card>> GetAllAsync() =>
            _context.Cards
                .Include(c => c.Account)
                .ThenInclude(a => a.User)
                .ToListAsync();
    }
}