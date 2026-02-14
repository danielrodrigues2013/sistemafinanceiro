import { TransactionType } from './transaction.entity';
export declare class CreateTransactionDto {
    description: string;
    amount: number;
    type: TransactionType;
    category: string;
}
