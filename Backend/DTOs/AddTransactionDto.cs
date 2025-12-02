using System.ComponentModel.DataAnnotations;

namespace Wahi_khata.DTOs
{
    public class AddTransactionDto
    {
        [Required]
        public int CustomerId { get; set; }

        [Required]
        [RegularExpression("credit|debit", ErrorMessage = "Type must be credit or debit")]
        public string Type { get; set; }

        [Range(1, double.MaxValue, ErrorMessage = "Amount must be more than 0")]
        public decimal Amount { get; set; }

        public string Note { get; set; }
    }
}
