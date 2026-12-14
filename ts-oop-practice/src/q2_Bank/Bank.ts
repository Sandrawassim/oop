import { BankAccount } from "./BankAccount.js";

export class Bank {
  private accounts = new Map<string, BankAccount>();

  public openAccount(account: BankAccount): void {
    this.accounts.set(account.accountNumber, account);
  }

  public getAccount(accountNumber: string): BankAccount {
    const account = this.accounts.get(accountNumber);
    if (!account) {
      throw new Error(`Account ${accountNumber} not found.`);
    }
    return account;
  }

  public transfer(fromNo: string, toNo: string, amount: number, pin: string): void {
    const sender = this.getAccount(fromNo);
    const receiver = this.getAccount(toNo);

    sender.withdraw(amount, pin);
    try {
      receiver.deposit(amount);
    } catch (depositError) {
      // Roll back withdrawal to keep transfer atomic
      sender.deposit(amount);
      throw depositError;
    }
  }

  public getTotalDeposits(): number {
    let total = 0;
    for (const account of this.accounts.values()) {
      total += account.getCurrentBalance();
    }
    return total;
  }
}