import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Payment } from './payment.entity';
import { PaymentsProof } from '../payment-proofs/payment-proof.entity';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Payment, PaymentsProof])],
  providers: [PaymentsService],
  controllers: [PaymentsController],
})
export class PaymentsModule {}
