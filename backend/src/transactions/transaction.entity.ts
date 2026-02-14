import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';



export enum TransactionType {

  INCOME = 'income',

  EXPENSE = 'expense',

}



@Entity()

export class Transaction {

  @PrimaryGeneratedColumn()

  id: number;



  @Column()

  description: string;



  @Column('decimal', { precision: 10, scale: 2, transformer: {

    to: (value: number) => value,

    from: (value: string) => parseFloat(value),

  }})

  amount: number;



  @Column({

    type: 'varchar',

    default: TransactionType.INCOME,

  })

  type: TransactionType;



  @Column()

  category: string;



  @CreateDateColumn()

  createdAt: Date;

}

