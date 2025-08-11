// src/payment-methods/payment-methods.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaymentMethod } from './payment-method.entity';
import { CreatePaymentMethodDto } from './dto/create-payment-method.dto';

@Injectable()
export class PaymentMethodsService {
  constructor(
    @InjectRepository(PaymentMethod)
    private readonly repo: Repository<PaymentMethod>,
  ) {}

  findAll(): Promise<PaymentMethod[]> {
    return this.repo.find();
  }

  create(dto: CreatePaymentMethodDto): Promise<PaymentMethod> {
    const payment = this.repo.create(dto);
    return this.repo.save(payment);
  }
}
