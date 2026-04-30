import { CommonModule } from '@angular/common';
import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';

type Activite = {
  date: string;
  heures: number;
};

type Competence = {
  sujet: string;
  valeur: number;
};

type CoursActif = {
  id: number;
  titre: string;
  progression: number;
  heures: string;
  statut: 'en-cours' | 'verrouille';
  niveau: string;
};

type Realisation = {
  id: number;
  titre: string;
  icone: string;
  date: string;
};

type LabAVenir = {
  id: number;
  titre: string;
  heure: string;
  difficulte: 'Moyen' | 'Difficile';
};

@Component({
  selector: 'app-tableau-bord-apprenant',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './tableau-bord-apprenant.component.html',
  styleUrl: './tableau-bord-apprenant.component.scss'
})
export class TableauBordApprenantComponent {
  readonly activiteData: Activite[] = [
    { date: 'Lun', heures: 2 },
    { date: 'Mar', heures: 3 },
    { date: 'Mer', heures: 1.5 },
    { date: 'Jeu', heures: 4 },
    { date: 'Ven', heures: 2.5 },
    { date: 'Sam', heures: 5 },
    { date: 'Dim', heures: 3 }
  ];

  readonly competences: Competence[] = [
    { sujet: 'Réseaux', valeur: 85 },
    { sujet: 'Web', valeur: 72 },
    { sujet: 'Système', valeur: 65 },
    { sujet: 'Cryptographie', valeur: 58 },
    { sujet: 'Forensics', valeur: 70 }
  ];

  readonly cours: CoursActif[] = [
    { id: 1, titre: 'Fondamentaux de la sécurité réseau', progression: 75, heures: '12h restantes', statut: 'en-cours', niveau: 'Débutant' },
    { id: 2, titre: 'Tests d’intrusion avancés', progression: 45, heures: '18h restantes', statut: 'en-cours', niveau: 'Avancé' },
    { id: 3, titre: 'Sécurité des applications web', progression: 0, heures: '24h au total', statut: 'verrouille', niveau: 'Intermédiaire' }
  ];

  readonly realisations: Realisation[] = [
    { id: 1, titre: 'Premier lab complété', icone: '🎯', date: 'Il y a 2 jours' },
    { id: 2, titre: 'Série de 7 jours', icone: '🔥', date: 'Il y a 1 semaine' },
    { id: 3, titre: 'Expert Nmap', icone: '⚡', date: 'Il y a 2 semaines' }
  ];

  readonly labsAVenir: LabAVenir[] = [
    { id: 1, titre: 'Scan réseau avancé', heure: "Aujourd'hui 14:00", difficulte: 'Moyen' },
    { id: 2, titre: 'Exploitation de vulnérabilités', heure: 'Demain 10:00', difficulte: 'Difficile' }
  ];

  readonly indicateurs = [
    { icone: '📘', libelle: 'Cours actifs', valeur: '2', sousTexte: '+1 ce mois', couleur: '#06b6d4', fond: '#e0f2fe' },
    { icone: '🕒', libelle: 'Heures cette semaine', valeur: '21.5', sousTexte: 'Objectif: 25h', couleur: '#3b82f6', fond: '#dbeafe' },
    { icone: '🎯', libelle: 'Taux de complétion', valeur: '68%', sousTexte: '+12% ce mois', couleur: '#8b5cf6', fond: '#ede9fe' },
    { icone: '📈', libelle: 'Série de jours', valeur: '12', sousTexte: 'Record: 18', couleur: '#ec4899', fond: '#fce7f3' }
  ];

  readonly maxActivite = computed(() => Math.max(...this.activiteData.map((item) => item.heures)));
}
