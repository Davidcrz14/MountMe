import { TestBed } from '@angular/core/testing';
import { FinancialCalculationService } from './financial-calculation.service';
import { Debt } from '../models/debt.model';

describe('FinancialCalculationService', () => {
    let service: FinancialCalculationService;

    const mockDebts: Debt[] = [
        {
            id: '1',
            name: 'Card A',
            bank: 'Bank 1',
            type: 'credit-card',
            totalDebt: 5000,
            creditLimit: 10000,
            cutOffDate: 5,
            paymentDueDate: 25,
            currency: 'MXN',
            updatedAt: '2023-01-01'
        },
        {
            id: '2',
            name: 'Card B',
            bank: 'Bank 2',
            type: 'credit-card',
            totalDebt: 2000,
            creditLimit: 5000,
            cutOffDate: 10,
            paymentDueDate: 15, // Earlier date
            currency: 'MXN',
            updatedAt: '2023-01-01'
        }
    ];

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(FinancialCalculationService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    describe('calculateSummary', () => {
        it('should correctly sum total debt', () => {
            const summary = service.calculateSummary(mockDebts);
            expect(summary.totalDebt).toBe(7000);
        });

        it('should correctly sum total limit', () => {
            const summary = service.calculateSummary(mockDebts);
            expect(summary.totalLimit).toBe(15000);
        });

        it('should correctly calculate usage percentage', () => {
            const summary = service.calculateSummary(mockDebts);
            // 7000 / 15000 = 0.4666...
            expect(summary.usagePercentage).toBeCloseTo(46.66, 1);
        });

        it('should handle zero limit to avoid NaN', () => {
            const zeroLimitDebt: Debt = { ...mockDebts[0], creditLimit: 0, totalDebt: 1000 };
            const summary = service.calculateSummary([zeroLimitDebt]);
            expect(summary.usagePercentage).toBe(0);
        });
    });
});
