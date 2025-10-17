import { BankAccount } from "./src/classes/BankAccount.js";
import { CurrentAccount } from "./src/classes/CurrentAccount.js";
import { SavingsAccount } from "./src/classes/SavingsAccount.js";
import { AccountManager } from "./src/classes/accountManager.js";
//import { loadAccount } from "./src/functions/loadAccount.js";
//import { getAccounts } from "./src/classes/BankAccount.js";

const manager = AccountManager.getInstance();
BankAccount.onUpdate = () => manager.saveAllAccounts();

const allAccounts = manager.getAllAccounts();
