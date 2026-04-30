import { CommonModule } from '@angular/common';
import { Component, computed } from '@angular/core';

type Certification = {
  id: number;
  nom: string;
  statut: 'obtenue' | 'en-cours' | 'disponible';
  date?: string;
  score?: number;
  identifiant?: string;
  progression?: number;
  coursRequis?: number;
  coursCompletes?: number;
};

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './certifications.component.html',
  styleUrl: './certifications.component.scss'
})
export class CertificationsComponent {
  readonly certifications: Certification[] = [
    {
      id: 1,
      nom: 'Professionnel certifié en sécurité réseau',
      statut: 'obtenue',
      date: '15 mars 2026',
      score: 92,
      identifiant: 'CNSP-2026-A8B2C4'
    },
    {
      id: 2,
      nom: 'Spécialiste en sécurité des applications web',
      statut: 'en-cours',
      progression: 75,
      coursRequis: 4,
      coursCompletes: 3
    },
    {
      id: 3,
      nom: 'Architecte en sécurité cloud',
      statut: 'disponible',
      coursRequis: 5,
      coursCompletes: 0
    }
  ];

  readonly certificationObtenue = computed(
    () => this.certifications.find((certification) => certification.statut === 'obtenue') ?? null
  );
}
