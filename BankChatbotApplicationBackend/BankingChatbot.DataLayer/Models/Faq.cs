using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BankingChatbot.DataLayer.Models
{
    [Table("Faqs")]
    public class Faq
    {
        [Key]
        public int Id { get; set; }

        [Required, MaxLength(200)]
        public string Question { get; set; } = string.Empty;

        [Required, MaxLength(1000)]
        public string Answer { get; set; } = string.Empty;

        [MaxLength(50)]
        public string? Category { get; set; }
    }
}
