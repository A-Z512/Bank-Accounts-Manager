import * as fs from "fs";
// Importation des classes du module BankAccount.ts

import { BankAccount } from "./BankAccount.js";
import { CurrentAccount } from "./CurrentAccount.js";
import { SavingsAccount } from "./SavingsAccount.js";
import type { IDataAccounts } from "../interfaces/IDataAccounts.js";

const path = "./data/data.json";

/**
 * Classe simple pour gérer le cycle de vie des comptes (Chargement et Sauvegarde) en utilisant le pattern Singleton.
 */
export class AccountManager {
  private static instance: AccountManager;
  private accounts: BankAccount[] = [];

  private constructor() {
    // Le constructeur privé force l'utilisation de getInstance()
  }

  /**
   * Point d'accès unique (Singleton).
   */
  public static getInstance(): AccountManager {
    if (!AccountManager.instance) {
      AccountManager.instance = new AccountManager();
      // Déclenche le chargement des données au premier appel
      AccountManager.instance.loadAllAccounts();
    }
    return AccountManager.instance;
  }

  /**
   * Désérialise les données JSON brutes en instances de classe vivantes.
   */
  private deserializeAccount(data: IDataAccounts): BankAccount | null {
    if (data.accountType === "CurrentAccount") {
      // Utilise la classe importée CompteCourant
      return new CurrentAccount(
        data.owner,
        data.balance,
        Number(data.accountNumber)
      );
    }

    if (data.accountType === "SavingsAccount") {
      // Utilise la classe importée CompteCourant
      return new SavingsAccount(
        data.owner,
        data.balance,
        Number(data.accountNumber)
      );
    }
    console.warn(
      `Type de compte inconnu lors de la désérialisation: ${data.accountType}`
    );
    return null;
  }

  /**
   * CHARGEMENT : Lit le fichier JSON et reconstruit les instances.
   */
  private loadAllAccounts(): void {
    try {
      if (!fs.existsSync(path)) {
        console.log("Fichier de données non trouvé. Démarrage à vide.");
        return;
      }

      const rawData = fs.readFileSync(path, "utf-8");
      const rawAccountArray: IDataAccounts[] = JSON.parse(rawData);

      //   this.accounts = rawAccountArray
      //     .map((data) => this.deserializeAccount(data))
      //     .filter((account): account is CompteBancaire => account !== null);

      rawAccountArray.forEach((data) => {
        let goodData = this.deserializeAccount(data);
        if (goodData !== null) {
          this.accounts.push(goodData);
        }
      });

      // Met à jour le compteur statique dans la classe de base CompteBancaire
      //   const maxNum = this.accounts.reduce(
      //     (max, acc) => Math.max(max, Number(acc.numeroCompte)),
      //     0
      //   );
      //   CompteBancaire.nextNumero = maxNum + 1;

      let maxNum = Number(this.accounts[-1]?.accountNumber);
      if (isNaN(maxNum)) {
        maxNum = 0;
      }
      BankAccount.nextNumber = maxNum + 1;

      console.log(
        `${this.accounts.length} comptes chargés et restaurés. Prochain numéro: ${BankAccount.nextNumber}`
      );
    } catch (error) {
      console.error("Aucune donnee a restaurer. Fichier vide");
      this.accounts = [];
      fs.writeFileSync(path, JSON.stringify(this.accounts));
    }
  }

  /**
   * SAUVEGARDE : Enregistre l'état complet du tableau des comptes.
   */
  public saveAllAccounts(): void {
    const dataToSave = this.accounts.map((account) => ({
      accountType: account.accountType,
      owner: account.owner,
      accountNumber: Number(account.accountNumber),
      balance: account.getbalance(),
    }));

    fs.writeFileSync(path, JSON.stringify(dataToSave, null, 2));
    console.log(`${this.accounts.length} comptes sauvegardés avec succès.`);
  }

  /**
   * AJOUT : Crée un nouveau compte, l'ajoute au tableau et sauvegarde.
   */
  public addAccount(account: BankAccount): void {
    this.accounts.push(account);
    this.saveAllAccounts(); // Sauvegarde immédiate
  }

  /**
   * Récupère tous les comptes.
   */
  public getAllAccounts(): BankAccount[] {
    console.log(this.accounts);
    return this.accounts;
  }

  /**
   * Récupère un compte par son numéro.
   */
  public getAccountByNumber(accountNumber: number): BankAccount | undefined {
    console.log(
      this.accounts.find(
        (acc) => Number(acc.accountNumber) === Number(accountNumber)
      )
    );
    return this.accounts.find(
      (acc) => Number(acc.accountNumber) === Number(accountNumber)
    );
  }
}
