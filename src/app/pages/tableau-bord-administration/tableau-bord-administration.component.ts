import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

import { AdministrationFormationsComponent } from '../administration-formations/administration-formations.component';
import { AdministrationMentorsComponent } from '../administration-mentors/administration-mentors.component';

type OngletAdmin = 'vue-ensemble' | 'cours' | 'mentors';

@Component({
  selector: 'app-tableau-bord-administration',
  standalone: true,
  imports: [CommonModule, AdministrationFormationsComponent, AdministrationMentorsComponent],
  templateUrl: './tableau-bord-administration.component.html',
  styleUrl: './tableau-bord-administration.component.scss'
})
export class TableauBordAdministrationComponent {
  readonly ongletActif = signal<OngletAdmin>('vue-ensemble');

  readonly inscriptionEtRevenus = [
    { mois: 'Oct', etudiants: 850, revenus: 42500 },
    { mois: 'Nov', etudiants: 920, revenus: 46000 },
    { mois: 'Déc', etudiants: 1050, revenus: 52500 },
    { mois: 'Jan', etudiants: 1180, revenus: 59000 },
    { mois: 'Fév', etudiants: 1340, revenus: 67000 },
    { mois: 'Mar', etudiants: 1520, revenus: 76000 },
    { mois: 'Avr', etudiants: 1680, revenus: 84000 }
  ];

  readonly performanceCours = [
    { cours: 'Sécurité réseau', inscrits: 850, completes: 640, note: 4.8 },
    { cours: 'Tests d’intrusion', inscrits: 720, completes: 450, note: 4.9 },
    { cours: 'Sécurité web', inscrits: 680, completes: 520, note: 4.7 },
    { cours: 'Sécurité cloud', inscrits: 520, completes: 280, note: 4.6 },
    { cours: 'Malware Analysis', inscrits: 380, completes: 220, note: 4.9 }
  ];

  readonly repartitionCertifications = [
    { nom: 'CNSP', valeur: 340, couleur: '#06b6d4' },
    { nom: 'WASS', valeur: 220, couleur: '#3b82f6' },
    { nom: 'CSA', valeur: 180, couleur: '#8b5cf6' },
    { nom: 'Autres', valeur: 120, couleur: '#ec4899' }
  ];

  readonly utilisateursRecents = [
    { nom: 'Sarah Chen', email: 'sarah.chen@exemple.com', rejoint: 'Il y a 2h', statut: 'active', plan: 'Premium' },
    { nom: 'Marcus Kim', email: 'marcus.kim@exemple.com', rejoint: 'Il y a 5h', statut: 'active', plan: 'Pro' },
    { nom: 'Elena Rodriguez', email: 'elena.r@exemple.com', rejoint: 'Il y a 1j', statut: 'pending', plan: 'Free' },
    { nom: 'James Wilson', email: 'j.wilson@exemple.com', rejoint: 'Il y a 2j', statut: 'active', plan: 'Premium' }
  ];

  readonly topCours = [
    { nom: 'Fondamentaux réseau', etudiants: 850, croissance: '+15%', revenus: '42 500 €' },
    { nom: 'Pentest avancé', etudiants: 720, croissance: '+22%', revenus: '36 000 €' },
    { nom: 'Sécurité Web', etudiants: 680, croissance: '+18%', revenus: '34 000 €' },
    { nom: 'Cloud Security', etudiants: 520, croissance: '+12%', revenus: '26 000 €' },
    { nom: 'Forensics', etudiants: 380, croissance: '+28%', revenus: '19 000 €' }
  ];

  readonly alertes = [
    { type: 'warning', message: '3 labs nécessitent une maintenance', heure: 'Il y a 1h', emoji: '⚠️' },
    { type: 'info', message: 'Nouveau record d’inscriptions aujourd’hui', heure: 'Il y a 3h', emoji: 'ℹ️' },
    { type: 'success', message: 'Taux de complétion +5% ce mois', heure: 'Il y a 5h', emoji: '✅' }
  ];

  readonly indicateurs = [
    {
      label: 'Total étudiants',
      valeur: '1 680',
      variation: '+12.5%',
      sousTexte: '+210 ce mois',
      couleur: '#06b6d4',
      fond: '#e0f2fe',
      icone: '👥'
    },
    {
      label: 'Cours actifs',
      valeur: '47',
      variation: '+3',
      sousTexte: '5 en développement',
      couleur: '#3b82f6',
      fond: '#dbeafe',
      icone: '📘'
    },
    {
      label: 'Certifications',
      valeur: '860',
      variation: '+18.2%',
      sousTexte: '+156 ce mois',
      couleur: '#8b5cf6',
      fond: '#ede9fe',
      icone: '🏆'
    },
    {
      label: 'Revenus (mois)',
      valeur: '84K €',
      variation: '+10.5%',
      sousTexte: 'Objectif: 100K €',
      couleur: '#10b981',
      fond: '#d1fae5',
      icone: '💶'
    }
  ];

  readonly totalCertifications = computed(() =>
    this.repartitionCertifications.reduce((somme, item) => somme + item.valeur, 0)
  );

  readonly maxEtudiants = computed(() =>
    Math.max(...this.inscriptionEtRevenus.map((item) => item.etudiants))
  );

  readonly maxRevenus = computed(() =>
    Math.max(...this.inscriptionEtRevenus.map((item) => item.revenus))
  );

  readonly maxPerformance = computed(() =>
    Math.max(...this.performanceCours.map((item) => item.inscrits))
  );

  changerOnglet(onglet: OngletAdmin): void {
    this.ongletActif.set(onglet);
  }
}
