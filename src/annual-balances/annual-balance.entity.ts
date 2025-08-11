import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ClaimType } from 'src/claim_types/claim_type.entity';

@Entity('annual_balances')
export class AnnualBalance {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  claim_type_id: string;

  @Column({ type: 'numeric' })
  total: number;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;

  @ManyToOne(() => ClaimType)
  @JoinColumn({ name: 'claim_type_id' })
  claimType: ClaimType;
}
