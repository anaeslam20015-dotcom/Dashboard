import { Component, computed, inject, signal } from '@angular/core';
import { MarketService } from './core/market-service';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ColDef } from 'ag-grid-community';
import { CurrencyRateRow, MarketResponse } from './core/market-interface';
import { AgGridAngular } from 'ag-grid-angular';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { DatePipe, DecimalPipe } from '@angular/common';
import { InputNumberModule } from 'primeng/inputnumber';
import { LabelModule } from 'primeng/label';
import { SelectModule } from 'primeng/select';

@Component({
  imports: [
    ProgressSpinnerModule,
    AgGridAngular,
    FormsModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule,
    DecimalPipe,
    DatePipe,
    InputNumberModule,
    LabelModule,
    SelectModule,
  ],
  selector: 'app-markets',
  styleUrl: './markets.css',
  templateUrl: './markets.html',
})
export class Markets {
  marketService = inject(MarketService);
  isLoading = signal<boolean>(true);
  errorMessage = signal<string>('');
  searchText = signal<string>('');
  swap = signal<boolean>(true);

  rowData = signal<CurrencyRateRow[]>([]);

  amount = signal<number>(1);
  fromCurrency = signal<any>('USD');
  toCurrency = signal<any>('EGP');

  ngOnInit(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.marketService.getMarkets().subscribe({
      next: () => {
        this.rowData.set(this.marketService.ratesList());
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('connection error occurred.');
        this.isLoading.set(false);
      },
    });
  }

  defaultColDef: ColDef<CurrencyRateRow> = {
    flex: 1,
    sortable: true,
    resizable: true,
    editable: false,
  };

  columnDefs: ColDef<CurrencyRateRow>[] = [
    {
      headerName: '#',
      width: 70,
      maxWidth: 70,
      valueGetter: (params) => (params.node?.rowIndex ?? -1) + 1,
    },
    {
      field: 'name',
      headerName: 'Currency',
      flex: 2,
      cellRenderer: (params: any) => {
        if (!params.data) return '';
        return `
          <div style="display: flex; align-items: center; gap: 10px; height: 100%;">
            <img
              src="${params.data.flagUrl}"
              alt="${params.data.code}"
              onerror="this.style.display='none'"
              style="width: 24px; height: 18px; object-fit: cover; border-radius: 3px; box-shadow: 0 1px 3px rgba(0,0,0,0.12);"
            />
            <span style="font-weight: 600; color: #010101;">${params.value}</span>
          </div>
        `;
      },
    },
    {
      field: 'code',
      headerName: 'Code',
      cellStyle: {
        color: '#0a0a0a',
        fontWeight: '600',
      },
    },
    {
      field: 'rate',
      headerName: 'Rate (1 USD)',
      valueFormatter: (params) => (params.value != null ? params.value.toFixed(4) : ''),
      cellStyle: {
        color: '#0a0a0a',
        fontWeight: '600',
      },
    },
    {
      field: 'valueFor100',
      headerName: '100 USD Value',
      valueFormatter: (params) => (params.value != null ? params.value.toFixed(2) : ''),
      cellStyle: {
        color: '#0a0a0a',
        fontWeight: '600',
      },
    },
  ];

  unitRate = computed<number>(() => {
    const rates = this.marketService.market()?.rates;
    if (!rates) return 0;
    const fromRate = rates[this.fromCurrency()] ?? 1;
    const toRate = rates[this.toCurrency()] ?? 1;
    return fromRate > 0 ? (this.amount() * toRate) / fromRate : 0;
  });

  swapCurrencies(): void {
    const currentFrom = this.fromCurrency();
    this.fromCurrency.set(this.toCurrency());
    this.toCurrency.set(currentFrom);
    this.swap.set(!this.swap());
  }
}
