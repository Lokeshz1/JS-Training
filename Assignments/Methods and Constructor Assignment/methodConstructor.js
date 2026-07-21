class BankAccount 
{

    constructor(accountHolderName, accountNumber, initialBalance)
    {
        this.accountHolderName = accountHolderName;
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
    }

    deposit(amount)
    {
        this.balance = this.balance + amount;
        console.log(`Deposit of \u20B9${amount.toFixed(1)} is successful. Updated balance: \u20B9${this.balance.toFixed(1)}`);
        // using \u20B9 to print rupees symbol (₹)
        // toFixed(1) reffers to only single digit after decimal.
    }

    withdraw(amount)
    {
        if (amount <= this.balance) 
        {
            this.balance = this.balance - amount;
            console.log(`Withdrawal of \u20B9${amount.toFixed(1)} is successful. Updated balance: \u20B9${this.balance.toFixed(1)}`);
        }
        else 
        {
            console.log(`Insufficient balance. Current balance: \u20B9${this.balance.toFixed(1)}`);
        }
    }

    checkBalance()
    {
        console.log(`Current balance: \u20B9${this.balance.toFixed(1)}`);
        
    }

}

let obj1 = new BankAccount ('Priya Sharma', 987654321, 5000.0)
console.log(`Account Holder: ${obj1.accountHolderName}`);
console.log(`Account Number: ${obj1.accountNumber}`);
obj1.deposit(10000.0);
obj1.withdraw(3000.0);
obj1.checkBalance();