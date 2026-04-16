using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using FinanceBudget.Application.Interfaces;
using FinanceBudget.Application.Models;

namespace FinanceBudget.Infrastructure.Repositories;

public class FinancialItemRepository : IFinancialItemRepository
{
    private static readonly ConcurrentDictionary<Guid, FinancialItem> _items = new();

    public Task<IEnumerable<FinancialItem>> GetAllAsync()
    {
        return Task.FromResult(_items.Values.AsEnumerable());
    }

    public Task<FinancialItem?> GetByIdAsync(Guid id)
    {
        _items.TryGetValue(id, out var item);
        return Task.FromResult(item);
    }

    public Task AddAsync(FinancialItem item)
    {
        if (item.Id == Guid.Empty)
        {
            item.Id = Guid.NewGuid();
        }
        _items.TryAdd(item.Id, item);
        return Task.CompletedTask;
    }

    public Task UpdateAsync(FinancialItem item)
    {
        _items.AddOrUpdate(item.Id, item, (_, existingItem) => item);
        return Task.CompletedTask;
    }

    public Task DeleteAsync(Guid id)
    {
        _items.TryRemove(id, out _);
        return Task.CompletedTask;
    }
}
