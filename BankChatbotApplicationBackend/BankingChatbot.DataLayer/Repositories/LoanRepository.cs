using BankingChatbot.DataLayer.Data;
using BankingChatbot.DataLayer.Models;
using BankingChatbot.DataLayer.Repositories.Interfaces;
using BankingChatbot.DataLayer.Enum;
using Microsoft.EntityFrameworkCore;

namespace BankingChatbot.DataLayer.Repositories
{
    public class LoanRepository : ILoanRepository
    {
        private readonly AppDbContext _context;

        public LoanRepository(AppDbContext context)
        {
            _context = context;
        }

        public Task<List<Loan>> GetByUserIdAsync(int userId) =>
            _context.Loans
                .Where(l => l.UserId == userId)
                .ToListAsync();

        public Task<List<Loan>> GetActiveLoansByUserIdAsync(int userId) =>
            _context.Loans
                .Where(l => l.UserId == userId && (l.Status == LoanStatus.Active || l.Status == LoanStatus.Approved))
                .ToListAsync();

        public Task<Loan?> GetByIdAsync(int loanId) =>
            _context.Loans.FirstOrDefaultAsync(l => l.Id == loanId);

        public async Task<decimal> GetTotalLoanAmountAsync(int userId)
        {
            return await _context.Loans
                .Where(l => l.UserId == userId && l.Status == LoanStatus.Active)
                .SumAsync(l => l.Amount);
        }

        public Task<List<Loan>> GetAllAsync() =>
            _context.Loans
                .Include(l => l.User)
                .ToListAsync();
    }
}
