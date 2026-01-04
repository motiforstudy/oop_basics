export function BankAccount(owner, balance){
    this.owner = owner;
    this.balance = balance;
    this.deposit = function(amount){
        this.balance += amount
    }
    this.withdraw = (amaount)=>{
        this.balance -= amaount
    }
    this.checkBalance = ()=>{
        console.log(this.balance);
    }
}