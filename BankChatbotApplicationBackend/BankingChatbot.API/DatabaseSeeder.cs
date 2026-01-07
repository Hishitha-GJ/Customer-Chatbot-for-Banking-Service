using BankingChatbot.DataLayer.Data;
using BankingChatbot.DataLayer.Models;
using Microsoft.EntityFrameworkCore;

namespace BankingChatbot.API
{
    public static class DatabaseSeeder
    {
        public static async Task SeedDatabase(IServiceProvider serviceProvider)
        {
            using var scope = serviceProvider.CreateScope();
            var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            
            // Check if users already exist
            if (await context.Users.AnyAsync())
                return;
            
            // Create admin user with password "admin123"
            var adminUser = new User
            {
                Name = "Bank Admin",
                Email = "admin@bank.com",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("admin123"),
                CustomerNo = "ADMIN001",
                Role = "Admin",
                IsActive = true,
                CreatedAt = DateTime.UtcNow
            };
            
            // Create customer user with password "customer123"
            var customerUser = new User
            {
                Name = "Ravi Kumar",
                Email = "ravi@test.com",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("customer123"),
                CustomerNo = "CUST001",
                Role = "Customer",
                IsActive = true,
                CreatedAt = DateTime.UtcNow
            };
            
            context.Users.AddRange(adminUser, customerUser);
            await context.SaveChangesAsync();
        }
    }
}