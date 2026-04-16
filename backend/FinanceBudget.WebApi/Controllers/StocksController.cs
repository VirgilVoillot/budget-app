using System;
using System.Threading.Tasks;
using FinanceBudget.Application.Interfaces;
using FinanceBudget.Application.Models;
using FinanceBudget.Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace FinanceBudget.WebApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StocksController : ControllerBase
{
    private readonly IStockService _service;

    public StocksController(IStockService service)
    {
        _service = service;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var stocks = await _service.GetAllStocksWithCurrentPriceAsync();
        return Ok(stocks);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] Stock stock)
    {
        await _service.AddStockAsync(stock);
        return CreatedAtAction(nameof(GetAll), new { id = stock.Id }, stock);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(Guid id, [FromBody] Stock stock)
    {
        stock.Id = id;
        await _service.UpdateStockAsync(stock);
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        await _service.DeleteStockAsync(id);
        return NoContent();
    }

    [HttpGet("search")]
    public async Task<IActionResult> Search([FromQuery] string q)
    {
        if (string.IsNullOrWhiteSpace(q)) return Ok(new List<StockSearchResult>());
        var results = await _service.SearchStocksAsync(q);
        return Ok(results);
    }
}
