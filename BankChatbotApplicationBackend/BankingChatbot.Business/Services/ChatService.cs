using BankingChatbot.Business.Services.Interfaces;
using BankingChatbot.DataLayer.DTOs.Chat;
using BankingChatbot.DataLayer.Models;
using BankingChatbot.DataLayer.Repositories.Interfaces;

namespace BankingChatbot.Business.Services
{
    public class ChatService : IChatService
    {
        private readonly IChatLogRepository _chatLogRepository;
        private readonly IFaqService _faqService;
        private readonly IAccountService _accountService;
        private readonly ILoanService _loanService;
        private readonly ITransactionService _transactionService;
        private readonly ICardService _cardService;

        public ChatService(IChatLogRepository chatLogRepository, IFaqService faqService, 
                          IAccountService accountService, ILoanService loanService, ITransactionService transactionService, ICardService cardService)
        {
            _chatLogRepository = chatLogRepository;
            _faqService = faqService;
            _accountService = accountService;
            _loanService = loanService;
            _transactionService = transactionService;
            _cardService = cardService;
        }

        public async Task<ChatResponseDto> ProcessMessageAsync(ChatRequestDto request, int userId)
        {
            var intent = DetermineIntent(request.Message);
            var response = await GenerateResponseAsync(request.Message, intent, userId);
            
            // Log the chat
            await _chatLogRepository.AddAsync(new ChatLog
            {
                UserId = userId,
                Message = request.Message,
                Reply = response.Reply,
                Intent = intent,
                SessionId = request.SessionId,
                IsResolved = false,
                Timestamp = DateTime.UtcNow
            });

            return new ChatResponseDto
            {
                Reply = response.Reply,
                Intent = intent,
                SessionId = request.SessionId,
                IsResolved = response.IsResolved,
                Timestamp = DateTime.UtcNow
            };
        }

        public Task<List<string>> GetSuggestionsAsync(string query)
        {
            var suggestions = new List<string>
            {
                "Check account balance",
                "View recent transactions",
                "Loan information",
                "Contact support",
                "FAQ"
            };

            return Task.FromResult(suggestions.Where(s => s.Contains(query, StringComparison.OrdinalIgnoreCase)).ToList());
        }

        private string DetermineIntent(string message)
        {
            var lowerMessage = message.ToLower();
            
            if (lowerMessage.Contains("balance") || lowerMessage.Contains("check account"))
                return "account_inquiry";
            if (lowerMessage.Contains("transaction") || lowerMessage.Contains("payment") || lowerMessage.Contains("recent"))
                return "transaction_inquiry";
            if (lowerMessage.Contains("loan") || lowerMessage.Contains("emi") || lowerMessage.Contains("apply"))
                return "loan_inquiry";
            if (lowerMessage.Contains("card expiry") || lowerMessage.Contains("expire") || lowerMessage.Contains("card active") || 
                lowerMessage.Contains("card status") || lowerMessage.Contains("show card") || lowerMessage.Contains("my card") ||
                lowerMessage.Contains("credit left") || lowerMessage.Contains("credit limit") || lowerMessage.Contains("available credit"))
                return "card_details";
            if (lowerMessage.Contains("block card") || lowerMessage.Contains("card block"))
                return "card_block";
            if (lowerMessage.Contains("help") || lowerMessage.Contains("support") || lowerMessage.Contains("contact"))
                return "help";
            if (lowerMessage.Contains("branch") || lowerMessage.Contains("timing") || lowerMessage.Contains("hours"))
                return "branch_inquiry";
            if (lowerMessage.Contains("faq") || lowerMessage.Contains("question"))
                return "faq";
            
            return "general";
        }

        private async Task<(string Reply, bool IsResolved)> GenerateResponseAsync(string message, string intent, int userId)
        {
            return intent switch
            {
                "account_inquiry" => await HandleAccountInquiry(userId),
                "transaction_inquiry" => await HandleTransactionInquiry(userId),
                "loan_inquiry" => await HandleLoanInquiry(userId),
                "card_details" => await HandleCardInquiry(userId),
                "card_block" => ("To block your card immediately, please go to the Card Management section on your dashboard. For urgent assistance, call our 24/7 helpline at 1800-425-3800.", true),
                "branch_inquiry" => ("Our branches operate from 9:00 AM to 5:00 PM, Monday to Saturday. We are closed on Sundays and public holidays.", true),
                "faq" => ("You can find answers to frequently asked questions in the FAQ section. Common topics include account management, loans, cards, and transactions.", true),
                "help" => ("I'm here to help! You can ask me about your account balance, recent transactions, loan information, card services, branch timings, or general banking questions. Call us at 1800-425-3800 for immediate assistance.", true),
                _ => ("I can help you with account balance, transactions, loans, cards, branch timings, and more. How can I assist you?", false)
            };
        }

        private async Task<(string Reply, bool IsResolved)> HandleAccountInquiry(int userId)
        {
            var accounts = await _accountService.GetAccountsByUserIdAsync(userId);
            if (!accounts.Any())
                return ("I couldn't find any accounts associated with your profile.", true);

            var account = accounts.First();
            return ($"Your account balance is ₹{account.Balance:F2}. Account type: {account.AccountType}", true);
        }

        private async Task<(string Reply, bool IsResolved)> HandleTransactionInquiry(int userId)
        {
            var accounts = await _accountService.GetAccountsByUserIdAsync(userId);
            if (!accounts.Any())
                return ("I couldn't find any accounts to show transactions for.", true);

            var account = accounts.First();
            var transactions = await _transactionService.GetTransactionsByAccountIdAsync(account.Id, 5);
            
            if (!transactions.Any())
                return ($"No recent transactions found for account {account.AccountNumber}.", true);

            var txnList = string.Join("\n", transactions.Select(t => 
                $"• {t.TransactionDate:MMM dd} - {t.TxnType}: ₹{t.Amount:F2} - {t.Description}"));
            
            return ($"Recent transactions for account {account.AccountNumber}:\n{txnList}\n\nCurrent balance: ₹{account.Balance:F2}", true);
        }

        private async Task<(string Reply, bool IsResolved)> HandleLoanInquiry(int userId)
        {
            var loans = await _loanService.GetActiveLoansByUserIdAsync(userId);
            if (!loans.Any())
                return ("You don't have any active loans at the moment.", true);

            var totalAmount = await _loanService.GetTotalLoanAmountAsync(userId);
            return ($"You have {loans.Count} active loan(s) with a total loan amount of ₹{totalAmount:F2}.", true);
        }

        private async Task<(string Reply, bool IsResolved)> HandleCardInquiry(int userId)
        {
            var cards = await _cardService.GetCardsByUserIdAsync(userId);
            if (!cards.Any())
                return ("You don't have any cards associated with your account.", true);

            var card = cards.First();
            var cardInfo = $"Card Number: **** **** **** {card.CardNumber.Substring(card.CardNumber.Length - 4)}\n";
            cardInfo += $"Card Type: {card.CardType}\n";
            cardInfo += $"Status: {(card.IsActive ? "Active" : "Inactive")}\n";
            cardInfo += $"Expiry Date: {card.ExpiryDate:MM/yyyy}\n";
            
            if (card.CardType.ToString() == "Credit" && card.CreditLimit.HasValue)
            {
                cardInfo += $"Credit Limit: ₹{card.CreditLimit:F2}\n";
                cardInfo += $"Available Credit: ₹{card.AvailableLimit:F2}";
            }

            return (cardInfo, true);
        }
    }
}