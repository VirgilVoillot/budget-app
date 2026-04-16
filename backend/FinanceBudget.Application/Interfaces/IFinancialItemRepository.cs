using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using FinanceBudget.Application.Models;

namespace FinanceBudget.Application.Interfaces;

public interface IFinancialItemRepository
{
    Task<IEnumerable<FinancialItem>> GetAllAsync();
    Task<FinancialItem?> GetByIdAsync(Guid id);
    Task AddAsync(FinancialItem item);
    Task UpdateAsync(FinancialItem item);
    Task DeleteAsync(Guid id);
}
