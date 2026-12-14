import { BankAccount } from "./BankAccount.js";

export class SavingsAccount extends BankAccount {
  private static readonly MAX_MONTHLY_WITHDRAWALS = 3;
  private monthlyWithdrawals = 0;

  constructor(
    owner: string,
    initialBalance: number,
    pin: string,
    public readonly interestRate: number,
  ) {
    super(owner, initialBalance, pin);
  }

  public addMonthlyInterest(): number {
    const interest = Number(((this.balance * this.interestRate) / 12).toFixed(2));
    this.balance += interest;
    this.log(`Added monthly interest: ${interest} EGP (balance: ${this.balance} EGP)`);
    return interest;
  }

  public override withdraw(amount: number, pin: string): void {
    if (this.monthlyWithdrawals >= SavingsAccount.MAX_MONTHLY_WITHDRAWALS) {
      throw new Error(
        `Monthly withdrawal limit (${SavingsAccount.MAX_MONTHLY_WITHDRAWALS}) reached for ${this.accountNumber}.`,
      );
    }
    super.withdraw(amount, pin);
    this.monthlyWithdrawals++;
  }
}