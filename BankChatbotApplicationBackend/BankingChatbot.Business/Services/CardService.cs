using AutoMapper;
using BankingChatbot.Business.Services.Interfaces;
using BankingChatbot.DataLayer.DTOs.Card;
using BankingChatbot.DataLayer.Repositories.Interfaces;

namespace BankingChatbot.Business.Services
{
    public class CardService : ICardService
    {
        private readonly ICardRepository _cardRepository;
        private readonly IMapper _mapper;

        public CardService(ICardRepository cardRepository, IMapper mapper)
        {
            _cardRepository = cardRepository;
            _mapper = mapper;
        }

        public async Task<List<CardDto>> GetByAccountIdAsync(int accountId)
        {
            var cards = await _cardRepository.GetByAccountIdAsync(accountId);
            return _mapper.Map<List<CardDto>>(cards);
        }

        public async Task<List<CardDto>> GetCardsByUserIdAsync(int userId)
        {
            var cards = await _cardRepository.GetByUserIdAsync(userId);
            return _mapper.Map<List<CardDto>>(cards);
        }

        public async Task<List<CardDto>> GetActiveCardsByUserIdAsync(int userId)
        {
            var cards = await _cardRepository.GetByUserIdAsync(userId);
            var activeCards = cards.Where(c => c.IsActive && !c.IsBlocked).ToList();
            return _mapper.Map<List<CardDto>>(activeCards);
        }

        public async Task<CardDto?> GetCardByNumberAsync(string cardNumber)
        {
            var card = await _cardRepository.GetByCardNumberAsync(cardNumber);
            return card != null ? _mapper.Map<CardDto>(card) : null;
        }

        public async Task<bool> IsCardExpiredAsync(string cardNumber)
        {
            var card = await _cardRepository.GetByCardNumberAsync(cardNumber);
            return card != null && card.ExpiryDate < DateTime.UtcNow;
        }

        public async Task<List<AdminCardDto>> GetAllCardsAsync()
        {
            var cards = await _cardRepository.GetAllAsync();
            return _mapper.Map<List<AdminCardDto>>(cards);
        }
    }
}