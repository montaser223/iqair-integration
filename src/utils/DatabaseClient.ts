import { injectable, inject } from 'inversify';
import mongoose from 'mongoose';
import { IDatabase } from '../types/IDatabase';
import { ILogger } from '../types/ILogger';
import { TYPES } from '../types/types';
import { config } from '../config';

@injectable()
export class DatabaseClient implements IDatabase {
  constructor(@inject(TYPES.ILogger) private logger: ILogger) {}

  public async connect(): Promise<void> {
    try {
      await mongoose.connect(config.dataBaseURL!);
      this.logger.info('MongoDB connected');
    } catch (err) {
      this.logger.error('Failed to connect to MongoDB: ' + err);
      process.exit(1);
    }
  }
}
