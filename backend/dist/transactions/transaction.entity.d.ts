export declare enum TransactionType {
    INCOME = "income",
    EXPENSE = "expense"
}
export declare class Transaction {
    id: number;
    description: string;
    amount: number;
    type: TransactionType;
    category: string;
    createdAt: Date;
}
