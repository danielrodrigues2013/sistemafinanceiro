import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction, TransactionType } from './transaction.entity';
import { CreateTransactionDto } from './create-transaction.dto';

@Injectable()
export class TransactionsService {
    constructor(
        @InjectRepository(Transaction)
        private transactionsRepository: Repository<Transaction>,
    ) { }

    async create(createTransactionDto: CreateTransactionDto): Promise<Transaction> {
        const transaction = this.transactionsRepository.create(createTransactionDto);
        return await this.transactionsRepository.save(transaction);
    }

    async findAll(): Promise<Transaction[]> {
        return await this.transactionsRepository.find({
            order: { createdAt: 'DESC' },
        });
    }

    async getStats() {
        const transactions = await this.transactionsRepository.find();

        const income = transactions
            .filter((t) => t.type === TransactionType.INCOME)
            .reduce((acc, t) => acc + Number(t.amount), 0);

        const expense = transactions
            .filter((t) => t.type === TransactionType.EXPENSE)
            .reduce((acc, t) => acc + Number(t.amount), 0);

        return {
            income,
            expense,
            total: income - expense,
        };
    }

    async remove(id: number): Promise<void> {
        await this.transactionsRepository.delete(id);
    }
}
