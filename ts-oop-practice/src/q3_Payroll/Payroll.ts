import { Department } from "./Department.js";
import { Employee } from "./Employee.js";
import { Repository } from "./Repository.js";

export class Payroll {
  constructor(private readonly repository: Repository<Employee>) {}

  public totalPayroll(): number {
    return this.repository
      .getAll()
      .reduce((sum, employee) => sum + employee.calculatePay(), 0);
  }

  public payrollByDepartment(): Map<Department, number> {
    const totals = new Map<Department, number>();
    for (const dept of Object.values(Department)) {
      totals.set(dept, 0);
    }

    for (const employee of this.repository.getAll()) {
      const current = totals.get(employee.department) ?? 0;
      totals.set(employee.department, current + employee.calculatePay());
    }

    return totals;
  }

  public highestPaid(): Employee {
    const employees = this.repository.getAll();
    if (employees.length === 0) {
      throw new Error("No employees in repository.");
    }

    return employees.reduce((highest, current) =>
      current.compareTo(highest) > 0 ? current : highest,
    );
  }

  public getSortedByPayDescending(): Employee[] {
    return this.repository.getAll().sort((a, b) => b.compareTo(a));
  }
}