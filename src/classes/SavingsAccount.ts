import { BankAccount } from "./BankAccount.js";

export class SavingsAccount extends BankAccount {
  public static limit: number = 0.01;
  public withdraw(amount: number): void {
    // Logique de retrait pour CompteEpargne ici
    if (this.balance >= amount && this.balance > SavingsAccount.limit) {
      this.balance -= amount;
      console.log(
        `[Compte Epargne] Retrait de ${amount.toFixed(
          2
        )}€. Nouveau solde: ${this.balance.toFixed(2)}€`
      );
      BankAccount.onUpdate();

      //return true;
    }
    console.log("Solde insuffisant.");
    //return false;
  }
}
