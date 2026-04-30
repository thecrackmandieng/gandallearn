import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-barre-navigation',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './barre-navigation.component.html',
  styleUrl: './barre-navigation.component.scss'
})
export class BarreNavigationComponent {
  readonly liens = [
    { label: 'Accueil', route: '/' },
    { label: 'Formations', route: '/formations' },
    { label: 'Parcours', route: '/parcours' },
    { label: 'Tarifs', route: '/tarifs' },
    { label: 'Connexion', route: '/connexion' }
  ];
}
