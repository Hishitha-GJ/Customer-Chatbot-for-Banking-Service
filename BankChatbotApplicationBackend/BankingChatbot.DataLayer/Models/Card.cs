using BankingChatbot.DataLayer.Enum;
using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BankingChatbot.DataLayer.Models
{
    [Table("Cards")]
    public class Card
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int AccountId { get; set; }

        [Required, MaxLength(20)]
        public string CardNumber { get; set; } = string.Empty;

        [Required]
        public CardType CardType { get; set; } = CardType.Debit;

        [Column(TypeName = "decimal(15,2)")]
        public decimal? CreditLimit { get; set; }

        [Column(TypeName = "decimal(15,2)")]
        public decimal? AvailableLimit { get; set; }

        public DateTime ExpiryDate { get; set; }

        public bool IsActive { get; set; } = true;

        public bool IsBlocked { get; set; } = false;

        public DateTime IssuedDate { get; set; } = DateTime.UtcNow;

        [ForeignKey(nameof(AccountId))]
        public virtual Account Account { get; set; } = null!;
    }
}