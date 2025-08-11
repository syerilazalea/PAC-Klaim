import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Claim } from '../claims/claim.entity';

@Entity('claim_attachments')
export class ClaimAttachment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Claim, (claim) => claim.attachments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'claim_id' })
  claim: Claim;

  @Column()
  file_path: string;

  @Column({ nullable: true })
  file_name: string;

  @Column({ nullable: true })
  file_type: string;

  @CreateDateColumn({ name: 'uploaded_at' })
  uploadedAt: Date;
}
