using AutoMapper;
using BankingChatbot.Business.Services.Interfaces;
using BankingChatbot.DataLayer.DTOs.Account;
using BankingChatbot.DataLayer.DTOs.Transaction;
using BankingChatbot.DataLayer.Repositories.Interfaces;

namespace BankingChatbot.Business.Services
{
    public class AccountService : IAccountService
    {
        private readonly IAccountRepository _accountRepository;
        private readonly ITransactionRepository _transactionRepository;
        private readonly IMapper _mapper;

        public AccountService(IAccountRepository accountRepository, ITransactionRepository transactionRepository, IMapper mapper)
        {
            _accountRepository = accountRepository;
            _transactionRepository = transactionRepository;
            _mapper = mapper;
        }

        public async Task<AccountDto?> GetByUserIdAsync(int userId)
        {
            var account = await _accountRepository.GetByUserIdAsync(userId);
            return account != null ? _mapper.Map<AccountDto>(account) : null;
        }

        public async Task<List<AccountDto>> GetAccountsByUserIdAsync(int userId)
        {
            var accounts = await _accountRepository.GetAllByUserIdAsync(userId);
            return _mapper.Map<List<AccountDto>>(accounts);
        }

        public async Task<AccountDto?> GetAccountByNumberAsync(string accountNumber)
        {
            var account = await _accountRepository.GetByAccountNumberAsync(accountNumber);
            return account != null ? _mapper.Map<AccountDto>(account) : null;
        }

        public async Task<decimal> GetAccountBalanceAsync(int accountId)
        {
            var account = await _accountRepository.GetByIdAsync(accountId);
            return account?.Balance ?? 0;
        }

        public async Task<List<TransactionDto>> GetRecentTransactionsAsync(int accountId, int count = 5)
        {
            var transactions = await _transactionRepository.GetByAccountIdAsync(accountId, count);
            return _mapper.Map<List<TransactionDto>>(transactions);
        }

        public async Task<List<AdminAccountDto>> GetAllAccountsAsync()
        {
            var accounts = await _accountRepository.GetAllAsync();
            return _mapper.Map<List<AdminAccountDto>>(accounts);
        }
    }
}