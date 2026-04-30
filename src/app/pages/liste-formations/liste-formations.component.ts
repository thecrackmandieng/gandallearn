import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

type Cours = {
  id: number;
  titre: string;
  description: string;
  niveau: 'Débutant' | 'Intermédiaire' | 'Avancé';
  duree: string;
  etudiants: string;
  note: number;
  progression: number;
  inscrit: boolean;
};

@Component({
  selector: 'app-liste-formations',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './liste-formations.component.html',
  styleUrl: './liste-formations.component.scss'
})
export class ListeFormationsComponent {
  readonly niveaux = ['Tous', 'Débutant', 'Intermédiaire', 'Avancé'] as const;

  readonly recherche = signal('');
  readonly filtreActif = signal<(typeof this.niveaux)[number]>('Tous');

  readonly cours: Cours[] = [
    {
      id: 1,
      titre: 'Fondamentaux de la sécurité réseau',
      description: 'Maîtrisez les bases de la sécurité réseau, des protocoles et des stratégies de défense.',
      niveau: 'Débutant',
      duree: '40h',
      etudiants: '12.5K',
      note: 4.8,
      progression: 75,
      inscrit: true
    },
    {
      id: 2,
      titre: 'Tests d’intrusion',
      description: 'Apprenez les techniques de hacking éthique et l’évaluation des vulnérabilités.',
      niveau: 'Intermédiaire',
      duree: '50h',
      etudiants: '8.2K',
      note: 4.9,
      progression: 45,
      inscrit: true
    },
    {
      id: 3,
      titre: 'Sécurité des applications web',
      description: 'Sécurisez les applications web contre les vulnérabilités OWASP Top 10.',
      niveau: 'Intermédiaire',
      duree: '35h',
      etudiants: '9.8K',
      note: 4.7,
      progression: 0,
      inscrit: false
    },
    {
      id: 4,
      titre: 'Architecture de sécurité cloud',
      description: 'Concevez et implémentez une infrastructure cloud sécurisée.',
      niveau: 'Avancé',
      duree: '45h',
      etudiants: '6.1K',
      note: 4.8,
      progression: 0,
      inscrit: false
    },
    {
      id: 5,
      titre: 'Analyse de malwares',
      description: 'Rétro-ingénierie et analyse de logiciels malveillants.',
      niveau: 'Avancé',
      duree: '60h',
      etudiants: '4.3K',
      note: 4.9,
      progression: 0,
      inscrit: false
    },
    {
      id: 6,
      titre: 'Réponse aux incidents',
      description: 'Gérez les incidents de sécurité et effectuez des investigations numériques.',
      niveau: 'Intermédiaire',
      duree: '30h',
      etudiants: '7.5K',
      note: 4.6,
      progression: 0,
      inscrit: false
    }
  ];

  readonly coursFiltres = computed(() => {
    const recherche = this.recherche().trim().toLowerCase();
    const filtre = this.filtreActif();

    return this.cours.filter((cours) => {
      const correspondNiveau = filtre === 'Tous' || cours.niveau === filtre;
      const correspondRecherche =
        recherche.length === 0 ||
        cours.titre.toLowerCase().includes(recherche) ||
        cours.description.toLowerCase().includes(recherche);

      return correspondNiveau && correspondRecherche;
    });
  });

  definirFiltre(niveau: (typeof this.niveaux)[number]): void {
    this.filtreActif.set(niveau);
  }
}
