import { CommonModule } from '@angular/common';
import { Component, computed } from '@angular/core';

type ActiviteMensuelle = {
  mois: string;
  heures: number;
};

type Realisation = {
  id: number;
  titre: string;
  icone: string;
  date: string;
};

type Objectif = {
  objectif: string;
  progression: number;
};

@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profil.component.html',
  styleUrl: './profil.component.scss'
})
export class ProfilComponent {
  readonly activiteMensuelle: ActiviteMensuelle[] = [
    { mois: 'Jan', heures: 45 },
    { mois: 'Fév', heures: 52 },
    { mois: 'Mar', heures: 68 },
    { mois: 'Avr', heures: 71 }
  ];

  readonly realisations: Realisation[] = [
    { id: 1, titre: 'Premier cours complété', icone: '🎯', date: '10 fév 2026' },
    { id: 2, titre: 'Série de 7 jours', icone: '🔥', date: '28 fév 2026' },
    { id: 3, titre: 'Maître des labs', icone: '⚡', date: '5 mar 2026' },
    { id: 4, titre: 'Certification obtenue', icone: '🏆', date: '15 mar 2026' }
  ];

  readonly objectifs: Objectif[] = [
    { objectif: 'Terminer Sécurité des applications web', progression: 45 },
    { objectif: 'Obtenir 2 certifications supplémentaires', progression: 25 },
    { objectif: 'Finir 5 labs ce mois-ci', progression: 60 }
  ];

  readonly statistiques = [
    { icone: '📘', libelle: 'Cours complétés', valeur: '3', couleur: '#06b6d4' },
    { icone: '🏆', libelle: 'Certifications', valeur: '1', couleur: '#3b82f6' },
    { icone: '🕒', libelle: "Total d'heures", valeur: '236', couleur: '#8b5cf6' },
    { icone: '🎯', libelle: 'Série actuelle', valeur: '12', couleur: '#ec4899' }
  ];

  readonly maxHeures = computed(() =>
    Math.max(...this.activiteMensuelle.map((item) => item.heures))
  );
}
