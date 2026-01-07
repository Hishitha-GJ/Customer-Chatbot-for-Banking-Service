using BankingChatbot.DataLayer.Data;
using BankingChatbot.DataLayer.Models;
using BankingChatbot.DataLayer.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace BankingChatbot.DataLayer.Repositories
{
    public class UserRepository : IUserRepository
    {
        private readonly AppDbContext _context;
        public UserRepository(AppDbContext context) => _context = context;

        public Task<User?> GetByEmailAsync(string email) =>
            _context.Users.FirstOrDefaultAsync(u => u.Email == email);

        public Task<User?> GetByIdAsync(int id) =>
            _context.Users.FirstOrDefaultAsync(u => u.Id == id);

        public Task<User?> GetByCustomerNoAsync(string customerNo) =>
            _context.Users.FirstOrDefaultAsync(u => u.CustomerNo == customerNo);

        public Task<User?> GetUserWithAccountsAsync(int userId) =>
            _context.Users
                .Include(u => u.Accounts)
                .FirstOrDefaultAsync(u => u.Id == userId);

        public Task<User?> GetUserWithLoansAsync(int userId) =>
            _context.Users
                .Include(u => u.Loans)
                .FirstOrDefaultAsync(u => u.Id == userId);

        public Task<List<User>> GetAllAsync() =>
            _context.Users.ToListAsync();

        public async Task<bool> UpdateAsync(User user)
        {
            _context.Users.Update(user);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}