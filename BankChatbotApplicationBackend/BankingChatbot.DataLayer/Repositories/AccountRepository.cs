using BankingChatbot.DataLayer.Data;
using BankingChatbot.DataLayer.Models;
using BankingChatbot.DataLayer.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace BankingChatbot.DataLayer.Repositories
{
    public class AccountRepository : IAccountRepository
    {
        private readonly AppDbContext _context;
        public AccountRepository(AppDbContext context) => _context = context;

        public Task<Account?> GetByIdAsync(int accountId) =>
            _context.Accounts.FirstOrDefaultAsync(a => a.Id == accountId);

        public Task<Account?> GetByUserIdAsync(int userId) =>
            _context.Accounts.FirstOrDefaultAsync(a => a.UserId == userId);

        public Task<List<Account>> GetAllByUserIdAsync(int userId) =>
            _context.Accounts.Where(a => a.UserId == userId).ToListAsync();

        public Task<Account?> GetByAccountNumberAsync(string accountNumber) =>
            _context.Accounts.FirstOrDefaultAsync(a => a.AccountNumber == accountNumber);

        public Task<List<Account>> GetAllAsync() =>
            _context.Accounts.Include(a => a.User).ToListAsync();
    }
}