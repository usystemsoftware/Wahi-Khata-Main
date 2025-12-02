using System.ComponentModel.DataAnnotations;

namespace Wahi_khata.DTOs
{
    public class AddCustomerDto
    {
        [Required]
        public string Name { get; set; }

        [Phone]
        public string Mobile { get; set; }

        public string Address { get; set; }
    }
}
