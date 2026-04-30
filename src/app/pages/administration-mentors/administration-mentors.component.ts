import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

type StatutMentor = 'actif' | 'inactif' | 'en-conge';

type Mentor = {
  id: string;
  nom: string;
  email: string;
  expertises: string[];
  specialisation: string;
  note: number;
  etudiants: number;
  sessions: number;
  dateArrivee: string;
  statut: StatutMentor;
  avatar: string;
  experience: string;
  certifications: string[];
};

@Component({
  selector: 'app-administration-mentors',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './administration-mentors.component.html',
  styleUrl: './administration-mentors.component.scss'
})
export class AdministrationMentorsComponent {
  readonly mentors = signal<Mentor[]>([
    {
      id: '1',
      nom: 'Dr. Sophie Laurent',
      email: 'sophie.laurent@gandallearn.com',
      expertises: ['Cybersécurité', 'Pentest', 'OSCP'],
      specialisation: 'Cybersécurité',
      note: 4.9,
      etudiants: 145,
      sessions: 520,
      dateArrivee: 'Janvier 2024',
      statut: 'actif',
      avatar: '👩‍💻',
      experience: '12 ans',
      certifications: ['OSCP', 'CEH', 'CISSP']
    },
    {
      id: '2',
      nom: 'Marc Dubois',
      email: 'marc.dubois@gandallearn.com',
      expertises: ['Cloud', 'AWS', 'DevOps'],
      specialisation: 'Cloud & DevOps',
      note: 4.8,
      etudiants: 128,
      sessions: 480,
      dateArrivee: 'Février 2024',
      statut: 'actif',
      avatar: '👨‍💼',
      experience: '10 ans',
      certifications: ['AWS SAA', 'CKA', 'Azure']
    },
    {
      id: '3',
      nom: 'Émilie Martin',
      email: 'emilie.martin@gandallearn.com',
      expertises: ['Linux', 'Réseaux', 'RHCSA'],
      specialisation: 'Systèmes & Réseaux',
      note: 4.7,
      etudiants: 98,
      sessions: 350,
      dateArrivee: 'Mars 2024',
      statut: 'actif',
      avatar: '👩‍🔬',
      experience: '8 ans',
      certifications: ['RHCSA', 'LPIC-2', 'CCNA']
    },
    {
      id: '4',
      nom: 'Thomas Bernard',
      email: 'thomas.bernard@gandallearn.com',
      expertises: ['Sécurité Web', 'OWASP', 'Bug Bounty'],
      specialisation: 'Cybersécurité',
      note: 4.9,
      etudiants: 156,
      sessions: 620,
      dateArrivee: 'Décembre 2023',
      statut: 'actif',
      avatar: '👨‍💻',
      experience: '15 ans',
      certifications: ['OSWE', 'GWAPT', 'CEH']
    },
    {
      id: '5',
      nom: 'Julie Moreau',
      email: 'julie.moreau@gandallearn.com',
      expertises: ['Kubernetes', 'Docker', 'Terraform'],
      specialisation: 'Cloud & DevOps',
      note: 4.6,
      etudiants: 87,
      sessions: 290,
      dateArrivee: 'Avril 2024',
      statut: 'en-conge',
      avatar: '👩‍🏫',
      experience: '7 ans',
      certifications: ['CKA', 'Terraform Associate']
    },
    {
      id: '6',
      nom: 'Pierre Rousseau',
      email: 'pierre.rousseau@gandallearn.com',
      expertises: ['Windows Server', 'Active Directory', 'PowerShell'],
      specialisation: 'Systèmes & Réseaux',
      note: 4.5,
      etudiants: 72,
      sessions: 240,
      dateArrivee: 'Mai 2024',
      statut: 'inactif',
      avatar: '👨‍🏫',
      experience: '9 ans',
      certifications: ['MCSE', 'MCSA']
    }
  ]);

  readonly recherche = signal('');
  readonly filtreStatut = signal<'tous' | StatutMentor>('tous');
  readonly filtreSpecialisation = signal<'toutes' | 'Systèmes & Réseaux' | 'Cybersécurité' | 'Cloud & DevOps'>('toutes');
  readonly afficherModal = signal(false);

  readonly mentorsFiltres = computed(() => {
    const texte = this.recherche().trim().toLowerCase();
    const statut = this.filtreStatut();
    const specialisation = this.filtreSpecialisation();

    return this.mentors().filter((mentor) => {
      const matchTexte =
        texte.length === 0 ||
        mentor.nom.toLowerCase().includes(texte) ||
        mentor.email.toLowerCase().includes(texte);
      const matchStatut = statut === 'tous' || mentor.statut === statut;
      const matchSpecialisation = specialisation === 'toutes' || mentor.specialisation === specialisation;
      return matchTexte && matchStatut && matchSpecialisation;
    });
  });

  readonly statistiques = computed(() => {
    const liste = this.mentors();
    return {
      total: liste.length,
      actifs: liste.filter((mentor) => mentor.statut === 'actif').length,
      totalEtudiants: liste.reduce((somme, mentor) => somme + mentor.etudiants, 0),
      noteMoyenne: (liste.reduce((somme, mentor) => somme + mentor.note, 0) / liste.length).toFixed(1)
    };
  });

  ouvrirModal(): void {
    this.afficherModal.set(true);
  }

  fermerModal(): void {
    this.afficherModal.set(false);
  }

  etiquetteStatut(statut: StatutMentor): string {
    if (statut === 'actif') return 'Actif';
    if (statut === 'en-conge') return 'En congé';
    return 'Inactif';
  }
}
