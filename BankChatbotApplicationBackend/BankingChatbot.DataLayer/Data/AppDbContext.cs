using BankingChatbot.DataLayer.Enum;
using BankingChatbot.DataLayer.Models;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection.PortableExecutable;
using System.Text;
using System.Threading.Tasks;

namespace BankingChatbot.DataLayer.Data
{
        public class AppDbContext : DbContext
        {
            public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
            {
            }

            public DbSet<User> Users => Set<User>();
            public DbSet<Account> Accounts => Set<Account>();
            public DbSet<Transaction> Transactions => Set<Transaction>();
            public DbSet<Loan> Loans => Set<Loan>();
            public DbSet<Faq> Faqs => Set<Faq>();
            public DbSet<ChatLog> ChatLogs => Set<ChatLog>();
            public DbSet<Card> Cards => Set<Card>();

            protected override void OnModelCreating(ModelBuilder modelBuilder)
            {
                base.OnModelCreating(modelBuilder);

                // ========== ENUM CONVERSIONS ==========

                modelBuilder.Entity<Account>()
                    .Property(a => a.AccountType)
                    .HasConversion<string>()    // store as nvarchar
                    .HasMaxLength(20);

                modelBuilder.Entity<Transaction>()
                    .Property(t => t.TxnType)
                    .HasConversion<string>()
                    .HasMaxLength(20);

                modelBuilder.Entity<Loan>()
                    .Property(l => l.Status)
                    .HasConversion<string>()
                    .HasMaxLength(30);

                modelBuilder.Entity<Card>()
                    .Property(c => c.CardType)
                    .HasConversion<string>()
                    .HasMaxLength(20);

                // ========== CONSTRAINTS & RELATIONSHIPS ==========

                // Unique Email
                modelBuilder.Entity<User>()
                    .HasIndex(u => u.Email)
                    .IsUnique();

                // Unique CustomerNo
                modelBuilder.Entity<User>()
                    .HasIndex(u => u.CustomerNo)
                    .IsUnique();

                // Unique AccountNumber
                modelBuilder.Entity<Account>()
                    .HasIndex(a => a.AccountNumber)
                    .IsUnique();

                // User -> Accounts (1:M)
                modelBuilder.Entity<User>()
                    .HasMany(u => u.Accounts)
                    .WithOne(a => a.User)
                    .HasForeignKey(a => a.UserId)
                    .OnDelete(DeleteBehavior.Cascade);

                // Account -> Transactions (1:M)
                modelBuilder.Entity<Account>()
                    .HasMany(a => a.Transactions)
                    .WithOne(t => t.Account)
                    .HasForeignKey(t => t.AccountId)
                    .OnDelete(DeleteBehavior.Cascade);

                // User -> Loans (1:M)
                modelBuilder.Entity<User>()
                    .HasMany(u => u.Loans)
                    .WithOne(l => l.User)
                    .HasForeignKey(l => l.UserId)
                    .OnDelete(DeleteBehavior.Cascade);

                // User -> ChatLogs (1:M)
                modelBuilder.Entity<User>()
                    .HasMany(u => u.ChatLogs)
                    .WithOne(c => c.User)
                    .HasForeignKey(c => c.UserId)
                    .OnDelete(DeleteBehavior.Cascade);

                // Account -> Cards (1:M)
                modelBuilder.Entity<Account>()
                    .HasMany(a => a.Cards)
                    .WithOne(c => c.Account)
                    .HasForeignKey(c => c.AccountId)
                    .OnDelete(DeleteBehavior.Cascade);

                // Unique Card Number
                modelBuilder.Entity<Card>()
                    .HasIndex(c => c.CardNumber)
                    .IsUnique();

                // ========== SEED DATA ==========

                // USERS
                modelBuilder.Entity<User>().HasData(
                    new User
                    {
                        Id = 1,
                        Name = "Bank Admin",
                        Email = "admin@bank.com",
                        PasswordHash = "$2a$11$Zux29Pa/Fz7mWwv1dzyZH.UYPa7sx.wc0zKaN/WyDt31U/oVvX.TK", // "admin123"
                        CustomerNo = "ADMIN001",
                        Role = "Admin",
                        CreatedAt = DateTime.UtcNow
                    },
                    new User
                    {
                        Id = 2,
                        Name = "Ravi Kumar",
                        Email = "ravi@test.com",
                        PasswordHash = "$2a$11$I7W.KorAnHo/B5UP6S.KeOnsApemV7Q4St3Dpa..HQhuqglfIQqY2", // "ravi123"
                        CustomerNo = "CUST001",
                        Role = "Customer",
                        CreatedAt = DateTime.UtcNow
                    },
                    new User
                    {
                        Id = 3,
                        Name = "Priya Sharma",
                        Email = "priya@test.com",
                        PasswordHash = "$2a$11$zgToWkFw4GtDTHasxoaBsuzR3UrrHsQFfDZ94kWIFeCBe5J68K.Ka", // "priya123"
                        CustomerNo = "CUST002",
                        Role = "Customer",
                        CreatedAt = DateTime.UtcNow
                    },
                    new User
                    {
                        Id = 4,
                        Name = "Suresh Gowda",
                        Email = "suresh@test.com",
                        PasswordHash = "$2a$11$J3kwtDYl//beqlzV5PFxCek2s4t6l70BEnGkY.QxjsMp.qXQIcbxi", // "suresh123"
                        CustomerNo = "CUST003",
                        Role = "Customer",
                        CreatedAt = DateTime.UtcNow
                    }
                );

                // ACCOUNTS
                modelBuilder.Entity<Account>().HasData(
                    new Account
                    {
                        Id = 1,
                        UserId = 2,
                        AccountNumber = "BCBC000123456789",
                        AccountType = AccountType.Savings,
                        Balance = 25000.00m,
                        CreatedAt = DateTime.UtcNow
                    },
                    new Account
                    {
                        Id = 2,
                        UserId = 3,
                        AccountNumber = "BCBC000987654321",
                        AccountType = AccountType.Savings,
                        Balance = 75000.00m,
                        CreatedAt = DateTime.UtcNow
                    },
                    new Account
                    {
                        Id = 3,
                        UserId = 4,
                        AccountNumber = "BCBC000555666777",
                        AccountType = AccountType.Current,
                        Balance = 150000.00m,
                        CreatedAt = DateTime.UtcNow
                    }
                );

                // TRANSACTIONS
                modelBuilder.Entity<Transaction>().HasData(
                    // Account 1 (User 2)
                    new Transaction
                    {
                        Id = 1,
                        AccountId = 1,
                        TransactionDate = new DateTime(2026, 1, 1, 10, 0, 0, DateTimeKind.Utc),
                        TxnType = TransactionType.Credit,
                        Amount = 50000.00m,
                        Description = "Salary Credit",
                        ReferenceId = "SAL001"
                    },
                    new Transaction
                    {
                        Id = 2,
                        AccountId = 1,
                        TransactionDate = new DateTime(2026, 1, 2, 14, 30, 0, DateTimeKind.Utc),
                        TxnType = TransactionType.Debit,
                        Amount = 2000.00m,
                        Description = "ATM Withdrawal",
                        ReferenceId = "ATM123"
                    },
                    new Transaction
                    {
                        Id = 3,
                        AccountId = 1,
                        TransactionDate = new DateTime(2026, 1, 3, 11, 15, 0, DateTimeKind.Utc),
                        TxnType = TransactionType.Credit,
                        Amount = 1000.00m,
                        Description = "UPI Refund",
                        ReferenceId = "UPI456"
                    },
                    new Transaction
                    {
                        Id = 4,
                        AccountId = 1,
                        TransactionDate = new DateTime(2026, 1, 4, 16, 45, 0, DateTimeKind.Utc),
                        TxnType = TransactionType.Debit,
                        Amount = 500.00m,
                        Description = "Online Shopping",
                        ReferenceId = "UPI789"
                    },
                    new Transaction
                    {
                        Id = 5,
                        AccountId = 1,
                        TransactionDate = new DateTime(2026, 1, 5, 9, 30, 0, DateTimeKind.Utc),
                        TxnType = TransactionType.Credit,
                        Amount = 25000.00m,
                        Description = "Interest Credit",
                        ReferenceId = "INT001"
                    },

                    // Account 2 (User 3)
                    new Transaction
                    {
                        Id = 6,
                        AccountId = 2,
                        TransactionDate = new DateTime(2026, 1, 6, 10, 0, 0, DateTimeKind.Utc),
                        TxnType = TransactionType.Credit,
                        Amount = 30000.00m,
                        Description = "Project Payment",
                        ReferenceId = "PRJ001"
                    },
                    new Transaction
                    {
                        Id = 7,
                        AccountId = 2,
                        TransactionDate = new DateTime(2026, 1, 7, 12, 0, 0, DateTimeKind.Utc),
                        TxnType = TransactionType.Debit,
                        Amount = 5000.00m,
                        Description = "Rent",
                        ReferenceId = "RENT001"
                    },

                    // Account 3 (User 4)
                    new Transaction
                    {
                        Id = 8,
                        AccountId = 3,
                        TransactionDate = new DateTime(2026, 1, 6, 9, 30, 0, DateTimeKind.Utc),
                        TxnType = TransactionType.Credit,
                        Amount = 100000.00m,
                        Description = "Business Credit",
                        ReferenceId = "BUS001"
                    },
                    new Transaction
                    {
                        Id = 9,
                        AccountId = 3,
                        TransactionDate = new DateTime(2026, 1, 7, 15, 0, 0, DateTimeKind.Utc),
                        TxnType = TransactionType.Debit,
                        Amount = 20000.00m,
                        Description = "Vendor Payment",
                        ReferenceId = "VEN001"
                    }
                );

                // LOANS
                modelBuilder.Entity<Loan>().HasData(
                    new Loan
                    {
                        Id = 1,
                        UserId = 2,
                        LoanType = "Home Loan",
                        Amount = 5000000.00m,
                        InterestRate = 8.5m,
                        AppliedDate = DateTime.UtcNow.AddDays(-10),
                        Status = LoanStatus.UnderReview
                    },
                    new Loan
                    {
                        Id = 2,
                        UserId = 3,
                        LoanType = "Car Loan",
                        Amount = 800000.00m,
                        InterestRate = 9.2m,
                        AppliedDate = DateTime.UtcNow.AddDays(-45),
                        Status = LoanStatus.Approved
                    },
                    new Loan
                    {
                        Id = 3,
                        UserId = 4,
                        LoanType = "Business Loan",
                        Amount = 1500000.00m,
                        InterestRate = 11.0m,
                        AppliedDate = DateTime.UtcNow.AddDays(-75),
                        Status = LoanStatus.Active
                    }
                );

                // FAQS
                modelBuilder.Entity<Faq>().HasData(
                    new Faq
                    {
                        Id = 1,
                        Question = "What are your branch timings?",
                        Answer = "Our branches operate from 9:00 AM to 5:00 PM, Monday to Saturday. We are closed on Sundays and public holidays.",
                        Category = "Branch"
                    },
                    new Faq
                    {
                        Id = 2,
                        Question = "What should I do if my ATM card is lost or stolen?",
                        Answer = "Immediately call our 24/7 helpline at 1800-425-3800 to block your card. You can also visit the nearest branch to apply for a new card.",
                        Category = "Card"
                    },
                    new Faq
                    {
                        Id = 3,
                        Question = "How can I apply for a loan?",
                        Answer = "You can apply for loans online through internet banking, visit our branch, or call our customer care. Required documents include income proof, ID proof, and address proof.",
                        Category = "Loan"
                    },
                    new Faq
                    {
                        Id = 4,
                        Question = "What are the charges for NEFT/RTGS transactions?",
                        Answer = "NEFT transactions up to ₹10,000 are free. RTGS charges start from ₹25. Please check our website for detailed charges.",
                        Category = "Transfer"
                    },
                    new Faq
                    {
                        Id = 5,
                        Question = "How can I contact customer support?",
                        Answer = "You can reach us at 1800-425-3800 (24/7), email customercare@bankingchatbot.com, or visit your nearest branch during working hours.",
                        Category = "Support"
                    }
                );

                // CARDS
                modelBuilder.Entity<Card>().HasData(
                    new Card
                    {
                        Id = 1,
                        AccountId = 1,
                        CardNumber = "4532123456789012",
                        CardType = CardType.Debit,
                        ExpiryDate = new DateTime(2028, 12, 31),
                        IsActive = true,
                        IsBlocked = false,
                        IssuedDate = new DateTime(2024, 1, 15)
                    },
                    new Card
                    {
                        Id = 2,
                        AccountId = 2,
                        CardNumber = "5412345678901234",
                        CardType = CardType.Credit,
                        CreditLimit = 100000.00m,
                        AvailableLimit = 85000.00m,
                        ExpiryDate = new DateTime(2029, 6, 30),
                        IsActive = true,
                        IsBlocked = false,
                        IssuedDate = new DateTime(2024, 6, 20)
                    },
                    new Card
                    {
                        Id = 3,
                        AccountId = 3,
                        CardNumber = "4111111111111111",
                        CardType = CardType.Debit,
                        ExpiryDate = new DateTime(2027, 8, 31),
                        IsActive = true,
                        IsBlocked = false,
                        IssuedDate = new DateTime(2023, 8, 10)
                    },
                    new Card
                    {
                        Id = 4,
                        AccountId = 3,
                        CardNumber = "5555555555554444",
                        CardType = CardType.Credit,
                        CreditLimit = 200000.00m,
                        AvailableLimit = 150000.00m,
                        ExpiryDate = new DateTime(2030, 3, 31),
                        IsActive = true,
                        IsBlocked = false,
                        IssuedDate = new DateTime(2024, 3, 5)
                    }
                );
            }
        }
    }