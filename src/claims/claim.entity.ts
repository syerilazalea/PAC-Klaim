import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ClaimAttachment } from '../claim-attachments/claim-attachment.entity';
import { Payment } from '../payments/payment.entity';
import { User } from '../users/user.entity';
import { ClaimType } from '../claim_types/claim_type.entity';
import { Status } from '../statuses/status.entity';
import { Review } from '../reviews/review.entity';

@Entity('claims')
export class Claim {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  user_id: string;

  @Column({ type: 'uuid' })
  claim_type_id: string;

  @Column({ length: 200, nullable: true })
  desc1: string;

  @Column({ length: 200, nullable: true })
  desc2: string;

  @Column({ type: 'date' })
  transaction_date: Date;

  @Column({ type: 'numeric' })
  transaction_total: number;

  @Column({ type: 'uuid', nullable: true })
  status_id: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;

  @ManyToOne(() => Status)
  @JoinColumn({ name: 'status_id' })
  status: Status;

  @ManyToOne(() => User, (user) => user.claims)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => ClaimType, (claimType) => claimType.claims)
  @JoinColumn({ name: 'claim_type_id' })
  claim_type: ClaimType;

  @OneToMany(() => ClaimAttachment, (attachment) => attachment.claim, { cascade: true })
  attachments: ClaimAttachment[];

  @OneToMany(() => Review, (review) => review.claim, { cascade: true })
  reviews: Review[];

  @OneToMany(() => Payment, (payment) => payment.claim)
  payments: Payment[];
}
