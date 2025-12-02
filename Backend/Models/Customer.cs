using System;
using System.Collections.Generic;

namespace Wahi_khata.Models
{
    public class Customer
    {
        public int Id { get; set; }

        // FK to User
        public int UserId { get; set; }

        public string Name { get; set; } = null!;
        public string Mobile { get; set; } = null!;
        public string Address { get; set; } = null!;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Navigation properties
        public User User { get; set; } = null!;
        public ICollection<Transaction> Transactions { get; set; } = new List<Transaction>();
    }
}
