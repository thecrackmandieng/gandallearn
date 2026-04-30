import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

type StatutCours = 'publie' | 'brouillon' | 'archive';

type CoursAdmin = {
  id: string;
  titre: string;
  categorie: string;
  niveau: string;
  duree: string;
  etudiants: number;
  note: number;
  prix: number;
  statut: StatutCours;
  instructeur: string;
  derniereMiseAJour: string;
};

@Component({
  selector: 'app-administration-formations',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './administration-formations.component.html',
  styleUrl: './administration-formations.component.scss'
})
export class AdministrationFormationsComponent {
  readonly cours = signal<CoursAdmin[]>([
    {
      id: '1',
      titre: 'Fondamentaux de la sécurité réseau',
      categorie: 'Systèmes & Réseaux',
      niveau: 'Débutant',
      duree: '8h 30min',
      etudiants: 850,
      note: 4.8,
      prix: 49,
      statut: 'publie',
      instructeur: 'Jean Dupont',
      derniereMiseAJour: 'Il y a 2 jours'
    },
    {
      id: '2',
      titre: 'Pentesting avancé avec Metasploit',
      categorie: 'Cybersécurité',
      niveau: 'Avancé',
      duree: '15h 20min',
      etudiants: 520,
      note: 4.9,
      prix: 129,
      statut: 'publie',
      instructeur: 'Marie Martin',
      derniereMiseAJour: 'Il y a 1 semaine'
    },
    {
      id: '3',
      titre: 'AWS Security Best Practices',
      categorie: 'Cloud & DevOps',
      niveau: 'Intermédiaire',
      duree: '12h 15min',
      etudiants: 380,
      note: 4.7,
      prix: 99,
      statut: 'brouillon',
      instructeur: 'Pierre Bernard',
      derniereMiseAJour: 'Il y a 3 jours'
    },
    {
      id: '4',
      titre: 'Administration Linux RHEL',
      categorie: 'Systèmes & Réseaux',
      niveau: 'Intermédiaire',
      duree: '10h 45min',
      etudiants: 640,
      note: 4.6,
      prix: 79,
      statut: 'publie',
      instructeur: 'Sophie Laurent',
      derniereMiseAJour: 'Il y a 5 jours'
    },
    {
      id: '5',
      titre: 'OWASP Top 10 - Sécurité Web',
      categorie: 'Cybersécurité',
      niveau: 'Intermédiaire',
      duree: '9h 30min',
      etudiants: 720,
      note: 4.8,
      prix: 89,
      statut: 'publie',
      instructeur: 'Thomas Dubois',
      derniereMiseAJour: 'Il y a 1 jour'
    },
    {
      id: '6',
      titre: 'Kubernetes pour débutants',
      categorie: 'Cloud & DevOps',
      niveau: 'Débutant',
      duree: '7h 00min',
      etudiants: 280,
      note: 4.5,
      prix: 69,
      statut: 'archive',
      instructeur: 'Lucas Martin',
      derniereMiseAJour: 'Il y a 2 semaines'
    }
  ]);

  readonly recherche = signal('');
  readonly filtreStatut = signal<'tous' | StatutCours>('tous');
  readonly filtreCategorie = signal<'toutes' | 'Systèmes & Réseaux' | 'Cybersécurité' | 'Cloud & DevOps'>('toutes');
  readonly afficherModal = signal(false);

  readonly coursFiltres = computed(() => {
    const texte = this.recherche().trim().toLowerCase();
    const statut = this.filtreStatut();
    const categorie = this.filtreCategorie();

    return this.cours().filter((cours) => {
      const matchTexte =
        texte.length === 0 ||
        cours.titre.toLowerCase().includes(texte) ||
        cours.instructeur.toLowerCase().includes(texte);
      const matchStatut = statut === 'tous' || cours.statut === statut;
      const matchCategorie = categorie === 'toutes' || cours.categorie === categorie;
      return matchTexte && matchStatut && matchCategorie;
    });
  });

  readonly statistiques = computed(() => {
    const tous = this.cours();
    return {
      total: tous.length,
      publies: tous.filter((cours) => cours.statut === 'publie').length,
      brouillons: tous.filter((cours) => cours.statut === 'brouillon').length,
      totalEtudiants: tous.reduce((somme, cours) => somme + cours.etudiants, 0).toLocaleString()
    };
  });

  ouvrirModal(): void {
    this.afficherModal.set(true);
  }

  fermerModal(): void {
    this.afficherModal.set(false);
  }

  etiquetteStatut(statut: StatutCours): string {
    if (statut === 'publie') return 'Publié';
    if (statut === 'brouillon') return 'Brouillon';
    return 'Archivé';
  }
}
