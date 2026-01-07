using AutoMapper;
using BankingChatbot.Business.Services.Interfaces;
using BankingChatbot.DataLayer.DTOs.User;
using BankingChatbot.DataLayer.Repositories.Interfaces;
using Microsoft.AspNetCore.Http;

namespace BankingChatbot.Business.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;
        private readonly IMapper _mapper;

        public UserService(IUserRepository userRepository, IMapper mapper)
        {
            _userRepository = userRepository;
            _mapper = mapper;
        }

        public async Task<UserDto?> GetByEmailAsync(string email)
        {
            var user = await _userRepository.GetByEmailAsync(email);
            return user != null ? _mapper.Map<UserDto>(user) : null;
        }

        public async Task<UserDto?> GetByIdAsync(int id)
        {
            var user = await _userRepository.GetByIdAsync(id);
            return user != null ? _mapper.Map<UserDto>(user) : null;
        }

        public async Task<UserDto?> GetByCustomerNoAsync(string customerNo)
        {
            var user = await _userRepository.GetByCustomerNoAsync(customerNo);
            return user != null ? _mapper.Map<UserDto>(user) : null;
        }

        public async Task<UserDto?> GetUserWithAccountsAsync(int userId)
        {
            var user = await _userRepository.GetUserWithAccountsAsync(userId);
            return user != null ? _mapper.Map<UserDto>(user) : null;
        }

        public async Task<UserDto?> GetUserWithLoansAsync(int userId)
        {
            var user = await _userRepository.GetUserWithLoansAsync(userId);
            return user != null ? _mapper.Map<UserDto>(user) : null;
        }

        public async Task<List<UserDto>> GetAllUsersAsync()
        {
            var users = await _userRepository.GetAllAsync();
            return _mapper.Map<List<UserDto>>(users);
        }

        public async Task<List<UserDto>> GetActiveUsersAsync()
        {
            var users = await _userRepository.GetAllAsync();
            var activeUsers = users.Where(u => u.IsActive).ToList();
            return _mapper.Map<List<UserDto>>(activeUsers);
        }

        public async Task<List<UserDto>> GetInactiveUsersAsync()
        {
            var users = await _userRepository.GetAllAsync();
            var inactiveUsers = users.Where(u => !u.IsActive).ToList();
            return _mapper.Map<List<UserDto>>(inactiveUsers);
        }

        public async Task<bool> ActivateUserAsync(int userId)
        {
            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null) return false;
            
            user.IsActive = true;
            return await _userRepository.UpdateAsync(user);
        }

        public async Task<bool> DeactivateUserAsync(int userId)
        {
            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null) return false;
            
            user.IsActive = false;
            return await _userRepository.UpdateAsync(user);
        }

        public async Task<bool> UpdateProfileAsync(int userId, UpdateProfileDto profileData)
        {
            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null) return false;
            
            user.Name = profileData.Name;
            if (profileData.ProfileImagePath != null)
                user.ProfileImagePath = string.IsNullOrEmpty(profileData.ProfileImagePath) ? null : profileData.ProfileImagePath;
            
            return await _userRepository.UpdateAsync(user);
        }

        public async Task<bool> UpdateProfileImageAsync(int userId, string? imagePath)
        {
            var user = await _userRepository.GetByIdAsync(userId);
            if (user == null) return false;
            
            user.ProfileImagePath = imagePath;
            return await _userRepository.UpdateAsync(user);
        }

        public async Task<string> UploadProfileImageAsync(int userId, IFormFile file)
        {
            var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".gif" };
            var extension = Path.GetExtension(file.FileName).ToLowerInvariant();
            if (!allowedExtensions.Contains(extension))
                throw new ArgumentException("Invalid file type");

            if (file.Length > 5 * 1024 * 1024)
                throw new ArgumentException("File size exceeds 5MB");

            var uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads", "profiles");
            var fileName = $"{userId}_{Guid.NewGuid()}{extension}";
            Directory.CreateDirectory(uploadsFolder);
            var filePath = Path.Combine(uploadsFolder, fileName);

            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            var relativePath = $"/uploads/profiles/{fileName}";
            await UpdateProfileImageAsync(userId, relativePath);
            return relativePath;
        }

        public async Task<bool> DeleteProfileImageAsync(int userId)
        {
            var result = await UpdateProfileImageAsync(userId, null);
            if (!result)
                throw new KeyNotFoundException($"User with ID {userId} not found");
            return result;
        }
    }
}