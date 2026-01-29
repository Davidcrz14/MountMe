import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DebtStore } from '../../core/store/debt.store';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="space-y-8">

      <!-- Header Section -->
      <section>
        <h2 class="text-3xl font-bold text-white mb-2">Resumen Financiero</h2>
        <p class="text-slate-400">Estado actual de tus deudas y créditos.</p>
      </section>

      <!-- Summary Cards Grid -->
      <section class="grid grid-cols-1 md:grid-cols-3 gap-6">

        <!-- Total Debt Card -->
        <div class="p-6 rounded-2xl bg-slate-800 border border-slate-700 shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden group">
          <div class="absolute -right-4 -top-4 w-24 h-24 bg-red-500/10 rounded-full group-hover:bg-red-500/20 transition-colors"></div>
          <p class="text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">Total Deuda</p>
          <div class="text-3xl font-bold text-white">
            {{ store.summary().totalDebt | currency:'MXN':'symbol-narrow':'1.0-0' }}
          </div>
          <div class="mt-4 text-xs text-slate-500">
            En {{ store.debts().length }} cuenta(s)
          </div>
        </div>

        <!-- Available Credit Card -->
        <div class="p-6 rounded-2xl bg-slate-800 border border-slate-700 shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden group">
           <div class="absolute -right-4 -top-4 w-24 h-24 bg-emerald-500/10 rounded-full group-hover:bg-emerald-500/20 transition-colors"></div>
          <p class="text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">Uso de Crédito</p>
          <div class="text-3xl font-bold text-white flex items-end gap-2">
            {{ store.summary().usagePercentage | number:'1.1-1' }}%
            <span class="text-sm font-normal text-slate-500 mb-1">utilizado</span>
          </div>
          <div class="w-full bg-slate-700 h-2 mt-4 rounded-full overflow-hidden">
             <div class="bg-gradient-to-r from-emerald-400 to-teal-500 h-full transition-all duration-500"
                  [style.width.%]="store.summary().usagePercentage"></div>
          </div>
        </div>

        <!-- Next Payment Card -->
        <div class="p-6 rounded-2xl bg-slate-800 border border-slate-700 shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden group">
           <div class="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/10 rounded-full group-hover:bg-blue-500/20 transition-colors"></div>
          <p class="text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">Próximo Pago</p>
          @if (store.summary().nextPaymentDue; as nextDue) {
             <div class="text-3xl font-bold text-white">
              {{ nextDue | date:'d MMM' }}
            </div>
            <div class="mt-4 text-xs text-blue-400 font-medium">
              No olvides pagar a tiempo
            </div>
          } @else {
             <div class="text-2xl font-bold text-slate-500">
              —
            </div>
            <div class="mt-4 text-xs text-slate-500">
              Sin pagos próximos
            </div>
          }
        </div>

      </section>

      <!-- Empty State or List Placeholder (Will be Feature 2) -->
      @if (store.debts().length === 0) {
        <div class="text-center py-12 px-4 rounded-3xl bg-slate-800/50 border border-dashed border-slate-700">
          <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-800 mb-4">
            <span class="text-3xl">💳</span>
          </div>
          <h3 class="text-xl font-medium text-white mb-2">Aún no has agregado deudas</h3>
          <p class="text-slate-400 max-w-md mx-auto mb-6">Comienza registrando tus tarjetas de crédito o préstamos para visualizar tu estado financiero.</p>
          <button (click)="navigateToAdd()" class="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-colors shadow-lg shadow-blue-900/20">
            Agregar primera deuda
          </button>
        </div>
      }
    </div>
  `
})
export class DashboardComponent {
    store = inject(DebtStore);
    private router = inject(Router);

    navigateToAdd() {
        this.router.navigate(['/debts/add']);
    }
}
