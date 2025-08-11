import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaymentsProof } from './payment-proof.entity';
import { PaymentsProofService } from './payment-proofs.service';
import { PaymentsProofController } from './payment-proofs.controller';

@Module({
  imports: [TypeOrmModule.forFeature([PaymentsProof])],
  providers: [PaymentsProofService],
  controllers: [PaymentsProofController],
})
export class PaymentsProofModule {}
