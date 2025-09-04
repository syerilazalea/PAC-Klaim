import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Payment } from './payment.entity';
import { Repository } from 'typeorm';
import { PaymentsProof } from '../payment-proofs/payment-proof.entity';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private paymentRepo: Repository<Payment>,
    @InjectRepository(PaymentsProof)
    private proofRepo: Repository<PaymentsProof>,
  ) {}

  async findAllWithRelations(userId: string) {
    return this.paymentRepo.find({
      where: { user_id: userId },
      relations: [
        'claim',
        'claim.user',
        'claim.claim_type',
        'review',
        'payment_method',
        'proofs',
      ],
    });
  }

  async createWithProof(body: any, file?: Express.Multer.File, userId?: string) {
    const payment = this.paymentRepo.create({
      claim_id: body.claim_id,
      review_id: body.review_id,
      payment_method_id: body.payment_method_id,
      bank: body.bank,
      note: body.note,
      user_id: userId,
    });

    const savedPayment = await this.paymentRepo.save(payment);

    if (file) {
      const fileUrl = `/uploads/${file.filename}`;
      await this.proofRepo.save({
        payment: { id: savedPayment.id },
        file_url: fileUrl,
      });
    }

    return savedPayment;
  }
}