using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using FinanceBudget.Application.Models;

namespace FinanceBudget.Application.Interfaces;

public interface IStockRepository
{
    Task<IEnumerable<Stock>> GetAllAsync();
    Task<Stock?> GetByIdAsync(Guid id);
    Task AddAsync(Stock stock);
    Task UpdateAsync(Stock stock);
    Task DeleteAsync(Guid id);
}
