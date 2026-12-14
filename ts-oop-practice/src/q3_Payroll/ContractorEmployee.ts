import { Department } from "./Department.js";
import { EmployeeType } from "./EmployeeType.js";
import { Employee } from "./Employee.js";

export class ContractorEmployee extends Employee {
  public readonly type = EmployeeType.Contractor;

  constructor(
    id: number,
    name: string,
    department: Department,
    private readonly projectFee: number,
  ) {
    super(id, name, department);
  }

  public calculatePay(): number {
    return this.projectFee;
  }

  public override toReport(): string {
    return `${this.id} ${this.name} | ${this.department} | ${this.formatCurrency(this.calculatePay())} EGP (external)`;
  }
}