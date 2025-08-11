import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn,
} from 'typeorm';
import { Payment } from '../payments/payment.entity';

@Entity('payments_proofs')
export class PaymentsProof {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Payment, (payment) => payment.proofs, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'payment_id' })
  payment: Payment;

  @Column('text')
  file_url: string;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;
}
