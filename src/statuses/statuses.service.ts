import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Status } from './status.entity';

@Injectable()
export class StatusesService {
  constructor(
    @InjectRepository(Status)
    private readonly repo: Repository<Status>,
  ) {}

  findAll(): Promise<Status[]> {
    return this.repo.find();
  }

  create(data: Partial<Status>): Promise<Status> {
    const status = this.repo.create(data);
    return this.repo.save(status);
  }
}
