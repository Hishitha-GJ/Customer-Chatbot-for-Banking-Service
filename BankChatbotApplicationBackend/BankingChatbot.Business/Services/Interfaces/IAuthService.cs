using BankingChatbot.DataLayer.DTOs.Auth;

namespace BankingChatbot.Business.Services.Interfaces
{
    public interface IAuthService
    {
        Task<LoginResponseDto?> LoginAsync(LoginRequestDto request);
    }
}
