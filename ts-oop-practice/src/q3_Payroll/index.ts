import { Employee } from "./Employee.js";
import { Payroll } from "./Payroll.js";
import { Repository } from "./Repository.js";
import { Department } from "./Department.js";
import { EmployeeType } from "./EmployeeType.js";

const repo = new Repository<Employee>();

const employees: Employee[] = [
  Employee.create({
    id: 1,
    name: "Mona",
    department: Department.Engineering,
    type: EmployeeType.FullTime,
    monthlySalary: 30000,
    bonus: 0,
  }),
  Employee.create({
    id: 2,
    name: "Karim",
    department: Department.Sales,
    type: EmployeeType.PartTime,
    hoursWorked: 100,
    hourlyRate: 93,
  }),
  Employee.create({
    id: 3,
    name: "Youssef",
    department: Department.Engineering,
    type: EmployeeType.Contractor,
    projectFee: 40000,
  }),
  Employee.create({
    id: 4,
    name: "Nadia",
    department: Department.HR,
    type: EmployeeType.FullTime,
    monthlySalary: 20000,
    bonus: 0,
  }),
  Employee.create({
    id: 5,
    name: "Tarek",
    department: Department.Operations,
    type: EmployeeType.PartTime,
    hoursWorked: 130,
    hourlyRate: 100,
  }),
  Employee.create({
    id: 6,
    name: "Salma",
    department: Department.Engineering,
    type: EmployeeType.FullTime,
    monthlySalary: 24444.44,
    bonus: 0,
  }),
];

for (const emp of employees) {
  repo.add(emp);
}

for (const emp of repo.getAll()) {
  console.log(emp.toReport());
}

const payroll = new Payroll(repo);

console.log(
  `Total payroll: ${payroll.totalPayroll().toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} EGP`,
);

const byDept = payroll.payrollByDepartment();
const deptSummary = Array.from(byDept.entries())
  .map(([dept, amount]) => `${dept}: ${amount.toLocaleString("en-US", { maximumFractionDigits: 2 })}`)
  .join(" ");
console.log(deptSummary);

const topEarner = payroll.highestPaid();
console.log(
  `Highest paid: ${topEarner.name} (${topEarner.calculatePay().toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} EGP)`,
);

const byId = repo.find(3);
const byName = repo.find((e) => e.name === "Mona");
console.log(`Lookup #3: ${byId?.name ?? "N/A"}, Lookup Mona: ${byName?.id ?? "N/A"}`);