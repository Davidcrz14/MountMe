import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Debt, SummaryStats } from '../models/debt.model';
import { StorageService } from '../services/storage.service';
import { FinancialCalculationService } from '../services/financial-calculation.service';

@Injectable({
    providedIn: 'root'
})
export class DebtStore {
    private storage = inject(StorageService);
    private calculator = inject(FinancialCalculationService);
    private readonly STORAGE_KEY = 'debts';

    // State Signals
    private _debts = signal<Debt[]>([]);

    // Public Read-only Signals
    readonly debts = this._debts.asReadonly();

    readonly summary = computed<SummaryStats>(() =>
        this.calculator.calculateSummary(this.debts())
    );

    readonly totalDebt = computed(() => this.summary().totalDebt);

    constructor() {
        this.loadInitialData();

        // Auto-persistence effect
        // We explicitly opt-out of allowing signal writes within the effect by default,
        // but here we are just reading reading 'debts' and writing to a non-reactive storage.
        effect(() => {
            const currentDebts = this.debts();
            this.storage.setItem(this.STORAGE_KEY, currentDebts);
        });
    }

    private loadInitialData(): void {
        const saved = this.storage.getItem<Debt[]>(this.STORAGE_KEY);
        if (saved) {
            this._debts.set(saved);
        }
    }

    // Actions

    addDebt(debt: Omit<Debt, 'id' | 'updatedAt'>): void {
        const newDebt: Debt = {
            ...debt,
            id: crypto.randomUUID(),
            updatedAt: new Date().toISOString()
        };

        this._debts.update(current => [...current, newDebt]);
    }

    updateDebt(id: string, updates: Partial<Omit<Debt, 'id' | 'updatedAt'>>): void {
        this._debts.update(current =>
            current.map(d => d.id === id
                ? { ...d, ...updates, updatedAt: new Date().toISOString() }
                : d
            )
        );
    }

    removeDebt(id: string): void {
        this._debts.update(current => current.filter(d => d.id !== id));
    }
}
