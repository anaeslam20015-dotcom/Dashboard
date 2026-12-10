import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CryptoService } from './core/crypto-service';
import { CryptoCoin } from './core/crypto.interface';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { CurrencyPipe, DecimalPipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';

@Component({
  imports: [
    AgGridAngular,
    ProgressSpinnerModule,
    UpperCasePipe,
    DecimalPipe,
    CurrencyPipe,
    FormsModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule,
  ],
  selector: 'app-crypto',
  styleUrl: './crypto.css',
  templateUrl: './crypto.html',
})
export class Crypto implements OnInit {
  private cryptoService = inject(CryptoService);

  rowData = this.cryptoService.coins;
  isLoading = signal<boolean>(true);
  errorMessage = signal<string>('');
  searchText = signal<string>('');

  ngOnInit(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.cryptoService.getCrypto().subscribe({
      next: () => {
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('connection error occurred.');
        this.isLoading.set(false);
      },
    });
  }

  defaultColDef: ColDef = {
    sortable: true,
    resizable: true,
    editable: false,
  };

  colDefs: ColDef<CryptoCoin>[] = [
    { field: 'market_cap_rank', headerName: '#', maxWidth: 70 },
    {
      field: 'name',
      headerName: 'Coin',
      maxWidth: 170,
      width: 220,
      cellRenderer: (params: any) => {
        const coin: CryptoCoin = params.data;
        if (!coin) return '';
        return `
          <div style="display: flex; align-items: center; gap: 10px;">
            <img src="${coin.image}" alt="${coin.name}" style="width: 24px; height: 24px; border-radius: 50%;" />
            <strong>${coin.name}</strong>
            <span style="color: #64748b; font-size: 12px;">${coin.symbol.toUpperCase()}</span>
          </div>
        `;
      },
    },
    {
      field: 'current_price',
      headerName: 'Price',
      maxWidth: 90,
      width: 120,
      valueFormatter: (p) =>
        `$${p.value?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      cellStyle: {
        color: '#0a0a0a',
        fontWeight: '500',
      },
    },
    {
      field: 'price_change_percentage_24h',
      headerName: '24h Change',
      maxWidth: 100,
      width: 140,
      valueFormatter: (p) => `${p.value >= 0 ? '▲ +' : '▼ '}${p.value?.toFixed(2)}%`,
      cellStyle: (p) => ({
        color: (p.value ?? 0) >= 0 ? '#10b981' : '#ef4444',
        fontWeight: '600',
      }),
    },
    {
      field: 'market_cap',
      headerName: 'Market Cap',
      maxWidth: 100,
      width: 140,
      valueFormatter: (p) => `$${(p.value / 1e9).toFixed(2)}B`,
      cellStyle: {
        color: '#0a0a0a',
        fontWeight: '500',
      },
    },
    {
      field: 'total_volume',
      headerName: 'Volume (24h)',
      maxWidth: 110,
      width: 150,
      valueFormatter: (p) => `$${(p.value / 1e9).toFixed(2)}B`,
      cellStyle: {
        color: '#0a0a0a',
        fontWeight: '500',
      },
    },
    {
      headerName: 'Vol / MCap',
      maxWidth: 110,
      width: 140,
      valueGetter: (params) => {
        const coin = params.data;
        if (!coin || !coin.market_cap) return 0;
        return (coin.total_volume / coin.market_cap) * 100;
      },
      valueFormatter: (params) => `${params.value.toFixed(2)}%`,
      cellStyle: (params) => {
        const value = params.value;
        if (value >= 10) {
          return {
            color: '#22c55e',
            fontWeight: '600',
          };
        }
        if (value >= 5) {
          return {
            color: '#f59e0b',
            fontWeight: '600',
          };
        }
        return {
          color: '#ef4444',
          fontWeight: '600',
        };
      },
    },

    {
      headerName: 'Last 7 Days',
      field: 'sparkline_in_7d',
      minWidth: 150,
      flex: 1,
      cellRenderer: (params: any) => {
        const prices: number[] = params.data?.sparkline_in_7d?.price;
        if (!prices || prices.length === 0) return '';
        const min = Math.min(...prices);
        const max = Math.max(...prices);
        const range = max - min || 1;
        const points = prices
          .map((price, index) => {
            const x = (index / (prices.length - 1)) * 100;
            const y = 30 - ((price - min) / range) * 25;
            return `${x},${y}`;
          })
          .join(' ');
        const color = prices[prices.length - 1] >= prices[0] ? '#16a34a' : '#dc2626';
        return `
      <svg width="120" height="35" viewBox="0 0 100 35">
        <polyline
          points="${points}"
          fill="none"
          stroke="${color}"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    `;
      },
    },
  ];

  TopGainer = computed(() => {
    const coins = this.rowData();
    if (coins.length === 0) return null;
    return coins.reduce((max, current) => {
      return current.price_change_percentage_24h > max.price_change_percentage_24h ? current : max;
    });
  });

  TopLoser = computed(() => {
    const coins = this.rowData();
    if (coins.length === 0) return null;
    return coins.reduce((max, current) => {
      return current.price_change_percentage_24h < max.price_change_percentage_24h ? current : max;
    });
  });

  TotalVolume = computed(() => {
    const coins = this.rowData();
    if (coins.length === 0) return null;
    return coins.reduce((max, current) => {
      return max + current.total_volume;
    }, 0);
  });
}
