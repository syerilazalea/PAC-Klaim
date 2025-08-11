import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActivityLog } from './activity-log.entity';
import { CreateActivityLogDto } from './dto/create-activity-log.dto';

@Injectable()
export class ActivityLogsService {
  constructor(
    @InjectRepository(ActivityLog)
    private readonly repo: Repository<ActivityLog>,
  ) {}

  findAll(): Promise<ActivityLog[]> {
    return this.repo.find();
  }

  create(dto: CreateActivityLogDto): Promise<ActivityLog> {
    const log = this.repo.create(dto);
    return this.repo.save(log);
  }
}
