using BankingChatbot.Business.Services.Interfaces;
using BankingChatbot.DataLayer.DTOs.FAQ;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace BankingChatbot.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FaqController : ControllerBase
    {
        private readonly IFaqService _faqService;

        public FaqController(IFaqService faqService)
        {
            _faqService = faqService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllFaqs()
        {
            var faqs = await _faqService.GetAllFaqsAsync();
            return Ok(faqs);
        }

        [HttpGet("search")]
        public async Task<IActionResult> SearchFaqs([FromQuery] string keyword)
        {
            if (string.IsNullOrWhiteSpace(keyword))
                return BadRequest("Keyword is required");

            var faqs = await _faqService.SearchFaqsAsync(keyword);
            return Ok(faqs);
        }

        [HttpPost]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> CreateFaq([FromBody] FaqDto faqDto)
        {
            var result = await _faqService.CreateFaqAsync(faqDto);
            return Ok(result);
        }

        [HttpPut("{id}")]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> UpdateFaq(int id, [FromBody] FaqDto faqDto)
        {
            var result = await _faqService.UpdateFaqAsync(id, faqDto);
            if (!result) return NotFound();
            return Ok(new { message = "FAQ updated successfully" });
        }

        [HttpDelete("{id}")]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> DeleteFaq(int id)
        {
            var result = await _faqService.DeleteFaqAsync(id);
            if (!result) return NotFound();
            return Ok(new { message = "FAQ deleted successfully" });
        }
    }
}
