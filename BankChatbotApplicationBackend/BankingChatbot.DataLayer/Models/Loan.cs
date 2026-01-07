using BankingChatbot.DataLayer.Enum;
using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BankingChatbot.DataLayer.Models
{
    [Table("Loans")]
    public class Loan
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int UserId { get; set; }

        [Required, MaxLength(50)]
        public string LoanType { get; set; } = string.Empty;

        [Column(TypeName = "decimal(15,2)")]
        public decimal Amount { get; set; }

        [Column(TypeName = "decimal(5,2)")]
        public decimal InterestRate { get; set; }

        public DateTime AppliedDate { get; set; } = DateTime.UtcNow;

        [Required]
        public LoanStatus Status { get; set; } = LoanStatus.Applied;

        [ForeignKey(nameof(UserId))]
        public virtual User User { get; set; } = null!;
    }
}