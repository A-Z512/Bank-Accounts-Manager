import { BankAccount } from "./BankAccount.js";
export class CurrentAccount extends BankAccount {
  public static fees: number = 0.01;

  public withdraw(amount: number): void {
    // Logique de retrait sans frais pour la simplicité ici
    if (this.balance >= amount + amount * CurrentAccount.fees) {
      this.balance -= amount;
      console.log(
        `[Compte Courant] Retrait de ${amount.toFixed(
          2
        )}€. Nouveau solde: ${this.balance.toFixed(2)}€`
      );
      BankAccount.onUpdate();
      //return true;
    }
    console.log("solde insuffisant.");
    //return false;
  }
}
