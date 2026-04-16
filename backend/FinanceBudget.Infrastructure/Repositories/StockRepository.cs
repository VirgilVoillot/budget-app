using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using FinanceBudget.Application.Interfaces;
using FinanceBudget.Application.Models;

namespace FinanceBudget.Infrastructure.Repositories;

public class StockRepository : IStockRepository
{
    private static readonly ConcurrentDictionary<Guid, Stock> _items = new();

    public Task<IEnumerable<Stock>> GetAllAsync()
    {
        return Task.FromResult(_items.Values.AsEnumerable());
    }

    public Task<Stock?> GetByIdAsync(Guid id)
    {
        _items.TryGetValue(id, out var item);
        return Task.FromResult(item);
    }

    public Task AddAsync(Stock stock)
    {
        if (stock.Id == Guid.Empty)
        {
            stock.Id = Guid.NewGuid();
        }
        _items.TryAdd(stock.Id, stock);
        return Task.CompletedTask;
    }

    public Task UpdateAsync(Stock stock)
    {
        _items.AddOrUpdate(stock.Id, stock, (_, existingItem) => stock);
        return Task.CompletedTask;
    }

    public Task DeleteAsync(Guid id)
    {
        _items.TryRemove(id, out _);
        return Task.CompletedTask;
    }
}
