// src/users/user.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Claim } from '../claims/claim.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 20 })
  nik: string; // <- STRING

  @Column({ length: 20 })
  phone: string; // <- STRING

  @Column({ length: 150, unique: true })
  email: string; // unique biar tidak dobel

  @Column({ length: 255 })
  password: string;

  @Column({ length: 20 })
  role: 'employee' | 'hr' | 'finance';

  @CreateDateColumn() created_at: Date;
  @UpdateDateColumn() updated_at: Date;

  @OneToMany(() => Claim, (claim) => claim.user)
  claims: Claim[];
}