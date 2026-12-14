import { Department } from "./Department.js";
import { EmployeeType } from "./EmployeeType.js";

export type EmployeeData =
  | {
      id: number;
      name: string;
      department: Department;
      type: EmployeeType.FullTime;
      monthlySalary: number;
      bonus?: number;
    }
  | {
      id: number;
      name: string;
      department: Department;
      type: EmployeeType.PartTime;
      hoursWorked: number;
      hourlyRate: number;
    }
  | {
      id: number;
      name: string;
      department: Department;
      type: EmployeeType.Contractor;
      projectFee: number;
    };