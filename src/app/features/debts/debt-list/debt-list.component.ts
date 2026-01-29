import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DebtStore } from '../../../core/store/debt.store';

@Component({
  selector: 'app-debt-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="space-y-6">

      <div class="flex items-center justify-between">
        <h2 class="text-2xl font-bold text-white">Mis Deudas</h2>
        <a routerLink="add" class="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-blue-900/40">
          + Agregar Nueva
        </a>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (debt of store.debts(); track debt.id) {
          <div class="bg-slate-800 rounded-2xl p-6 border border-slate-700 hover:border-slate-600 transition-all shadow-lg group">

            <div class="flex justify-between items-start mb-4">
              <div>
                <h3 class="text-lg font-bold text-white">{{ debt.name }}</h3>
                <p class="text-slate-400 text-sm">{{ debt.bank }}</p>
              </div>
              <div class="bg-slate-700 px-2 py-1 rounded text-xs text-slate-300 uppercase font-medium tracking-wider">
                {{ debt.currency }}
              </div>
            </div>

            <div class="mb-4">
               <p class="text-slate-400 text-xs mb-1">Deuda Total</p>
               <p class="text-2xl font-bold text-white">
                 {{ debt.totalDebt | currency:debt.currency:'symbol-narrow':'1.0-0' }}
               </p>
            </div>

            @if (debt.creditLimit && debt.creditLimit > 0) {
              <div class="mb-4">
                <div class="flex justify-between text-xs text-slate-400 mb-1">
                  <span>Uso de Crédito</span>
                  <span>{{ (debt.totalDebt / debt.creditLimit) | percent:'1.0-0' }}</span>
                </div>
                <div class="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                  <div class="h-full rounded-full transition-all"
                       [class.bg-emerald-500]="(debt.totalDebt / debt.creditLimit) < 0.3"
                       [class.bg-yellow-500]="(debt.totalDebt / debt.creditLimit) >= 0.3 && (debt.totalDebt / debt.creditLimit) < 0.7"
                       [class.bg-red-500]="(debt.totalDebt / debt.creditLimit) >= 0.7"
                       [style.width.%]="(debt.totalDebt / debt.creditLimit) * 100">
                  </div>
                </div>
              </div>
            }

            <div class="flex justify-between items-center text-xs text-slate-500 border-t border-slate-700 pt-4 mt-4">
               <div>
                  <span class="block text-slate-400 font-medium">Corte: día {{ debt.cutOffDate }}</span>
                  <span class="block">Pagar: día {{ debt.paymentDueDate }}</span>
               </div>
               <div class="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                 <a [routerLink]="['edit', debt.id]" class="text-blue-400 hover:text-blue-300 px-2 py-1 bg-blue-500/10 rounded">Editar</a>
                 <button (click)="deleteDebt(debt.id)" class="text-red-400 hover:text-red-300 px-2 py-1 bg-red-500/10 rounded">Borrar</button>
               </div>
            </div>

          </div>
        } @empty {
          <div class="col-span-full text-center py-12">
            <p class="text-slate-500">No hay deudas registradas.</p>
          </div>
        }
      </div>
    </div>
  `
})
export class DebtListComponent {
  store = inject(DebtStore);

  deleteDebt(id: string) {
    if (confirm('¿Estás seguro de eliminar esta deuda?')) {
      this.store.removeDebt(id);
    }
  }
}
