using System;
using System.Collections.Generic;

namespace Wahi_khata.Models
{
    public class User
    {
        public int Id { get; set; }

        // non-nullable string — using null-forgiving so compiler won't warn
        public string Name { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string PasswordHash { get; set; } = null!;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Navigation: a user can have many customers
        public ICollection<Customer> Customers { get; set; } = new List<Customer>();
    }
}
