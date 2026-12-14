import { InsufficientFundsError } from "../InsufficientFundsError.js";
import { BankAccount } from "./BankAccount.js";

export class CurrentAccount extends BankAccount {
  constructor(
    owner: string,
    initialBalance: number,
    pin: string,
    public readonly overdraftLimit: number = 5000,
  ) {
    super(owner, initialBalance, pin);
  }

  public override withdraw(amount: number, pin: string): void {
    this.validatePositiveAmount(amount);
    this.requireValidPin(pin);

    const maxAvailable = this.balance + this.overdraftLimit;
    if (amount > maxAvailable) {
      throw new InsufficientFundsError(amount, maxAvailable);
    }

    this.balance -= amount;
    this.log(`Withdrew ${amount} EGP (balance: ${this.balance} EGP)`);
  }
}