import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MulterModule } from '@nestjs/platform-express';  // import MulterModule

import { UsersModule } from './users/users.module';
import { ClaimTypesModule } from './claim_types/claim_types.module';
import { UserAnnualBalanceModule } from './user-annual-balance/user-annual-balance.module';
import { AnnualBalancesModule } from './annual-balances/annual-balances.module';
import { PaymentMethodsModule } from './payment-methods/payment-methods.module';
import { StatusesModule } from './statuses/statuses.module';
import { ClaimsModule } from './claims/claims.module';
import { ReviewsModule } from './reviews/reviews.module';
import { PaymentsModule } from './payments/payments.module';
import { ActivityLogsModule } from './activity-logs/activity-logs.module';
import { ClaimAttachmentsModule } from './claim-attachments/claim-attachments.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'abc123456',
      database: 'db_klaimku',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),

    MulterModule.register({
      dest: './uploads',  // folder untuk menyimpan file upload sementara
    }),

    UsersModule,
    ClaimTypesModule,
    UserAnnualBalanceModule,
    AnnualBalancesModule,
    PaymentMethodsModule,
    StatusesModule,
    ClaimsModule,
    ReviewsModule,
    PaymentsModule,
    ActivityLogsModule,
    ClaimAttachmentsModule,
    AuthModule
  ],
})
export class AppModule {}
