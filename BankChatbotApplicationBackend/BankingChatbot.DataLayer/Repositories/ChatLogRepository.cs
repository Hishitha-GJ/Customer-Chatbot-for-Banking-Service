using BankingChatbot.DataLayer.Repositories.Interfaces;
using BankingChatbot.DataLayer.Data;
using BankingChatbot.DataLayer.Models;
using Microsoft.EntityFrameworkCore;

namespace BankingChatbot.DataLayer.Repositories
{
    public class ChatLogRepository : IChatLogRepository
    {
        private readonly AppDbContext _context;

        public ChatLogRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<ChatLog> AddAsync(ChatLog chatLog)
        {
            await _context.ChatLogs.AddAsync(chatLog);
            await _context.SaveChangesAsync();
            return chatLog;
        }

        public Task<ChatLog?> GetByIdAsync(int id) =>
            _context.ChatLogs.FirstOrDefaultAsync(c => c.Id == id);

        public Task<List<ChatLog>> GetByUserIdAsync(int userId, int count = 10) =>
            _context.ChatLogs
                .Where(c => c.UserId == userId)
                .OrderByDescending(c => c.Timestamp)
                .Take(count)
                .ToListAsync();

        public Task<List<ChatLog>> GetAllAsync(int count = 50) =>
            _context.ChatLogs
                .Include(c => c.User)
                .OrderByDescending(c => c.Timestamp)
                .Take(count)
                .ToListAsync();

        public Task<List<ChatLog>> GetResolvedAsync(int count = 50) =>
            _context.ChatLogs
                .Include(c => c.User)
                .Where(c => c.IsResolved)
                .OrderByDescending(c => c.Timestamp)
                .Take(count)
                .ToListAsync();

        public Task<List<ChatLog>> GetUnresolvedAsync(int count = 50) =>
            _context.ChatLogs
                .Include(c => c.User)
                .Where(c => !c.IsResolved)
                .OrderByDescending(c => c.Timestamp)
                .Take(count)
                .ToListAsync();

        public async Task<bool> UpdateAsync(ChatLog chatLog)
        {
            _context.ChatLogs.Update(chatLog);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var chatLog = await _context.ChatLogs.FindAsync(id);
            if (chatLog == null) return false;
            _context.ChatLogs.Remove(chatLog);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}