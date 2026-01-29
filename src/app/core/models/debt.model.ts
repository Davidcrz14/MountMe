export type Currency = 'MXN' | 'USD';
export type DebtType = 'credit-card' | 'loan' | 'other';

export interface Debt {
    id: string;
    name: string;
    bank: string;
    type: DebtType;
    totalDebt: number;
    creditLimit?: number;
    cutOffDate: number; // Day of month (1-31)
    paymentDueDate: number; // Day of month (1-31)
    interestRate?: number; // Annual percentage
    minimumPayment?: number;
    noInterestPayment?: number;
    currency: Currency;
    color?: string; // For UI customization
    updatedAt: string; // ISO Date string
}

export interface SummaryStats {
    totalDebt: number;
    totalLimit: number;
    usagePercentage: number;
    nextPaymentDue: string | null; // ISO Date string
}
