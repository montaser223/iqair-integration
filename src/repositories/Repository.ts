import { injectable } from 'inversify';
import { Model } from 'mongoose';
import { IRepository } from '../types/IRepository';

@injectable()
export class Repository<T> implements IRepository<T> {
  protected model: Model<T>;

  constructor(model: Model<T>) {
    this.model = model;
  }

  public async create(data: T): Promise<T> {
    return await this.model.create(data);
  }

  public async find(filter: any, options?: any): Promise<T[]> {
    return (await this.model.find(filter, null, options).lean()) as T[];
  }

  public async findOne(filter: any, options?: any): Promise<T | null> {
    return (await this.model.findOne(filter, null, options).lean()) as T | null;
  }

  public async update(filter: any, data: Partial<T>): Promise<T | null> {
    return (await this.model.findOneAndUpdate(filter, data, { new: true }).lean()) as T | null;
  }

  public async delete(filter: any): Promise<boolean> {
    const result = await this.model.deleteOne(filter);
    return result.deletedCount > 0;
  }
}
