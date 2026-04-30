import { Injectable, signal } from '@angular/core';

type RoleUtilisateur = 'visiteur' | 'apprenant' | 'administrateur';

type CompteDemo = {
  email: string;
  motDePasse: string;
  role: Exclude<RoleUtilisateur, 'visiteur'>;
  nom: string;
};

@Injectable({ providedIn: 'root' })
export class AuthentificationService {
  private readonly cleStockage = 'gandallearn_auth_demo';

  readonly estConnecte = signal(false);
  readonly role = signal<RoleUtilisateur>('visiteur');
  readonly nomUtilisateur = signal<string>('');

  readonly comptesDemo: CompteDemo[] = [
    {
      email: 'admin@gandallearn.com',
      motDePasse: 'Admin123!',
      role: 'administrateur',
      nom: 'Administrateur GandalLearn'
    },
    {
      email: 'etudiant@gandallearn.com',
      motDePasse: 'Etudiant123!',
      role: 'apprenant',
      nom: 'Alex Dupont'
    }
  ];

  constructor() {
    this.restaurerSession();
  }

  connexion(role: Exclude<RoleUtilisateur, 'visiteur'> = 'apprenant', nom = ''): void {
    this.estConnecte.set(true);
    this.role.set(role);
    this.nomUtilisateur.set(nom);
    this.sauvegarderSession();
  }

  connexionAvecIdentifiants(email: string, motDePasse: string): { succes: boolean; role?: Exclude<RoleUtilisateur, 'visiteur'> } {
    const compte = this.comptesDemo.find(
      (item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.motDePasse === motDePasse
    );

    if (!compte) {
      return { succes: false };
    }

    this.connexion(compte.role, compte.nom);
    return { succes: true, role: compte.role };
  }

  deconnexion(): void {
    this.estConnecte.set(false);
    this.role.set('visiteur');
    this.nomUtilisateur.set('');
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(this.cleStockage);
    }
  }

  private sauvegarderSession(): void {
    if (typeof localStorage === 'undefined') {
      return;
    }

    localStorage.setItem(
      this.cleStockage,
      JSON.stringify({
        estConnecte: this.estConnecte(),
        role: this.role(),
        nomUtilisateur: this.nomUtilisateur()
      })
    );
  }

  private restaurerSession(): void {
    if (typeof localStorage === 'undefined') {
      return;
    }

    const session = localStorage.getItem(this.cleStockage);
    if (!session) {
      return;
    }

    try {
      const donnees = JSON.parse(session) as {
        estConnecte: boolean;
        role: RoleUtilisateur;
        nomUtilisateur: string;
      };

      this.estConnecte.set(Boolean(donnees.estConnecte));
      this.role.set(donnees.role ?? 'visiteur');
      this.nomUtilisateur.set(donnees.nomUtilisateur ?? '');
    } catch {
      localStorage.removeItem(this.cleStockage);
    }
  }
}
