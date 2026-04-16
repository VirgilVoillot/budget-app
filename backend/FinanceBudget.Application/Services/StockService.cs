using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using FinanceBudget.Application.Models;
using FinanceBudget.Application.Interfaces;

namespace FinanceBudget.Application.Services;

public class StockDto
{
    public Guid Id { get; set; }
    public string Ticker { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public decimal Quantity { get; set; }
    public decimal AveragePurchasePrice { get; set; }
    public decimal CurrentPrice { get; set; }
    public decimal TotalValue => Quantity * CurrentPrice;
}

public interface IStockService
{
    Task<IEnumerable<StockDto>> GetAllStocksWithCurrentPriceAsync();
    Task<Stock?> GetStockByIdAsync(Guid id);
    Task AddStockAsync(Stock stock);
    Task UpdateStockAsync(Stock stock);
    Task DeleteStockAsync(Guid id);
    Task<IEnumerable<StockSearchResult>> SearchStocksAsync(string query);
}

public class StockService : IStockService
{
    private readonly IStockRepository _repository;
    private readonly IStockInfoService _stockInfoService;

    public StockService(IStockRepository repository, IStockInfoService stockInfoService)
    {
        _repository = repository;
        _stockInfoService = stockInfoService;
    }

    public async Task<IEnumerable<StockDto>> GetAllStocksWithCurrentPriceAsync()
    {
        var stocks = await _repository.GetAllAsync();
        var dtos = new List<StockDto>();

        foreach (var stock in stocks)
        {
            var price = await _stockInfoService.GetCurrentPriceAsync(stock.Ticker);
            dtos.Add(new StockDto
            {
                Id = stock.Id,
                Ticker = stock.Ticker,
                Name = stock.Name,
                Quantity = stock.Quantity,
                AveragePurchasePrice = stock.AveragePurchasePrice,
                CurrentPrice = price
            });
        }
        return dtos;
    }

    public Task<Stock?> GetStockByIdAsync(Guid id) => _repository.GetByIdAsync(id);
    public Task AddStockAsync(Stock stock) => _repository.AddAsync(stock);
    public Task UpdateStockAsync(Stock stock) => _repository.UpdateAsync(stock);
    public Task DeleteStockAsync(Guid id) => _repository.DeleteAsync(id);
    public Task<IEnumerable<StockSearchResult>> SearchStocksAsync(string query) => _stockInfoService.SearchStocksAsync(query);
}
