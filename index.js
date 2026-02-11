import { BankAccount } from "./bankAccount.js";

//create instance of BankAccount
const account1 = new BankAccount(123456, 'Peter Dale');
const account2 = new BankAccount(789012, 'Catalina Dyson');

//deposit money 
account1.deposit(500);
account2.deposit(300);

//withdraw money
account1.withdraw(250);
account2.withdraw(100);

//check balances
account1.checkBalance();
account2.checkBalance();