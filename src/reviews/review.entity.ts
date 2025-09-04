import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Claim } from '../claims/claim.entity';
import { User } from '../users/user.entity';
import { Status } from '../statuses/status.entity';
import { Payment } from '../payments/payment.entity';
import { OneToMany } from 'typeorm';



@Entity('reviews')
export class Review {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  user_id: string;

  @Column('uuid')
  claim_id: string;

  @Column('uuid', { nullable: true })
  status_id: string;

  @Column('text', { nullable: true })
  description: string;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;

  @ManyToOne(() => Claim, (claim) => claim.reviews)
  @JoinColumn({ name: 'claim_id' })
  claim: Claim;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Status)
  @JoinColumn({ name: 'status_id' })
  status: Status;

  @OneToMany(() => Payment, (payment) => payment.review)
payments: Payment[];
}
