using BankingChatbot.DataLayer.DTOs.User;
using Microsoft.AspNetCore.Http;

namespace BankingChatbot.Business.Services.Interfaces
{
    public interface IUserService
    {
        Task<UserDto?> GetByEmailAsync(string email);
        Task<UserDto?> GetByIdAsync(int id);
        Task<UserDto?> GetByCustomerNoAsync(string customerNo);
        Task<UserDto?> GetUserWithAccountsAsync(int userId);
        Task<UserDto?> GetUserWithLoansAsync(int userId);
        Task<List<UserDto>> GetAllUsersAsync();
        Task<List<UserDto>> GetActiveUsersAsync();
        Task<List<UserDto>> GetInactiveUsersAsync();
        Task<bool> ActivateUserAsync(int userId);
        Task<bool> DeactivateUserAsync(int userId);
        Task<bool> UpdateProfileAsync(int userId, UpdateProfileDto profileData);
        Task<bool> UpdateProfileImageAsync(int userId, string? imagePath);
        Task<string> UploadProfileImageAsync(int userId, IFormFile file);
        Task<bool> DeleteProfileImageAsync(int userId);
    }
}