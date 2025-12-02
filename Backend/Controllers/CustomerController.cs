using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using Wahi_khata.Data;
using Wahi_khata.DTOs;
using Wahi_khata.Models;

namespace Wahi_khata.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class CustomerController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CustomerController(AppDbContext context)
        {
            _context = context;
        }

        // ADD CUSTOMER
        [HttpPost("add")]
        public IActionResult AddCustomer(AddCustomerDto dto)
        {
            // ---------- FIX NO.1 ------------
            // JWT se correct UserId lena (Yahi pe 401 error aa raha tha)
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier);

            if (userIdClaim == null)
                return Unauthorized("Token missing or invalid!");

            int userId = int.Parse(userIdClaim.Value);
            // ---------- FIX END ----------------

            if (dto == null)
                return BadRequest("Invalid data!");

            if (string.IsNullOrWhiteSpace(dto.Name))
                return BadRequest("Customer name is required!");

            var customer = new Customer
            {
                UserId = userId,
                Name = dto.Name,
                Mobile = dto.Mobile,
                Address = dto.Address,
                CreatedAt = DateTime.UtcNow
            };

            _context.Customers.Add(customer);
            _context.SaveChanges();

            return Ok("Customer added successfully!");
        }
    }
}
