using AutoMapper;
using BankingChatbot.Business.Services.Interfaces;
using BankingChatbot.DataLayer.DTOs.FAQ;
using BankingChatbot.DataLayer.Models;
using BankingChatbot.DataLayer.Repositories.Interfaces;

namespace BankingChatbot.Business.Services
{
    public class FaqService : IFaqService
    {
        private readonly IFaqRepository _faqRepository;
        private readonly IMapper _mapper;

        public FaqService(IFaqRepository faqRepository, IMapper mapper)
        {
            _faqRepository = faqRepository;
            _mapper = mapper;
        }

        public async Task<List<FaqDto>> GetAllFaqsAsync()
        {
            var faqs = await _faqRepository.GetAllAsync();
            return _mapper.Map<List<FaqDto>>(faqs);
        }

        public async Task<List<FaqDto>> SearchFaqsAsync(string keyword)
        {
            var faqs = await _faqRepository.SearchByKeywordAsync(keyword);
            return _mapper.Map<List<FaqDto>>(faqs);
        }

        public async Task<FaqDto> CreateFaqAsync(FaqDto faqDto)
        {
            var faq = _mapper.Map<Faq>(faqDto);
            var createdFaq = await _faqRepository.CreateAsync(faq);
            return _mapper.Map<FaqDto>(createdFaq);
        }

        public async Task<bool> UpdateFaqAsync(int id, FaqDto faqDto)
        {
            var faq = _mapper.Map<Faq>(faqDto);
            faq.Id = id;
            return await _faqRepository.UpdateAsync(faq);
        }

        public async Task<bool> DeleteFaqAsync(int id)
        {
            return await _faqRepository.DeleteAsync(id);
        }
    }
}
