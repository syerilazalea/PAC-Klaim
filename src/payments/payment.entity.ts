import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToOne,
  JoinColumn, 
} from 'typeorm';
import { PaymentsProof } from '../payment-proofs/payment-proof.entity';
import { Claim } from '../claims/claim.entity' 
import { Review } from '../reviews/review.entity';
import { PaymentMethod } from '../payment-methods/payment-method.entity';


@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  claim_id: string;

  @Column('uuid')
  review_id: string;

  @Column('uuid', { nullable: true })
  payment_method_id: string;

  @Column({ length: 100, nullable: true })
  bank: string;

  @Column('text', { nullable: true })
  note: string;

  @Column('uuid')
  user_id: string;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;

  @ManyToOne(() => Claim, (claim) => claim.payments)
  @JoinColumn({ name: 'claim_id' })
  claim: Claim;

  // Relasi ManyToOne ke Review (kalau ada)
  @ManyToOne(() => Review, (review) => review.payments)
  @JoinColumn({ name: 'review_id' })
  review: Review;

  // Relasi ManyToOne ke PaymentMethod (kalau ada)
  @ManyToOne(() => PaymentMethod, (paymentMethod) => paymentMethod.payments)
  @JoinColumn({ name: 'payment_method_id' })
  payment_method: PaymentMethod;

  @OneToMany(() => PaymentsProof, (proof) => proof.payment)
  proofs: PaymentsProof[];
}
