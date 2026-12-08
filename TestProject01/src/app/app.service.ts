import { Injectable } from '@angular/core';
import { db } from './app.db';
import { Employee } from './employee.model';
import { EMPLOYEE_SEED } from './employee.seed';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  async loadAll(): Promise<Employee[]> {
    const existing = await db.employees.toArray();
    if (existing.length > 0) {
      return existing;
    }
    await db.employees.bulkPut(EMPLOYEE_SEED);
    return db.employees.toArray();
  }

  async saveAll(employees: Employee[]): Promise<void> {
    await db.employees.bulkPut(employees);
  }

  async reset(): Promise<Employee[]> {
    await db.employees.clear();
    await db.employees.bulkPut(EMPLOYEE_SEED);
    return db.employees.toArray();
  }
}
