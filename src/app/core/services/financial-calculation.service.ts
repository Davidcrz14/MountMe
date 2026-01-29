import { Injectable } from '@angular/core';
import { Debt, SummaryStats } from '../models/debt.model';

@Injectable({
    providedIn: 'root'
})
export class FinancialCalculationService {

    /**
     * Calculates summary statistics from a list of debts
     */
    calculateSummary(debts: Debt[]): SummaryStats {
        const totalDebt = debts.reduce((sum, debt) => sum + debt.totalDebt, 0);
        const totalLimit = debts.reduce((sum, debt) => sum + (debt.creditLimit || 0), 0);

        // Avoid division by zero
        const usagePercentage = totalLimit > 0 ? (totalDebt / totalLimit) * 100 : 0;

        // Find nearest payment due date
        const nextPaymentDue = this.findNearestPaymentDate(debts);

        return {
            totalDebt,
            totalLimit,
            usagePercentage,
            nextPaymentDue
        };
    }

    /**
     * Determine the next immediate payment date from the list
     */
    private findNearestPaymentDate(debts: Debt[]): string | null {
        if (debts.length === 0) return null;

        const today = new Date();
        const currentDay = today.getDate();

        // Simplification: We assume paymentDueDate is just a day of month.
        // In a real app, we'd need to handle month rollover more robustly.
        // For this MVP, we look for the next occurrence of that day.

        let nearestDate: Date | null = null;
        let minDiff = Infinity;

        debts.forEach(debt => {
            // Create a date object for this debt's payment status
            // If due day >= current day, it's this month. Else, next month.
            let targetMonth = today.getMonth();
            let targetYear = today.getFullYear();

            if (debt.paymentDueDate < currentDay) {
                targetMonth++;
                if (targetMonth > 11) {
                    targetMonth = 0;
                    targetYear++;
                }
            }

            const due = new Date(targetYear, targetMonth, debt.paymentDueDate);
            const diff = due.getTime() - today.getTime();

            // We want the smallest positive difference (or zero)
            if (diff >= 0 && diff < minDiff) {
                minDiff = diff;
                nearestDate = due;
            }
        });

        return nearestDate ? (nearestDate as Date).toISOString() : null;
    }

    /**
     * Calculate status of a specific debt payment date relative to today
     * @returns 'ok' | 'soon' | 'overdue'
     */
    getPaymentStatus(paymentDay: number): 'ok' | 'soon' | 'overdue' {
        const today = new Date();
        const currentDay = today.getDate();

        // Very simple logic for MVP:
        // If within 3 days before -> soon
        // If passed -> overdue (assuming we track 'paid' status elsewhere, but model doesn't have it yet.
        // For now, this just warns if we are close to the date).

        // Refinement: Ideally we need to know if it was PAID.
        // Since the model doesn't track specific monthly payments yet,
        // we will just indicate proximity.

        const diff = paymentDay - currentDay;

        if (diff < 0) return 'overdue'; // passed in this month, assumes not paid? (Ambiguous without transaction history)
        if (diff <= 3) return 'soon';
        return 'ok';
    }
}
