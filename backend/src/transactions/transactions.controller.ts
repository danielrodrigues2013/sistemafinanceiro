import { Controller, Get, Post, Body, Delete, Param, NotFoundException, BadRequestException } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from './create-transaction.dto';

@Controller('transactions')
export class TransactionsController {
    constructor(private readonly transactionsService: TransactionsService) { }

    @Post()
    create(@Body() createTransactionDto: CreateTransactionDto) {
        return this.transactionsService.create(createTransactionDto);
    }

    @Get()
    findAll() {
        return this.transactionsService.findAll();
    }

    @Get('stats')
    getStats() {
        return this.transactionsService.getStats();
    }

    @Delete(':id')
    async remove(@Param('id') id: string) {
        try {
            await this.transactionsService.remove(+id);
            return { message: 'Transaction deleted successfully' };
        } catch (error) {
            throw new NotFoundException('Transaction not found');
        }
    }
}
