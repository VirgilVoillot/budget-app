using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using FinanceBudget.Application.Models;
using FinanceBudget.Application.Interfaces;

namespace FinanceBudget.Application.Services;

public interface IFinancialItemService
{
    Task<IEnumerable<FinancialItem>> GetAllItemsAsync();
    Task<FinancialItem?> GetItemByIdAsync(Guid id);
    Task AddItemAsync(FinancialItem item);
    Task UpdateItemAsync(FinancialItem item);
    Task DeleteItemAsync(Guid id);
}

public class FinancialItemService : IFinancialItemService
{
    private readonly IFinancialItemRepository _repository;

    public FinancialItemService(IFinancialItemRepository repository)
    {
        _repository = repository;
    }

    public Task<IEnumerable<FinancialItem>> GetAllItemsAsync() => _repository.GetAllAsync();
    public Task<FinancialItem?> GetItemByIdAsync(Guid id) => _repository.GetByIdAsync(id);
    public Task AddItemAsync(FinancialItem item) => _repository.AddAsync(item);
    public Task UpdateItemAsync(FinancialItem item) => _repository.UpdateAsync(item);
    public Task DeleteItemAsync(Guid id) => _repository.DeleteAsync(id);
}
