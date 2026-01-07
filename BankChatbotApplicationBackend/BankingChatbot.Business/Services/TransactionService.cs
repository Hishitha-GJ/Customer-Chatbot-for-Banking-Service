using AutoMapper;
using BankingChatbot.Business.Services.Interfaces;
using BankingChatbot.DataLayer.DTOs.Transaction;
using BankingChatbot.DataLayer.Repositories.Interfaces;

namespace BankingChatbot.Business.Services
{
    public class TransactionService : ITransactionService
    {
        private readonly ITransactionRepository _transactionRepository;
        private readonly IAccountService _accountService;
        private readonly IMapper _mapper;

        public TransactionService(ITransactionRepository transactionRepository, IAccountService accountService, IMapper mapper)
        {
            _transactionRepository = transactionRepository;
            _accountService = accountService;
            _mapper = mapper;
        }

        public async Task<List<TransactionDto>> GetTransactionsByAccountIdAsync(int accountId, int count = 20)
        {
            var transactions = await _transactionRepository.GetByAccountIdAsync(accountId, count);
            return _mapper.Map<List<TransactionDto>>(transactions);
        }

        public async Task<List<TransactionDto>?> GetRecentTransactionsByUserIdAsync(int userId, int? accountId, int count)
        {
            var accounts = await _accountService.GetAccountsByUserIdAsync(userId);
            
            if (!accounts.Any())
                return null;

            var account = accountId.HasValue 
                ? accounts.FirstOrDefault(a => a.Id == accountId.Value)
                : accounts.First();
                
            if (account == null)
                return null;

            return await GetTransactionsByAccountIdAsync(account.Id, count);
        }

        public async Task<TransactionDto?> GetTransactionByIdAsync(int id)
        {
            var transaction = await _transactionRepository.GetByIdAsync(id);
            return transaction != null ? _mapper.Map<TransactionDto>(transaction) : null;
        }

        public async Task<List<TransactionDto>> GetTransactionsByDateRangeAsync(int accountId, DateTime fromDate, DateTime toDate)
        {
            var transactions = await _transactionRepository.GetByDateRangeAsync(accountId, fromDate, toDate);
            return _mapper.Map<List<TransactionDto>>(transactions);
        }

        public async Task<decimal> GetTotalCreditAmountAsync(int accountId, DateTime fromDate, DateTime toDate)
        {
            return await _transactionRepository.GetTotalCreditAmountAsync(accountId, fromDate, toDate);
        }

        public async Task<decimal> GetTotalDebitAmountAsync(int accountId, DateTime fromDate, DateTime toDate)
        {
            return await _transactionRepository.GetTotalDebitAmountAsync(accountId, fromDate, toDate);
        }

        public async Task<TransactionDto?> GetLastTransactionAsync(int accountId)
        {
            var transaction = await _transactionRepository.GetLastTransactionAsync(accountId);
            return transaction != null ? _mapper.Map<TransactionDto>(transaction) : null;
        }

        public async Task<List<AdminTransactionDto>> GetAllTransactionsAsync(int count)
        {
            var transactions = await _transactionRepository.GetAllAsync(count);
            return _mapper.Map<List<AdminTransactionDto>>(transactions);
        }
    }
}