using BankingChatbot.Business.Services.Interfaces;
using BankingChatbot.DataLayer.DTOs.Chat;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace BankingChatbot.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ChatController : ControllerBase
    {
        private readonly IChatService _chatService;
        private readonly IChatLogService _chatLogService;

        public ChatController(IChatService chatService, IChatLogService chatLogService)
        {
            _chatService = chatService;
            _chatLogService = chatLogService;
        }

        [HttpPost]
        [Authorize(Policy = "CustomerOnly")]
        public async Task<IActionResult> ProcessMessage([FromBody] ChatRequestDto request)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var response = await _chatService.ProcessMessageAsync(request, userId);
            return Ok(response);
        }

        [HttpGet("suggestions")]
        [Authorize(Policy = "CustomerOnly")]
        public async Task<IActionResult> GetSuggestions([FromQuery] string query = "")
        {
            var suggestions = await _chatService.GetSuggestionsAsync(query);
            return Ok(suggestions);
        }

        [HttpPost("log")]
        [Authorize(Policy = "CustomerOnly")]
        public async Task<IActionResult> AddChatLog([FromBody] ChatLogDto chatLogDto)
        {
            var result = await _chatLogService.AddChatLogAsync(chatLogDto);
            return Ok(result);
        }

        [HttpGet("history")]
        [Authorize(Policy = "CustomerOnly")]
        public async Task<IActionResult> GetChatHistory([FromQuery] int count = 10)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var history = await _chatLogService.GetChatHistoryAsync(userId, count);
            return Ok(history);
        }

        [HttpGet("admin/all-chats")]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> GetAllChats([FromQuery] int count = 50)
        {
            var allChats = await _chatLogService.GetAllChatLogsAsync(count);
            return Ok(allChats);
        }

        [HttpGet("admin/resolved-chats")]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> GetResolvedChats([FromQuery] int count = 50)
        {
            var chats = await _chatLogService.GetResolvedChatLogsAsync(count);
            return Ok(chats);
        }

        [HttpGet("admin/unresolved-chats")]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> GetUnresolvedChats([FromQuery] int count = 50)
        {
            var chats = await _chatLogService.GetUnresolvedChatLogsAsync(count);
            return Ok(chats);
        }

        [HttpPut("admin/mark-resolved/{id}")]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> MarkAsResolved(int id)
        {
            var result = await _chatLogService.MarkAsResolvedAsync(id);
            if (!result) return NotFound();
            return Ok(new { message = "Chat marked as resolved" });
        }

        [HttpDelete("admin/chat/{id}")]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> DeleteChat(int id)
        {
            var result = await _chatLogService.DeleteChatLogAsync(id);
            if (!result) return NotFound();
            return Ok(new { message = "Chat deleted successfully" });
        }

        [HttpPut("admin/chat/{id}/reply")]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> UpdateChatReply(int id, [FromBody] UpdateChatReplyDto request)
        {
            var result = await _chatLogService.UpdateChatReplyAsync(id, request.Reply);
            if (!result) return NotFound();
            return Ok(new { message = "Chat reply updated successfully" });
        }

        [HttpGet("admin/user/{userId}/history")]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> GetUserChatHistory(int userId, [FromQuery] int count = 20)
        {
            // Admin can view specific user's chat history
            var history = await _chatLogService.GetChatHistoryAsync(userId, count);
            return Ok(history);
        }
    }
}
