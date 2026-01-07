using AutoMapper;
using BankingChatbot.Business.Services.Interfaces;
using BankingChatbot.DataLayer.DTOs.Chat;
using BankingChatbot.DataLayer.Models;
using BankingChatbot.DataLayer.Repositories.Interfaces;

namespace BankingChatbot.Business.Services
{
    public class ChatLogService : IChatLogService
    {
        private readonly IChatLogRepository _chatLogRepository;
        private readonly IMapper _mapper;

        public ChatLogService(IChatLogRepository chatLogRepository, IMapper mapper)
        {
            _chatLogRepository = chatLogRepository;
            _mapper = mapper;
        }

        public async Task<ChatLogDto> AddChatLogAsync(ChatLogDto chatLogDto)
        {
            var chatLog = _mapper.Map<ChatLog>(chatLogDto);
            var addedChatLog = await _chatLogRepository.AddAsync(chatLog);
            return _mapper.Map<ChatLogDto>(addedChatLog);
        }

        public async Task<List<ChatLogDto>> GetChatHistoryAsync(int userId, int count = 10)
        {
            var chatLogs = await _chatLogRepository.GetByUserIdAsync(userId, count);
            return _mapper.Map<List<ChatLogDto>>(chatLogs);
        }

        public async Task<List<AdminChatLogDto>> GetAllChatLogsAsync(int count = 50)
        {
            var chatLogs = await _chatLogRepository.GetAllAsync(count);
            return _mapper.Map<List<AdminChatLogDto>>(chatLogs);
        }

        public async Task<List<AdminChatLogDto>> GetResolvedChatLogsAsync(int count = 50)
        {
            var chatLogs = await _chatLogRepository.GetResolvedAsync(count);
            return _mapper.Map<List<AdminChatLogDto>>(chatLogs);
        }

        public async Task<List<AdminChatLogDto>> GetUnresolvedChatLogsAsync(int count = 50)
        {
            var chatLogs = await _chatLogRepository.GetUnresolvedAsync(count);
            return _mapper.Map<List<AdminChatLogDto>>(chatLogs);
        }

        public async Task<bool> MarkAsResolvedAsync(int id)
        {
            var chatLog = await _chatLogRepository.GetByIdAsync(id);
            if (chatLog == null) return false;
            
            chatLog.IsResolved = true;
            return await _chatLogRepository.UpdateAsync(chatLog);
        }

        public async Task<bool> DeleteChatLogAsync(int id)
        {
            return await _chatLogRepository.DeleteAsync(id);
        }

        public async Task<bool> UpdateChatReplyAsync(int id, string reply)
        {
            var chatLog = await _chatLogRepository.GetByIdAsync(id);
            if (chatLog == null) return false;
            
            chatLog.Reply = reply;
            return await _chatLogRepository.UpdateAsync(chatLog);
        }
    }
}