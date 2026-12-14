import { InsufficientFundsError } from "./InsufficientFundsError.js";
import { InvalidAmountError } from "./InvalidAmountError.js";

export class BankAccount {
  private static nextAccountNumber = 1001;
  public readonly accountNumber: string;
  protected balance: number;
  #pin: string;
  private transactions: string[] = [];

  constructor(
    public readonly owner: string,
    initialBalance: number,
    pin: string,
  ) {
    if (initialBalance < 0) {
      throw new InvalidAmountError("Initial balance cannot be negative.");
    }
    this.accountNumber = `EG-${BankAccount.nextAccountNumber++}`;
    this.balance = initialBalance;
    this.#pin = pin;
    this.log(`Opened account with balance ${initialBalance} EGP`);
  }

  public get history(): readonly string[] {
    return this.transactions;
  }

  public getCurrentBalance(): number {
    return this.balance;
  }

  public verifyPin(pin: string): boolean {
    return this.#pin === pin;
  }

  protected requireValidPin(pin: string): void {
    if (!this.verifyPin(pin)) {
      throw new Error(`Invalid PIN for account ${this.accountNumber}.`);
    }
  }

  protected validatePositiveAmount(amount: number): void {
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new InvalidAmountError(`Invalid amount: ${amount}. Must be greater than 0.`);
    }
  }

  protected log(message: string): void {
    this.transactions.push(`[${this.accountNumber}] ${message}`);
  }

  public deposit(amount: number): void {
    this.validatePositiveAmount(amount);
    this.balance += amount;
    this.log(`Deposited ${amount} EGP (balance: ${this.balance} EGP)`);
  }

  public withdraw(amount: number, pin: string): void {
    this.validatePositiveAmount(amount);
    this.requireValidPin(pin);

    if (amount > this.balance) {
      throw new InsufficientFundsError(amount, this.balance);
    }

    this.balance -= amount;
    this.log(`Withdrew ${amount} EGP (balance: ${this.balance} EGP)`);
  }
}