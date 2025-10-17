export abstract class BankAccount {
  public readonly owner: string;
  public readonly accountNumber: number;
  protected balance: number;

  // Cette propriété DOIT être la même que le nom de la classe concrète pour la désérialisation
  public readonly accountType: string;
  public static onUpdate: () => void = () => {};

  // Compteur statique pour garantir des numéros uniques.
  public static nextNumber = 0o0;

  constructor(owner: string, balance: number, accountNumber?: number) {
    this.owner = owner;
    this.balance = balance;
    this.accountType = this.constructor.name;
    this.accountNumber = BankAccount.nextNumber + 1;

    if (accountNumber) {
      this.accountNumber = accountNumber;
    } else {
      this.accountNumber = BankAccount.nextNumber++;
    }
  }

  public abstract withdraw(montant: number): void;

  public deposit(amount: number): void {
    if (amount > 0) {
      this.balance += Number(amount);
      console.log(
        `[${this.accountType}] Dépôt de ${amount.toFixed(
          2
        )}€ effectué. balance: ${this.balance.toFixed(2)}€`
      );
    }
    BankAccount.onUpdate();
  }

  public getbalance(): number {
    return this.balance;
  }
}
