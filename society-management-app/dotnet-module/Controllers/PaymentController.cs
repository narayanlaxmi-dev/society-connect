using Microsoft.AspNetCore.Mvc;
using SocietyManagementDotNet.Models;
using SocietyManagementDotNet.Services;
using System.ComponentModel.DataAnnotations;

namespace SocietyManagementDotNet.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PaymentController : ControllerBase
    {
        private readonly IPaymentService _paymentService;
        private readonly ILogger<PaymentController> _logger;

        public PaymentController(IPaymentService paymentService, ILogger<PaymentController> logger)
        {
            _paymentService = paymentService;
            _logger = logger;
        }

        [HttpPost]
        public async Task<ActionResult<Payment>> ProcessPayment([FromBody] Payment payment)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var processedPayment = await _paymentService.ProcessPaymentAsync(payment);
                return CreatedAtAction(nameof(GetPayment), new { id = processedPayment.Id }, processedPayment);
            }
            catch (InvalidOperationException ex)
            {
                _logger.LogWarning(ex, "Payment validation failed");
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error processing payment");
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Payment>> GetPayment(int id)
        {
            try
            {
                var payment = await _paymentService.GetPaymentByIdAsync(id);
                return Ok(payment);
            }
            catch (KeyNotFoundException)
            {
                return NotFound(new { message = "Payment not found" });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error retrieving payment");
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        [HttpGet("user/{userId}")]
        public async Task<ActionResult<IEnumerable<Payment>>> GetPaymentsByUser(long userId)
        {
            try
            {
                var payments = await _paymentService.GetPaymentsByUserIdAsync(userId);
                return Ok(payments);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error retrieving payments for user");
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        [HttpGet("bill/{billId}")]
        public async Task<ActionResult<IEnumerable<Payment>>> GetPaymentsByBill(long billId)
        {
            try
            {
                var payments = await _paymentService.GetPaymentsByBillIdAsync(billId);
                return Ok(payments);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error retrieving payments for bill");
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        [HttpPut("{id}/status")]
        public async Task<ActionResult<Payment>> UpdatePaymentStatus(int id, [FromBody] UpdateStatusRequest request)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(ModelState);
                }

                var payment = await _paymentService.UpdatePaymentStatusAsync(id, request.Status);
                return Ok(payment);
            }
            catch (KeyNotFoundException)
            {
                return NotFound(new { message = "Payment not found" });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error updating payment status");
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        [HttpGet("total")]
        public async Task<ActionResult<decimal>> GetTotalPayments(
            [FromQuery] DateTime startDate, 
            [FromQuery] DateTime endDate)
        {
            try
            {
                var total = await _paymentService.GetTotalPaymentsByDateRangeAsync(startDate, endDate);
                return Ok(new { total });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error calculating total payments");
                return StatusCode(500, new { message = "Internal server error" });
            }
        }

        public class UpdateStatusRequest
        {
            [Required]
            public string Status { get; set; } = string.Empty;
        }
    }
}
