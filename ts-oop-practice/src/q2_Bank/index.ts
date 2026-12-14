import { InsufficientFundsError } from "./InsufficientFundsError.js";
import { InvalidAmountError } from "./InvalidAmountError.js";
import { Bank } from "./Bank.js";
import { CurrentAccount } from "./CurrentAccount.js";
import { SavingsAccount } from "./SavingsAccount.js";

const bank = new Bank();

const saraSavings = new SavingsAccount("Sara", 10000, "1234", 0.102);
const omarCurrent = new CurrentAccount("Omar", 2000, "5678", 5000);

bank.openAccount(saraSavings);
bank.openAccount(omarCurrent);

console.log(`Opened ${saraSavings.accountNumber} for ${saraSavings.owner} (Savings, ${saraSavings.getCurrentBalance().toLocaleString()} EGP)`);
console.log(`Opened ${omarCurrent.accountNumber} for ${omarCurrent.owner} (Current, ${omarCurrent.getCurrentBalance().toLocaleString()} EGP, overdraft ${omarCurrent.overdraftLimit.toLocaleString()})`);

try {
  bank.transfer(saraSavings.accountNumber, omarCurrent.accountNumber, 1500, "1234");
  console.log(`Transfer 1,500 EGP ${saraSavings.accountNumber} -> ${omarCurrent.accountNumber}: done`);

  omarCurrent.withdraw(6000, "5678");
  console.log(`${omarCurrent.owner} withdrew 6,000 EGP balance ${omarCurrent.getCurrentBalance().toLocaleString()} EGP`);

  // Triggers InsufficientFundsError (balance is -2,500, overdraft 5,000 => available 2,500; trying 6,000 or 4,000)
  omarCurrent.withdraw(4000, "5678");
} catch (error) {
  if (error instanceof InvalidAmountError) {
    console.log(`Invalid Amount Error: ${error.message}`);
  } else if (error instanceof InsufficientFundsError) {
    console.log(`Insufficient Funds: needed ${error.needed.toLocaleString()}, available ${error.available.toLocaleString()}`);
  } else if (error instanceof Error) {
    console.log(`Account Error: ${error.message}`);
  }
}

try {
  omarCurrent.deposit(-100);
} catch (error) {
  if (error instanceof InvalidAmountError) {
    console.log(`Invalid Amount Error: ${error.message}`);
  } else if (error instanceof InsufficientFundsError) {
    console.log(`Insufficient Funds: needed ${error.needed}, available ${error.available}`);
  } else if (error instanceof Error) {
    console.log(`Account Error: ${error.message}`);
  }
}

const addedInterest = saraSavings.addMonthlyInterest();
console.log(`${saraSavings.owner} monthly interest added: ${Math.round(addedInterest)} EGP`);