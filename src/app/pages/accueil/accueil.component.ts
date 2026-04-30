import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

type Parcours = {
  emoji: string;
  titre: string;
  sousTitre: string;
  couleur: string;
  cours: string;
  route: string;
  points: { titre: string; description: string }[];
};

type Fonctionnalite = {
  emoji: string;
  titre: string;
  description: string;
  couleur: string;
};

type Comparatif = {
  emoji: string;
  titre: string;
  sousTitre: string;
  niveau: string;
  duree: string;
  certifications: string;
  couleur: string;
};

type Statistique = {
  valeur: string;
  libelle: string;
  sousLibelle: string;
};

type Metier = {
  emoji: string;
  titre: string;
  description: string;
  parcours: string;
  salaire: string;
  demande: string;
  couleur: string;
};

type Temoignage = {
  avatar: string;
  nom: string;
  role: string;
  texte: string;
};

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './accueil.component.html',
  styleUrl: './accueil.component.scss'
})
export class AccueilComponent {
  readonly badgesConfiance = [
    '50K+ étudiants',
    'Certifications reconnues',
    'Labs 24/7'
  ];

  readonly parcours: Parcours[] = [
    {
      emoji: '🖥️',
      titre: 'Systèmes & Réseaux',
      sousTitre: 'Infrastructure et administration',
      couleur: '#06b6d4',
      cours: '35+ cours disponibles',
      route: '/parcours/systemes-reseaux',
      points: [
        { titre: 'Linux / Windows Server', description: 'Administration avancée' },
        { titre: 'TCP/IP, VLAN, routage', description: 'Réseaux professionnels' },
        { titre: 'Virtualisation', description: 'VMware, Proxmox' }
      ]
    },
    {
      emoji: '🔐',
      titre: 'Cybersécurité',
      sousTitre: 'Protection et ethical hacking',
      couleur: '#3b82f6',
      cours: '50+ cours disponibles',
      route: '/parcours/cybersecurite',
      points: [
        { titre: 'Bases de la sécurité', description: 'CIA, gestion des risques' },
        { titre: 'Pentest & Red Team', description: 'Kali Linux, Metasploit' },
        { titre: 'SOC / Blue Team', description: 'Détection et défense' },
        { titre: 'Normes ISO 27001', description: 'Conformité et audit' }
      ]
    },
    {
      emoji: '☁️',
      titre: 'Cloud & DevOps',
      sousTitre: 'Infrastructure moderne',
      couleur: '#8b5cf6',
      cours: '40+ cours disponibles',
      route: '/parcours/cloud-devops',
      points: [
        { titre: 'AWS / Azure / GCP', description: 'Plateformes cloud majeures' },
        { titre: 'Docker & Kubernetes', description: 'Conteneurisation' },
        { titre: 'Infrastructure as Code', description: 'Terraform, Ansible' }
      ]
    }
  ];

  readonly fonctionnalites: Fonctionnalite[] = [
    {
      emoji: '⌨️',
      titre: 'Labs interactifs',
      description: 'Pratiquez dans des environnements cloud réels et sécurisés. Chaque exercice simule des situations professionnelles.',
      couleur: '#06b6d4'
    },
    {
      emoji: '🏆',
      titre: 'Certifications reconnues',
      description: 'Obtenez des diplômes validés par l’industrie. Boostez votre carrière avec nos certifications professionnelles.',
      couleur: '#3b82f6'
    },
    {
      emoji: '👥',
      titre: 'Instructeurs experts',
      description: 'Apprenez auprès de professionnels en activité. Bénéficiez de leur expérience terrain et de leurs conseils.',
      couleur: '#8b5cf6'
    },
    {
      emoji: '📚',
      titre: '200+ cours',
      description: 'Du débutant à l’expert, parcourez notre catalogue complet de formations en sécurité informatique.',
      couleur: '#ec4899'
    },
    {
      emoji: '⚡',
      titre: 'Apprentissage rapide',
      description: 'Modules courts et efficaces. Progressez à votre rythme avec notre méthodologie éprouvée.',
      couleur: '#f59e0b'
    },
    {
      emoji: '🔒',
      titre: 'Sécurité garantie',
      description: 'Environnements isolés et sécurisés. Pratiquez sans risque dans nos labs protégés.',
      couleur: '#10b981'
    }
  ];

  readonly comparatifs: Comparatif[] = [
    {
      emoji: '🖥️',
      titre: 'Systèmes & Réseaux',
      sousTitre: 'Infrastructure IT',
      niveau: 'Débutant',
      duree: '6-9 mois',
      certifications: 'LPIC, RHCSA, CCNA',
      couleur: '#16a34a'
    },
    {
      emoji: '🔐',
      titre: 'Cybersécurité',
      sousTitre: 'Sécurité offensive & défensive',
      niveau: 'Intermédiaire',
      duree: '8-12 mois',
      certifications: 'CEH, OSCP, CISSP',
      couleur: '#ca8a04'
    },
    {
      emoji: '☁️',
      titre: 'Cloud & DevOps',
      sousTitre: 'Infrastructure moderne',
      niveau: 'Avancé',
      duree: '10-14 mois',
      certifications: 'AWS SAA, Azure, CKA',
      couleur: '#ea580c'
    }
  ];

  readonly statistiques: Statistique[] = [
    { valeur: '50 000+', libelle: 'Étudiants actifs', sousLibelle: 'dans le monde' },
    { valeur: '200+', libelle: 'Cours disponibles', sousLibelle: 'tous niveaux' },
    { valeur: '98%', libelle: 'Taux de réussite', sousLibelle: 'aux certifications' },
    { valeur: '24/7', libelle: 'Accès aux labs', sousLibelle: 'sans interruption' }
  ];

  readonly metiers: Metier[] = [
    {
      emoji: '👨‍💼',
      titre: 'Administrateur Système',
      description: 'Gérez et maintenez l’infrastructure IT d’une entreprise.',
      parcours: 'Systèmes & Réseaux',
      salaire: '35-50K€',
      demande: 'Très élevée',
      couleur: '#06b6d4'
    },
    {
      emoji: '🛡️',
      titre: 'Analyste Cybersécurité',
      description: 'Protégez les systèmes contre les menaces et attaques.',
      parcours: 'Cybersécurité',
      salaire: '45-70K€',
      demande: 'Extrêmement élevée',
      couleur: '#3b82f6'
    },
    {
      emoji: '☁️',
      titre: 'Ingénieur Cloud',
      description: 'Concevez et déployez des infrastructures cloud modernes.',
      parcours: 'Cloud & DevOps',
      salaire: '50-80K€',
      demande: 'Très élevée',
      couleur: '#8b5cf6'
    }
  ];

  readonly temoignages: Temoignage[] = [
    {
      avatar: '👩‍💻',
      nom: 'Marie Dubois',
      role: 'Analyste en cybersécurité',
      texte: 'GandalLearn m’a permis de décrocher mon poste actuel. Les labs sont exceptionnels et très réalistes.'
    },
    {
      avatar: '👨‍💼',
      nom: 'Thomas Martin',
      role: 'Pentester junior',
      texte: 'La meilleure plateforme pour apprendre le hacking éthique. Les certifications sont reconnues partout.'
    },
    {
      avatar: '👩‍🔬',
      nom: 'Sophie Laurent',
      role: 'RSSI',
      texte: 'J’ai formé toute mon équipe avec GandalLearn. Les résultats sont impressionnants.'
    }
  ];
}
