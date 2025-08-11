import { Controller, Get, Param } from '@nestjs/common';
import { PaymentsProofService } from './payment-proofs.service';

@Controller('payments-proofs')
export class PaymentsProofController {
  constructor(private readonly paymentsProofService: PaymentsProofService) {}

  @Get(':paymentId')
  async findProofsByPaymentId(@Param('paymentId') paymentId: string) {
    return this.paymentsProofService.findByPaymentId(paymentId);
  }
}
