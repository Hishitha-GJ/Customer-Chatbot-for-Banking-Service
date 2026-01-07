using BankingChatbot.Business.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace BankingChatbot.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TransactionController : ControllerBase
    {
        private readonly ITransactionService _transactionService;

        public TransactionController(ITransactionService transactionService)
        {
            _transactionService = transactionService;
        }

        [HttpGet("recent")]
        [Authorize(Policy = "CustomerOnly")]
        public async Task<IActionResult> GetRecent([FromQuery] int? accountId = null, [FromQuery] int count = 5)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var transactions = await _transactionService.GetRecentTransactionsByUserIdAsync(userId, accountId, count);
            
            if (transactions == null)
                return NotFound("No account found or account not accessible.");
                
            return Ok(transactions);
        }

        [HttpGet("admin/all")]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> GetAllTransactions([FromQuery] int count = 100)
        {
            var transactions = await _transactionService.GetAllTransactionsAsync(count);
            return Ok(transactions);
        }
    }
}
