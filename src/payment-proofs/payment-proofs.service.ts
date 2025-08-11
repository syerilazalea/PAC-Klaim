import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PaymentsProof } from './payment-proof.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PaymentsProofService {
  constructor(
    @InjectRepository(PaymentsProof)
    private proofRepo: Repository<PaymentsProof>,
  ) {}

  async findByPaymentId(paymentId: string) {
    return this.proofRepo.find({
      where: { payment: { id: paymentId } },
      relations: ['payment'],
    });
  }
}
