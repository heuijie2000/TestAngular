import Dexie, { Table } from 'dexie';
import { Employee } from './employee.model';

export class AppDB extends Dexie {
  employees!: Table<Employee, number>;

  constructor() {
    super('TestProjectDB');
    this.version(1).stores({
      employees: 'id, parentId',
    });
  }
}

export const db = new AppDB();
