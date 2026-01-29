import { Component, inject, input, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { DebtStore } from '../../../core/store/debt.store';
import { Debt, DebtType, Currency } from '../../../core/models/debt.model';

@Component({
  selector: 'app-debt-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="max-w-2xl mx-auto">
      <div class="mb-6 flex items-center justify-between">
        <h2 class="text-2xl font-bold text-white">{{ isEditMode() ? 'Editar' : 'Nueva' }} Deuda</h2>
        <button (click)="cancel()" class="text-slate-400 hover:text-white transition-colors">
          Cancelar
        </button>
      </div>

      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-6 bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-xl">

        <!-- Name & Bank -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="space-y-2">
            <label class="block text-sm font-medium text-slate-300">Nombre de la Deuda</label>
            <input type="text" formControlName="name" placeholder="Ej. Tarjeta Oro"
                   class="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                   [class.border-red-500]="isInvalid('name')">
            @if (isInvalid('name')) {
              <p class="text-red-400 text-xs">Requerido (min 3 caracteres)</p>
            }
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium text-slate-300">Banco / Entidad</label>
            <input type="text" formControlName="bank" placeholder="Ej. BBVA"
                   class="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                   [class.border-red-500]="isInvalid('bank')">
          </div>
        </div>

        <!-- Type & Currency -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="space-y-2">
            <label class="block text-sm font-medium text-slate-300">Tipo</label>
            <select formControlName="type"
                    class="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all">
              <option value="credit-card">Tarjeta de Crédito</option>
              <option value="loan">Préstamo Personal</option>
              <option value="other">Otro</option>
            </select>
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium text-slate-300">Moneda</label>
            <select formControlName="currency"
                    class="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all">
              <option value="MXN">Pesos (MXN)</option>
              <option value="USD">Dólares (USD)</option>
            </select>
          </div>
        </div>

        <!-- Amounts -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="space-y-2">
            <label class="block text-sm font-medium text-slate-300">Deuda Total Actual</label>
            <div class="relative">
              <span class="absolute left-4 top-3 text-slate-500">$</span>
              <input type="number" formControlName="totalDebt" placeholder="0.00"
                     class="w-full bg-slate-900 border border-slate-700 rounded-lg pl-8 pr-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                     [class.border-red-500]="isInvalid('totalDebt')">
            </div>
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium text-slate-300">Límite de Crédito</label>
            <div class="relative">
               <span class="absolute left-4 top-3 text-slate-500">$</span>
              <input type="number" formControlName="creditLimit" placeholder="Opcional"
                     class="w-full bg-slate-900 border border-slate-700 rounded-lg pl-8 pr-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all">
            </div>
             <p class="text-xs text-slate-500">Deja vacío si no aplica (ej. préstamos fijos)</p>
          </div>
        </div>

        <!-- Dates -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div class="space-y-2">
            <label class="block text-sm font-medium text-slate-300">Día de Corte</label>
            <input type="number" formControlName="cutOffDate" min="1" max="31" placeholder="Ej. 15"
                   class="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                   [class.border-red-500]="isInvalid('cutOffDate')">
             @if (isInvalid('cutOffDate')) {
              <p class="text-red-400 text-xs">Día inválido (1-31)</p>
            }
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-medium text-slate-300">Día Límite de Pago</label>
            <input type="number" formControlName="paymentDueDate" min="1" max="31" placeholder="Ej. 5"
                   class="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                   [class.border-red-500]="isInvalid('paymentDueDate')">
             @if (isInvalid('paymentDueDate')) {
              <p class="text-red-400 text-xs">Día inválido (1-31)</p>
            }
          </div>
        </div>

        <div class="pt-4 flex gap-4">
          <button type="submit" [disabled]="form.invalid"
                  class="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-blue-900/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
            {{ isEditMode() ? 'Actualizar Deuda' : 'Guardar Deuda' }}
          </button>
        </div>

      </form>
    </div>
  `
})
export class DebtFormComponent {
  private fb = inject(FormBuilder);
  private store = inject(DebtStore);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  form: FormGroup;
  isEditMode = signal(false);
  editId: string | null = null;

  constructor() {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      bank: ['', Validators.required],
      type: ['credit-card', Validators.required],
      totalDebt: [0, [Validators.required, Validators.min(0)]],
      creditLimit: [null, [Validators.min(0)]],
      cutOffDate: [null, [Validators.required, Validators.min(1), Validators.max(31)]],
      paymentDueDate: [null, [Validators.required, Validators.min(1), Validators.max(31)]],
      currency: ['MXN', Validators.required]
    });

    // Check for edit mode
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode.set(true);
      this.editId = id;
      const debt = this.store.debts().find(d => d.id === id);
      if (debt) {
        this.form.patchValue(debt);
      } else {
        this.router.navigate(['/']);
      }
    }
  }

  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit() {
    if (this.form.valid) {
      const formValue = this.form.value;

      if (this.isEditMode() && this.editId) {
        this.store.updateDebt(this.editId, formValue);
      } else {
        this.store.addDebt(formValue);
      }

      this.router.navigate(['/']);
    }
  }

  cancel() {
    this.router.navigate(['/']);
  }
}
