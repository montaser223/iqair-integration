export interface IRepository<T> {
  create(data: T): Promise<T>;
  find(filter: any, options?: any): Promise<T[]>;
  findOne(filter: any, options?: any): Promise<T | null>;
  update(filter: any, data: Partial<T>): Promise<T | null>;
  delete(filter: any): Promise<boolean>;
}
