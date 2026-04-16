using System;
using System.Threading.Tasks;
using FinanceBudget.Application.Interfaces;
using FinanceBudget.Application.Models;
using FinanceBudget.Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace FinanceBudget.WebApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class FinancialItemsController : ControllerBase
{
    private readonly IFinancialItemService _service;

    public FinancialItemsController(IFinancialItemService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var items = await _service.GetAllItemsAsync();
        return Ok(items);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] FinancialItem item)
    {
        await _service.AddItemAsync(item);
        return CreatedAtAction(nameof(GetAll), new { id = item.Id }, item);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(Guid id, [FromBody] FinancialItem item)
    {
        item.Id = id;
        await _service.UpdateItemAsync(item);
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        await _service.DeleteItemAsync(id);
        return NoContent();
    }
}
