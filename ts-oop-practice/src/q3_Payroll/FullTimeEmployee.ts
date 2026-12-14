import { Department } from "./Department.js";
import { EmployeeType } from "./EmployeeType.js";
import { Employee } from "./Employee.js";

export class FullTimeEmployee extends Employee {
  public readonly type = EmployeeType.FullTime;

  constructor(
    id: number,
    name: string,
    department: Department,
    private readonly monthlySalary: number,
    private readonly bonus: number = 0,
  ) {
    super(id, name, department);
  }

  public calculatePay(): number {
    const gross = this.monthlySalary + this.bonus;
    return gross * 0.9;
  }
}