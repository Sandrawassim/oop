import { Department } from "./Department.js";
import { EmployeeType } from "./EmployeeType.js";
import { Employee } from "./Employee.js";

export class PartTimeEmployee extends Employee {
  private static readonly OVERTIME_THRESHOLD = 120;
  private static readonly OVERTIME_MULTIPLIER = 1.5;
  public readonly type = EmployeeType.PartTime;

  constructor(
    id: number,
    name: string,
    department: Department,
    private readonly hoursWorked: number,
    private readonly hourlyRate: number,
  ) {
    super(id, name, department);
  }

  public calculatePay(): number {
    if (this.hoursWorked <= PartTimeEmployee.OVERTIME_THRESHOLD) {
      return this.hoursWorked * this.hourlyRate;
    }

    const regularPay = PartTimeEmployee.OVERTIME_THRESHOLD * this.hourlyRate;
    const overtimeHours = this.hoursWorked - PartTimeEmployee.OVERTIME_THRESHOLD;
    const overtimePay =
      overtimeHours * this.hourlyRate * PartTimeEmployee.OVERTIME_MULTIPLIER;

    return regularPay + overtimePay;
  }
}