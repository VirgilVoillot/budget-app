import React, { useState, useEffect } from 'react';
import { Plus, X, Trash2, Wallet, Landmark, Home, PiggyBank, CreditCard, ShieldAlert } from 'lucide-react';
import { financialItemService } from '../../services/financialItemService';
import { FinancialItem, TransactionType, ItemType } from '../../types';


const ITEM_TYPE_LABELS: Record<ItemType, { label: string; icon: React.ReactNode }> = {
  [ItemType.CheckingAccount]: { label: 'Compte chèque', icon: <Landmark className="h-4 w-4" /> },
  [ItemType.RealEstate]: { label: 'Immobilier', icon: <Home className="h-4 w-4" /> },
  [ItemType.RRSP]: { label: 'REER', icon: <ShieldAlert className="h-4 w-4" /> },
  [ItemType.TFSA]: { label: 'CELI', icon: <PiggyBank className="h-4 w-4" /> },
  [ItemType.NonRegisteredAccount]: { label: 'Non-enregistré', icon: <Wallet className="h-4 w-4" /> },
  [ItemType.Mortgage]: { label: 'Hypothèque', icon: <Home className="h-4 w-4" /> },
  [ItemType.Debt]: { label: 'Dette', icon: <CreditCard className="h-4 w-4" /> },
};

export const AssetsLiabilities = () => {
  const [items, setItems] = useState<FinancialItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [value, setValue] = useState('');
  const [transactionType, setTransactionType] = useState<TransactionType>(TransactionType.Asset);
  const [itemType, setItemType] = useState<ItemType>(ItemType.CheckingAccount);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const data = await financialItemService.getItems();
      setItems(data);
    } catch (error) {
      console.error('Error fetching financial items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      const payload = {
        name,
        value: parseFloat(value),
        transactionType,
        itemType
      };
      
      await financialItemService.addItem(payload);
      
      // Reset and refresh
      setIsModalOpen(false);
      setName('');
      setValue('');
      setTransactionType(TransactionType.Asset);
      setItemType(ItemType.CheckingAccount);
      fetchItems();
    } catch (error) {
      console.error('Error adding item:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteItem = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet élément ?')) return;
    try {
      await financialItemService.deleteItem(id);
      fetchItems();
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('fr-CA', { style: 'currency', currency: 'CAD' }).format(val);
  };

  const totalAssets = items
    .filter(i => i.transactionType === TransactionType.Asset)
    .reduce((acc, i) => acc + i.value, 0);
    
  const totalLiabilities = items
    .filter(i => i.transactionType === TransactionType.Liability)
    .reduce((acc, i) => acc + i.value, 0);

  const netWorth = totalAssets - totalLiabilities;

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Actifs et Passifs</h2>
          <p className="text-muted-foreground mt-1 text-lg">Gérez votre patrimoine net et suivez l'évolution de vos comptes.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/90 px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-primary/20 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Plus className="h-5 w-5" />
          Ajouter un élément
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <p className="text-sm font-medium text-muted-foreground">Total Actifs</p>
          <p className="text-2xl font-bold mt-2 text-emerald-500">{formatCurrency(totalAssets)}</p>
        </div>
        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          <p className="text-sm font-medium text-muted-foreground">Total Passifs</p>
          <p className="text-2xl font-bold mt-2 text-rose-500">{formatCurrency(totalLiabilities)}</p>
        </div>
        <div className="rounded-2xl border bg-card p-6 shadow-sm ring-2 ring-primary/10">
          <p className="text-sm font-medium text-muted-foreground">Patrimoine Net</p>
          <p className="text-2xl font-bold mt-2">{formatCurrency(netWorth)}</p>
        </div>
      </div>

      <div className="rounded-2xl border bg-card text-card-foreground shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground border-b uppercase text-[10px] tracking-wider font-bold">
              <tr>
                <th className="px-6 py-4">Nom</th>
                <th className="px-6 py-4">Catégorie</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4 text-right">Valeur (CAD)</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading && items.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                    Chargement de vos données...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                    Aucun élément trouvé. Ajoutez votre premier actif ou passif !
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id} className="hover:bg-muted/30 transition-colors group">
                    <td className="px-6 py-4 font-bold text-base">{item.name}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {ITEM_TYPE_LABELS[item.itemType]?.icon}
                        <span>{ITEM_TYPE_LABELS[item.itemType]?.label}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                        item.transactionType === TransactionType.Asset 
                          ? 'bg-emerald-500/10 text-emerald-600' 
                          : 'bg-rose-500/10 text-rose-600'
                      }`}>
                        {item.transactionType === TransactionType.Asset ? 'Actif' : 'Passif'}
                      </span>
                    </td>
                    <td className={`px-6 py-4 text-right font-bold tabular-nums ${
                      item.transactionType === TransactionType.Asset ? 'text-foreground' : 'text-rose-500'
                    }`}>
                      {item.transactionType === TransactionType.Asset ? '' : '-'}{formatCurrency(item.value)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => handleDeleteItem(item.id)}
                        className="text-muted-foreground hover:text-rose-500 transition-colors p-2 rounded-lg hover:bg-rose-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal for Adding Item */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-card w-full max-w-lg rounded-2xl border shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-xl font-bold">Ajouter un élément</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-full hover:bg-muted"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <form onSubmit={handleAddItem} className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4 bg-muted/30 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => {
                    setTransactionType(TransactionType.Asset);
                    setItemType(ItemType.CheckingAccount);
                  }}
                  className={`py-2 px-4 rounded-lg text-sm font-bold transition-all ${
                    transactionType === TransactionType.Asset 
                      ? 'bg-card text-emerald-600 shadow-sm' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Actif
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTransactionType(TransactionType.Liability);
                    setItemType(ItemType.Mortgage);
                  }}
                  className={`py-2 px-4 rounded-lg text-sm font-bold transition-all ${
                    transactionType === TransactionType.Liability 
                      ? 'bg-card text-rose-600 shadow-sm' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Passif
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Nom de l'élément</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="ex: Compte RBC, Maison, Prêt auto..."
                    className="w-full bg-background border rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Catégorie</label>
                    <select
                      value={itemType}
                      onChange={(e) => setItemType(parseInt(e.target.value))}
                      className="w-full bg-background border rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                    >
                      {transactionType === TransactionType.Asset ? (
                        <>
                          <option value={ItemType.CheckingAccount}>Compte chèque</option>
                          <option value={ItemType.TFSA}>CELI</option>
                          <option value={ItemType.RRSP}>REER</option>
                          <option value={ItemType.NonRegisteredAccount}>Non-enregistré</option>
                          <option value={ItemType.RealEstate}>Immobilier</option>
                        </>
                      ) : (
                        <>
                          <option value={ItemType.Mortgage}>Hypothèque</option>
                          <option value={ItemType.Debt}>Dette / Crédit</option>
                        </>
                      )}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Valeur (CAD)</label>
                    <input
                      type="number"
                      step="any"
                      required
                      value={value}
                      onChange={(e) => setValue(e.target.value)}
                      placeholder="0.00"
                      className="w-full bg-background border rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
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
                  disabled={loading}
                  className={`flex-1 text-white font-bold py-3 rounded-xl shadow-lg transition-all disabled:opacity-50 ${
                    transactionType === TransactionType.Asset 
                      ? 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20' 
                      : 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/20'
                  }`}
                >
                  {loading ? 'Ajout...' : 'Confirmer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
