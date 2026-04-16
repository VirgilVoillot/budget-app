import React, { useEffect, useState } from 'react';
import { DollarSign, Percent, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export const Dashboard = () => {
  const [data, setData] = useState({ assets: [], liabilities: [], stocks: [] });

  useEffect(() => {
    // In a real app we'd fetch from our .NET WebApi
    // axios.get('http://localhost:5000/api/FinancialItems').then(...)
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-card text-card-foreground shadow">
          <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Total des actifs</h3>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="p-6 pt-0">
            <div className="text-2xl font-bold">$45,231.89</div>
            <p className="text-xs text-muted-foreground">+20.1% depuis le mois dernier</p>
          </div>
        </div>

        <div className="rounded-xl border bg-card text-card-foreground shadow">
          <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Total des passifs</h3>
            <ArrowDownRight className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="p-6 pt-0">
            <div className="text-2xl font-bold">$12,450.00</div>
            <p className="text-xs text-muted-foreground text-destructive">-4% depuis le mois dernier</p>
          </div>
        </div>

        <div className="rounded-xl border bg-card text-card-foreground shadow">
          <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Valeur nette</h3>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="p-6 pt-0">
            <div className="text-2xl font-bold">$32,781.89</div>
            <p className="text-xs text-muted-foreground">+12% depuis le mois dernier</p>
          </div>
        </div>

        <div className="rounded-xl border bg-card text-card-foreground shadow">
          <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Actions en bourse</h3>
            <Percent className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="p-6 pt-0">
            <div className="text-2xl font-bold">$8,234.00</div>
            <p className="text-xs text-muted-foreground">+2.4% aujourd'hui</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 rounded-xl border bg-card text-card-foreground shadow">
           <div className="p-6">
             <h3 className="font-semibold leading-none tracking-tight">Vue d'ensemble</h3>
             <p className="text-sm text-muted-foreground mt-2">Graphique des actifs par type.</p>
             <div className="h-[300px] w-full mt-4 flex items-center justify-center border-dashed border-2 rounded-lg text-muted-foreground">
               [Zone pour Recharts Graphique Bar/Pie]
             </div>
           </div>
        </div>
        <div className="col-span-3 rounded-xl border bg-card text-card-foreground shadow">
           <div className="p-6">
             <h3 className="font-semibold leading-none tracking-tight">Dernières variations</h3>
             <p className="text-sm text-muted-foreground mt-2">Mouvement récent des comptes.</p>
             <div className="space-y-8 mt-6">
                <div className="flex items-center">
                  <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">Compte chèque Desjardins</p>
                    <p className="text-sm text-muted-foreground">Actif courant</p>
                  </div>
                  <div className="ml-auto font-medium">+$1,999.00</div>
                </div>
                <div className="flex items-center">
                  <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">Hypothèque RBC</p>
                    <p className="text-sm text-muted-foreground">Passif immobilier</p>
                  </div>
                  <div className="ml-auto font-medium text-destructive">-$800.00</div>
                </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};
