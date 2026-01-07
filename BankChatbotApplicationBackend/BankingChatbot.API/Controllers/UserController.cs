using BankingChatbot.Business.Services.Interfaces;
using BankingChatbot.DataLayer.DTOs.User;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace BankingChatbot.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Policy = "AdminOrCustomer")]
    public class UserController : ControllerBase
    {
        private readonly IUserService _userService;

        public UserController(IUserService userService)
        {
            _userService = userService;
        }

        [HttpGet("profile")]
        public async Task<IActionResult> GetProfile()
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var user = await _userService.GetByIdAsync(userId);
            if (user == null)
                return NotFound();
            return Ok(user);
        }

        [HttpGet("with-accounts")]
        public async Task<IActionResult> GetUserWithAccounts()
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var user = await _userService.GetUserWithAccountsAsync(userId);
            if (user == null)
                return NotFound();
            return Ok(user);
        }

        [HttpGet("with-loans")]
        public async Task<IActionResult> GetUserWithLoans()
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var user = await _userService.GetUserWithLoansAsync(userId);
            if (user == null)
                return NotFound();
            return Ok(user);
        }

        [HttpGet("all")]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = await _userService.GetAllUsersAsync();
            return Ok(users);
        }

        [HttpGet("active")]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> GetActiveUsers()
        {
            var users = await _userService.GetActiveUsersAsync();
            return Ok(users);
        }

        [HttpGet("inactive")]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> GetInactiveUsers()
        {
            var users = await _userService.GetInactiveUsersAsync();
            return Ok(users);
        }

        [HttpPut("{id}/activate")]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> ActivateUser(int id)
        {
            var result = await _userService.ActivateUserAsync(id);
            if (!result) return NotFound();
            return Ok(new { message = "User activated successfully" });
        }

        [HttpPut("{id}/deactivate")]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> DeactivateUser(int id)
        {
            var result = await _userService.DeactivateUserAsync(id);
            if (!result) return NotFound();
            return Ok(new { message = "User deactivated successfully" });
        }

        [HttpPut("profile")]
        public async Task<IActionResult> UpdateProfile([FromBody] UpdateProfileDto request)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var result = await _userService.UpdateProfileAsync(userId, request);
            if (!result) return NotFound();
            return Ok(new { message = "Profile updated successfully" });
        }

        [HttpPost("profile/upload-image")]
        public async Task<IActionResult> UploadProfileImage(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest("No file uploaded");

            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var relativePath = await _userService.UploadProfileImageAsync(userId, file);
            return Ok(new { message = "Profile image uploaded successfully", imagePath = relativePath });
        }

        [HttpDelete("profile/image")]
        public async Task<IActionResult> DeleteProfileImage()
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            await _userService.DeleteProfileImageAsync(userId);
            return Ok(new { message = "Profile image deleted successfully" });
        }
    }
}