using FinanceBudget.Application.Interfaces;
using FinanceBudget.Application.Services;
using FinanceBudget.Infrastructure.Repositories;
using FinanceBudget.Infrastructure.Services;
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddHttpClient();

// Inject Repositories
builder.Services.AddSingleton<IFinancialItemRepository, FinancialItemRepository>();
builder.Services.AddSingleton<IStockRepository, StockRepository>();

// Inject Services
builder.Services.AddSingleton<IStockInfoService, YahooFinanceStockInfoService>();
builder.Services.AddSingleton<IFinancialItemService, FinancialItemService>();
builder.Services.AddSingleton<IStockService, StockService>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader();
    });
});

var app = builder.Build();

app.UseSwagger();
app.UseSwaggerUI();
app.UseCors("AllowAll");

app.UseAuthorization();
app.MapControllers();

app.Run();
