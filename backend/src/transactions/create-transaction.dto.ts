import { IsString, IsNumber, IsEnum, IsNotEmpty } from 'class-validator';
import { TransactionType } from './transaction.entity';

export class CreateTransactionDto {
    @IsString()
    @IsNotEmpty()
    description: string;

    @IsNumber()
    @IsNotEmpty()
    amount: number;

    @IsEnum(TransactionType)
    type: TransactionType;

    @IsString()
    @IsNotEmpty()
    category: string;
}
