using AutoMapper;
using BankingChatbot.DataLayer.DTOs.Account;
using BankingChatbot.DataLayer.DTOs.Auth;
using BankingChatbot.DataLayer.DTOs.Card;
using BankingChatbot.DataLayer.DTOs.Chat;
using BankingChatbot.DataLayer.DTOs.FAQ;
using BankingChatbot.DataLayer.DTOs.Loan;
using BankingChatbot.DataLayer.DTOs.Transaction;
using BankingChatbot.DataLayer.DTOs.User;
using BankingChatbot.DataLayer.Models;

namespace BankingChatbot.Business.Mapping
{
    public class BankingProfile : Profile
    {
        public BankingProfile()
        {
            // Auth
            CreateMap<User, LoginResponseDto>()
                .ForMember(d => d.UserId, opt => opt.MapFrom(s => s.Id));

            // User
            CreateMap<User, UserDto>().ReverseMap();

            // Account & Transaction
            CreateMap<Account, AccountDto>().ReverseMap();
            CreateMap<Account, AdminAccountDto>()
                .ForMember(d => d.UserName, opt => opt.MapFrom(s => s.User.Name))
                .ForMember(d => d.UserEmail, opt => opt.MapFrom(s => s.User.Email));
            
            CreateMap<Transaction, TransactionDto>().ReverseMap();
            CreateMap<Transaction, AdminTransactionDto>()
                .ForMember(d => d.AccountNumber, opt => opt.MapFrom(s => s.Account.AccountNumber))
                .ForMember(d => d.UserName, opt => opt.MapFrom(s => s.Account.User.Name));

            // Card
            CreateMap<Card, CardDto>().ReverseMap();
            CreateMap<Card, AdminCardDto>()
                .ForMember(d => d.AccountNumber, opt => opt.MapFrom(s => s.Account.AccountNumber))
                .ForMember(d => d.UserName, opt => opt.MapFrom(s => s.Account.User.Name));

            // Loan
            CreateMap<Loan, LoanDto>().ReverseMap();
            CreateMap<Loan, AdminLoanDto>()
                .ForMember(d => d.UserName, opt => opt.MapFrom(s => s.User.Name))
                .ForMember(d => d.UserEmail, opt => opt.MapFrom(s => s.User.Email));

            // FAQ
            CreateMap<Faq, FaqDto>().ReverseMap();

            // Chat
            CreateMap<ChatLog, ChatLogDto>().ReverseMap();
            CreateMap<ChatLog, AdminChatLogDto>()
                .ForMember(d => d.UserName, opt => opt.MapFrom(s => s.User.Name));
        }
    }
}