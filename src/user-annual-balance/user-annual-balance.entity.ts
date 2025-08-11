import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from 'src/users/user.entity';
import { ClaimType } from 'src/claim_types/claim_type.entity';

@Entity('user_annual_balance')
export class UserAnnualBalance {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  user_id: string;

  @Column()
  claim_type_id: string;

  @Column()
  year: number;

  @Column({ type: 'numeric' })
  total_limit: number;

  @Column({ type: 'numeric' })
  used_limit: number;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => ClaimType)
  @JoinColumn({ name: 'claim_type_id' })
  claimType: ClaimType;
}
