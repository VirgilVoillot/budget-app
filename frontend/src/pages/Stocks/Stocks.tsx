import React, { useState, useEffect, useRef } from 'react';
import { Search, Plus, X, List, TrendingUp, Info } from 'lucide-react';
import { stockService } from '../../services/stockService';
import { Stock, StockSearchResult } from '../../types';


export const Stocks = () => {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<StockSearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedStock, setSelectedStock] = useState<StockSearchResult | null>(null);
  
  // Form state
  const [quantity, setQuantity] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');
  
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    fetchStocks();
  }, []);

  const fetchStocks = async () => {
    try {
      setLoading(true);
      const data = await stockService.getStocks();
      setStocks(data);
    } catch (error) {
      console.error('Error fetching stocks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);

    searchTimeoutRef.current = setTimeout(async () => {
      setIsSearching(true);
      try {
        const data = await stockService.searchStocks(query);
        setSearchResults(data);
      } catch (error) {
        console.error('Error searching stocks:', error);
      } finally {
        setIsSearching(false);
      }
    }, 500);
  };

  const handleAddStock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStock) return;

    try {
      setLoading(true);
      const payload = {
        ticker: selectedStock.symbol,
        name: selectedStock.name,
        quantity: parseFloat(quantity),
        averagePurchasePrice: parseFloat(purchasePrice)
      };
      
      await stockService.addStock(payload);
      
      // Reset form and close modal
      setIsModalOpen(false);
      setSelectedStock(null);
      setSearchQuery('');
      setSearchResults([]);
      setQuantity('');
      setPurchasePrice('');
      
      // Refresh list
      fetchStocks();
    } catch (error) {
      console.error('Error adding stock:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('fr-CA', { style: 'currency', currency: 'CAD' }).format(value);
  }

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Suivi des actions</h2>
          <p className="text-muted-foreground mt-1 text-lg">Centralisez vos investissements (TSX, S&P500) pour suivre leur performance.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/90 px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-primary/20 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Plus className="h-5 w-5" />
          Ajouter une action
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-2">
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <p className="text-sm font-medium text-muted-foreground">Valeur Globale</p>
          <p className="text-2xl font-bold mt-2">
            {formatCurrency(stocks.reduce((acc, s) => acc + s.totalValue, 0))}
          </p>
          <div className="flex items-center gap-1 mt-2 text-emerald-500 text-sm font-medium">
            <TrendingUp className="h-4 w-4" />
            <span>+12.4% ce mois</span>
          </div>
        </div>
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <p className="text-sm font-medium text-muted-foreground">Nombre de positions</p>
          <p className="text-2xl font-bold mt-2">{stocks.length}</p>
        </div>
      </div>

      <div className="rounded-2xl border bg-card text-card-foreground shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground border-b uppercase text-[10px] tracking-wider font-bold">
              <tr>
                <th className="px-6 py-4">Ticker & Nom</th>
                <th className="px-6 py-4">Quantité</th>
                <th className="px-6 py-4 text-right">Prix d'achat</th>
                <th className="px-6 py-4 text-right">Prix actuel</th>
                <th className="px-6 py-4 text-right">Valeur totale</th>
                <th className="px-6 py-4 text-right">Gain/Perte</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading && stocks.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                    Chargement de vos données...
                  </td>
                </tr>
              ) : stocks.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                    Vous n'avez pas encore d'actions. Cliquez sur "Ajouter une action" pour commencer.
                  </td>
                </tr>
              ) : (
                stocks.map((stock) => {
                  const gain = stock.totalValue - (stock.quantity * stock.averagePurchasePrice);
                  const gainPercent = (gain / (stock.quantity * stock.averagePurchasePrice)) * 100;
                  
                  return (
                    <tr key={stock.id} className="hover:bg-muted/30 transition-colors group">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-bold text-base">{stock.ticker}</p>
                          <p className="text-xs text-muted-foreground truncate max-w-[150px]">{stock.name}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium">{stock.quantity}</td>
                      <td className="px-6 py-4 text-right tabular-nums">{formatCurrency(stock.averagePurchasePrice)}</td>
                      <td className="px-6 py-4 text-right tabular-nums font-medium">{formatCurrency(stock.currentPrice)}</td>
                      <td className="px-6 py-4 text-right font-bold tabular-nums text-primary">{formatCurrency(stock.totalValue)}</td>
                      <td className={`px-6 py-4 text-right tabular-nums font-bold ${gain >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                        <div className="flex flex-col items-end">
                          <span>{gain >= 0 ? '+' : ''}{formatCurrency(gain)}</span>
                          <span className="text-[10px] font-medium opacity-80">{gain >= 0 ? '+' : ''}{gainPercent.toFixed(2)}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal / Dialog for Adding Stock */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-card w-full max-w-lg rounded-2xl border shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-xl font-bold">Ajouter une nouvelle action</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-full hover:bg-muted"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <form onSubmit={handleAddStock} className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Rechercher une action</label>
                <div className="relative">
                  <div className="absolute left-3 top-3 text-muted-foreground">
                    <Search className="h-5 w-5" />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    placeholder="AAPL, MSFT, TD.TO, VOO..."
                    className="w-full bg-background border rounded-xl py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                  />
                  
                  {isSearching && (
                    <div className="absolute right-3 top-3">
                      <div className="animate-spin h-5 w-5 border-2 border-primary border-t-transparent rounded-full"></div>
                    </div>
                  )}

                  {(searchResults.length > 0 || isSearching) && !selectedStock && (
                    <div className="absolute top-full left-0 w-full mt-2 bg-card border rounded-xl shadow-xl z-10 max-h-64 overflow-y-auto overflow-x-hidden">
                      {searchResults.map((result) => (
                        <button
                          key={result.symbol}
                          type="button"
                          onClick={() => {
                            setSelectedStock(result);
                            setSearchQuery(`${result.symbol} - ${result.name}`);
                          }}
                          className="w-full text-left p-3 hover:bg-muted flex justify-between items-center transition-colors border-b last:border-0"
                        >
                          <div>
                            <span className="font-bold text-primary">{result.symbol}</span>
                            <span className="ml-2 text-xs text-muted-foreground truncate inline-block max-w-[200px]">{result.name}</span>
                          </div>
                          <span className="text-[10px] bg-muted px-2 py-1 rounded text-muted-foreground font-bold">{result.exchange}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {selectedStock && (
                    <div className="flex items-center gap-2 mt-2 p-2 bg-primary/5 rounded-lg border border-primary/10">
                        <Info className="h-4 w-4 text-primary" />
                        <span className="text-xs font-medium text-primary">Sélectionné: {selectedStock.name} ({selectedStock.symbol})</span>
                        <button 
                            type="button" 
                            onClick={() => setSelectedStock(null)}
                            className="ml-auto text-muted-foreground hover:text-primary"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Quantité</label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="0.00"
                    className="w-full bg-background border rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Prix d'achat unitaire</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3 text-muted-foreground text-sm">$</span>
                    <input
                        type="number"
                        step="any"
                        required
                        value={purchasePrice}
                        onChange={(e) => setPurchasePrice(e.target.value)}
                        placeholder="0.00"
                        className="w-full bg-background border rounded-xl py-3 pl-8 pr-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 bg-muted text-muted-foreground hover:bg-muted/80 font-bold py-3 rounded-xl transition-all"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={!selectedStock || loading}
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-bold py-3 rounded-xl shadow-lg shadow-primary/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Ajout en cours...' : 'Ajouter au portefeuille'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
