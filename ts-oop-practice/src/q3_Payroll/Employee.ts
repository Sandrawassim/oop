import { Comparable } from "./Comparable.js";
import { Department } from "./Department.js";
import { EmployeeData } from "./EmployeeData.js";
import { EmployeeType } from "./EmployeeType.js";
import { Entity } from "./Entity.js";
import { Payable } from "./Payable.js";
import { Printable } from "./Printable.js";
import { ContractorEmployee } from "./ContractorEmployee.js";
import { FullTimeEmployee } from "./FullTimeEmployee.js";
import { PartTimeEmployee } from "./PartTimeEmployee.js";

export abstract class Employee
  implements Entity, Payable, Printable, Comparable<Employee>
{
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly department: Department,
  ) {}

  public abstract readonly type: EmployeeType;
  public abstract calculatePay(): number;

  public toReport(): string {
    return `${this.id} ${this.name} | ${this.department} | ${this.formatCurrency(this.calculatePay())} EGP`;
  }

  public compareTo(other: Employee): number {
    return this.calculatePay() - other.calculatePay();
  }

  protected formatCurrency(amount: number): string {
    return amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  public static create(data: EmployeeData): Employee {
    switch (data.type) {
      case EmployeeType.FullTime:
        return new FullTimeEmployee(
          data.id,
          data.name,
          data.department,
          data.monthlySalary,
          data.bonus ?? 0,
        );
      case EmployeeType.PartTime:
        return new PartTimeEmployee(
          data.id,
          data.name,
          data.department,
          data.hoursWorked,
          data.hourlyRate,
        );
      case EmployeeType.Contractor:
        return new ContractorEmployee(
          data.id,
          data.name,
          data.department,
          data.projectFee,
        );
    }
  }
}