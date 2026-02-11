class BankAccount {
    constructor(accountNumber, accountHolder, balance) {
        this.accountNumber = accountNumber;
        this.accountHolder = accountHolder;
        this.balance = balance;
        console.log(`A/c No.: ${accountNumber}`);
        console.log(`Opening Balance: $${balance}`);
    }
};
deposit(amount); {
    this.balance += amount;
    console.log(`Deposited: $${amount}`);
};

withdraw(amount); {
    if (amount <= this.balance) {
        this.balance -= amount;
        console.log(`withdraw: $${amount}`);
    } else {
        console.log(`Want to withdrawn: $${amount}`);
        console.log(`Insufficient balance`);
    }
};

checkBalance(); {
    console.log(`Account balance for ${this.accountHolder}: $${this.balance}`);
};
