using System;

namespace FinanceBudget.Application.Models;

public class FinancialItem
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public decimal Value { get; set; } // Value in CAD
    public TransactionType TransactionType { get; set; } // Asset or Liability
    public ItemType ItemType { get; set; } // Sub-type
}
