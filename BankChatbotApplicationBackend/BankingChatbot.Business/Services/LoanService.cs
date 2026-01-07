using AutoMapper;
using BankingChatbot.Business.Services.Interfaces;
using BankingChatbot.DataLayer.DTOs.Loan;
using BankingChatbot.DataLayer.Repositories.Interfaces;

namespace BankingChatbot.Business.Services
{
    public class LoanService : ILoanService
    {
        private readonly ILoanRepository _loanRepository;
        private readonly IMapper _mapper;

        public LoanService(ILoanRepository loanRepository, IMapper mapper)
        {
            _loanRepository = loanRepository;
            _mapper = mapper;
        }

        public async Task<List<LoanDto>> GetLoansByUserIdAsync(int userId)
        {
            var loans = await _loanRepository.GetByUserIdAsync(userId);
            return _mapper.Map<List<LoanDto>>(loans);
        }

        public async Task<List<LoanDto>> GetActiveLoansByUserIdAsync(int userId)
        {
            var loans = await _loanRepository.GetActiveLoansByUserIdAsync(userId);
            return _mapper.Map<List<LoanDto>>(loans);
        }

        public async Task<LoanDto?> GetByIdAsync(int loanId)
        {
            var loan = await _loanRepository.GetByIdAsync(loanId);
            return loan != null ? _mapper.Map<LoanDto>(loan) : null;
        }

        public async Task<decimal> GetTotalLoanAmountAsync(int userId)
        {
            return await _loanRepository.GetTotalLoanAmountAsync(userId);
        }

        public async Task<List<AdminLoanDto>> GetAllLoansAsync()
        {
            var loans = await _loanRepository.GetAllAsync();
            return _mapper.Map<List<AdminLoanDto>>(loans);
        }
    }
}

