import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from './create-transaction.dto';
export declare class TransactionsController {
    private readonly transactionsService;
    constructor(transactionsService: TransactionsService);
    create(createTransactionDto: CreateTransactionDto): Promise<import("./transaction.entity").Transaction>;
    findAll(): Promise<import("./transaction.entity").Transaction[]>;
    getStats(): Promise<{
        income: number;
        expense: number;
        total: number;
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
