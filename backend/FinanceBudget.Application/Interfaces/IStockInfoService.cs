using System.Collections.Generic;
using System.Threading.Tasks;
using FinanceBudget.Application.Models;

namespace FinanceBudget.Application.Interfaces;

public interface IStockInfoService
{
    Task<decimal> GetCurrentPriceAsync(string ticker);
    Task<IEnumerable<StockSearchResult>> SearchStocksAsync(string query);
}
