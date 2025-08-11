import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserAnnualBalance } from './user-annual-balance.entity';
import { UserAnnualBalanceService } from './user-annual-balance.service';
import { UserAnnualBalanceController } from './user-annual-balance.controller';

@Module({
  imports: [TypeOrmModule.forFeature([UserAnnualBalance])],
  providers: [UserAnnualBalanceService],
  controllers: [UserAnnualBalanceController],
})
export class UserAnnualBalanceModule {}
