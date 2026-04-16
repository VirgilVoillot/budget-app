namespace FinanceBudget.Application.Models;

public enum TransactionType
{
    Asset = 0,
    Liability = 1
}

public enum ItemType
{
    // Assets
    CheckingAccount = 0,
    RealEstate = 1,
    RRSP = 2,
    TFSA = 3,
    NonRegisteredAccount = 4,
    
    // Liabilities
    Mortgage = 10,
    Debt = 11
}
