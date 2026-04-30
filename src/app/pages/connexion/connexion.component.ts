import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthentificationService } from '../../services/authentification.service';

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './connexion.component.html',
  styleUrl: './connexion.component.scss'
})
export class ConnexionComponent {
  messageErreur = '';

  constructor(
    private readonly router: Router,
    private readonly authentificationService: AuthentificationService
  ) {}

  readonly formulaireConnexion = new FormBuilder().group({
    email: ['', [Validators.required, Validators.email]],
    motDePasse: ['', [Validators.required, Validators.minLength(6)]],
    seSouvenir: [false]
  });

  soumettre(): void {
    this.formulaireConnexion.markAllAsTouched();
    if (this.formulaireConnexion.valid) {
      const email = this.formulaireConnexion.value.email ?? '';
      const motDePasse = this.formulaireConnexion.value.motDePasse ?? '';
      const resultat = this.authentificationService.connexionAvecIdentifiants(email, motDePasse);

      if (!resultat.succes) {
        this.messageErreur = 'Identifiants invalides. Utilise un accès de démonstration ci-dessous.';
        return;
      }

      this.messageErreur = '';

      if (resultat.role === 'administrateur') {
        this.router.navigate(['/administration/tableau-de-bord']);
        return;
      }

      this.router.navigate(['/apprenant/tableau-de-bord']);
    }
  }

  remplirCompte(email: string, motDePasse: string): void {
    this.formulaireConnexion.patchValue({ email, motDePasse });
    this.messageErreur = '';
  }
}
