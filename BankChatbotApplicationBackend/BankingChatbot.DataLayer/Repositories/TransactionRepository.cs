using BankingChatbot.DataLayer.Data;
using BankingChatbot.DataLayer.Models;
using BankingChatbot.DataLayer.Repositories.Interfaces;
using BankingChatbot.DataLayer.Enum;
using Microsoft.EntityFrameworkCore;

namespace BankingChatbot.DataLayer.Repositories
{
    public class TransactionRepository : ITransactionRepository
    {
        private readonly AppDbContext _context;

        public TransactionRepository(AppDbContext context)
        {
            _context = context;
        }

        public Task<List<Transaction>> GetByAccountIdAsync(int accountId, int count = 20) =>
            _context.Transactions
                .Where(t => t.AccountId == accountId)
                .OrderByDescending(t => t.TransactionDate)
                .Take(count)
                .ToListAsync();

        public Task<Transaction?> GetByIdAsync(int id) =>
            _context.Transactions.FirstOrDefaultAsync(t => t.Id == id);

        public Task<List<Transaction>> GetByDateRangeAsync(int accountId, DateTime fromDate, DateTime toDate) =>
            _context.Transactions
                .Where(t => t.AccountId == accountId && 
                           t.TransactionDate >= fromDate && 
                           t.TransactionDate <= toDate)
                .OrderByDescending(t => t.TransactionDate)
                .ToListAsync();

        public async Task<decimal> GetTotalCreditAmountAsync(int accountId, DateTime fromDate, DateTime toDate)
        {
            return await _context.Transactions
                .Where(t => t.AccountId == accountId && 
                           t.TxnType == TransactionType.Credit &&
                           t.TransactionDate >= fromDate && 
                           t.TransactionDate <= toDate)
                .SumAsync(t => t.Amount);
        }

        public async Task<decimal> GetTotalDebitAmountAsync(int accountId, DateTime fromDate, DateTime toDate)
        {
            return await _context.Transactions
                .Where(t => t.AccountId == accountId && 
                           t.TxnType == TransactionType.Debit &&
                           t.TransactionDate >= fromDate && 
                           t.TransactionDate <= toDate)
                .SumAsync(t => t.Amount);
        }

        public Task<Transaction?> GetLastTransactionAsync(int accountId) =>
            _context.Transactions
                .Where(t => t.AccountId == accountId)
                .OrderByDescending(t => t.TransactionDate)
                .FirstOrDefaultAsync();

        public Task<List<Transaction>> GetAllAsync(int count) =>
            _context.Transactions
                .Include(t => t.Account)
                .ThenInclude(a => a.User)
                .OrderByDescending(t => t.TransactionDate)
                .Take(count)
                .ToListAsync();
    }
}
