import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-en-tete-site',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './en-tete-site.component.html',
  styleUrl: './en-tete-site.component.scss'
})
export class EnTeteSiteComponent {
  readonly liens = [
    { label: 'Accueil', route: '/' },
    { label: 'Parcours', route: '/parcours' },
    { label: 'Domaines', route: '/domaines' },
    { label: 'Tarifs', route: '/tarifs' },
    { label: 'Connexion', route: '/connexion' }
  ];
}
