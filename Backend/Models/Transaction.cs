using System;

namespace Wahi_khata.Models
{
    public class Transaction
    {
        public int Id { get; set; }

        // FK to Customer
        public int CustomerId { get; set; }

        // use lowercase values "credit" / "debit" in controllers or validation
        public string Type { get; set; } = null!;

        public decimal Amount { get; set; }

        public string Note { get; set; } = null!;

        public DateTime Date { get; set; } = DateTime.UtcNow;

        // Navigation
        public Customer Customer { get; set; } = null!;
    }
}
