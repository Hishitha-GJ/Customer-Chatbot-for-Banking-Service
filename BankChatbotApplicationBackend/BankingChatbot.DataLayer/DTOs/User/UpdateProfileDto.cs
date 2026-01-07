namespace BankingChatbot.DataLayer.DTOs.User
{
    public class UpdateProfileDto
    {
        public string Name { get; set; } = string.Empty;
        public string? ProfileImagePath { get; set; }
    }
}