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
    public class TransactionController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TransactionController(AppDbContext context)
        {
            _context = context;
        }

        // ------------------------ ADD CREDIT/DEBIT ------------------------
        [HttpPost("add")]
        public IActionResult AddTransaction(AddTransactionDto dto)
        {
            int userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var customer = _context.Customers
                .FirstOrDefault(c => c.Id == dto.CustomerId && c.UserId == userId);

            if (customer == null)
                return BadRequest("Customer not found or not linked to your account.");

            if (dto.Type.ToLower() != "credit" && dto.Type.ToLower() != "debit")
                return BadRequest("Type must be 'credit' or 'debit'");

            var transaction = new Transaction
            {
                CustomerId = dto.CustomerId,
                Type = dto.Type.ToLower(),
                Amount = dto.Amount,
                Note = dto.Note,
                Date = DateTime.UtcNow
            };

            _context.Transactions.Add(transaction);
            _context.SaveChanges();

            return Ok(new { message = "Transaction Added Successfully!" });
        }


        // ------------------------ GET ALL TRANSACTIONS ------------------------
        [HttpGet("list/{customerId}")]
        public IActionResult GetTransactions(int customerId)
        {
            int userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var customer = _context.Customers
                .FirstOrDefault(c => c.Id == customerId && c.UserId == userId);

            if (customer == null)
                return NotFound("Customer not found or not yours.");

            var transactions = _context.Transactions
                .Where(t => t.CustomerId == customerId)
                .OrderByDescending(t => t.Date)
                .ToList();

            return Ok(transactions);
        }


        // ------------------------ GET BALANCE ------------------------
        [HttpGet("balance/{customerId}")]
        public IActionResult GetBalance(int customerId)
        {
            int userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

            var customer = _context.Customers
                .FirstOrDefault(c => c.Id == customerId && c.UserId == userId);

            if (customer == null)
                return NotFound("Customer not found or not yours!");

            var credits = _context.Transactions
                .Where(t => t.CustomerId == customerId && t.Type == "credit")
                .Sum(t => t.Amount);

            var debits = _context.Transactions
                .Where(t => t.CustomerId == customerId && t.Type == "debit")
                .Sum(t => t.Amount);

            var balance = credits - debits;

            return Ok(new
            {
                customerId,
                customerName = customer.Name,
                balance
            });
        }
    }
}
