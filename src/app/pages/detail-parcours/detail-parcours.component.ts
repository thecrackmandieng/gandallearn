import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

type ModuleParcours = {
  titre: string;
  lecons: number;
  duree: string;
  sujets: string[];
};

type ParcoursDetail = {
  id: string;
  nom: string;
  sousTitre: string;
  emoji: string;
  couleur: string;
  description: string;
  niveau: string;
  duree: string;
  certifications: string[];
  etudiants: string;
  note: number;
  avis: number;
  modules: ModuleParcours[];
  competences: string[];
};

type FormuleTarif = {
  nom: string;
  prix: string;
  periode: string;
  description: string;
  fonctionnalites: string[];
  bouton: string;
  miseEnAvant: boolean;
  badge?: string;
};

@Component({
  selector: 'app-detail-parcours',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './detail-parcours.component.html',
  styleUrl: './detail-parcours.component.scss'
})
export class DetailParcoursComponent {
  private readonly route = inject(ActivatedRoute);

  readonly parcours: Record<string, ParcoursDetail> = {
    'systemes-reseaux': {
      id: 'systemes-reseaux',
      nom: 'Systèmes & Réseaux',
      sousTitre: 'Infrastructure et administration',
      emoji: '🖥️',
      couleur: '#06b6d4',
      description:
        'Maîtrisez l’administration des systèmes et réseaux informatiques. De Linux à Windows Server, en passant par la virtualisation et les réseaux professionnels.',
      niveau: 'Débutant à Intermédiaire',
      duree: '6-9 mois',
      certifications: ['LPIC-1', 'LPIC-2', 'RHCSA', 'CCNA'],
      etudiants: '2 450+',
      note: 4.8,
      avis: 342,
      modules: [
        { titre: 'Administration Linux', lecons: 12, duree: '8h', sujets: ['Commandes de base', 'Gestion des utilisateurs', 'Scripts Bash', 'Systemd'] },
        { titre: 'Administration Windows Server', lecons: 10, duree: '7h', sujets: ['Active Directory', 'GPO', 'DNS/DHCP', 'PowerShell'] },
        { titre: 'Réseaux TCP/IP', lecons: 15, duree: '12h', sujets: ['Modèle OSI', 'Protocoles réseau', 'Routage', 'VLAN'] },
        { titre: 'Virtualisation', lecons: 8, duree: '6h', sujets: ['VMware ESXi', 'Proxmox', 'Docker', 'LXC'] },
        { titre: 'Sécurité des systèmes', lecons: 10, duree: '8h', sujets: ['Firewall', 'SELinux', 'Hardening', 'Audits'] }
      ],
      competences: [
        'Administration Linux avancée',
        'Gestion Active Directory',
        'Configuration réseau professionnelle',
        'Virtualisation VMware/Proxmox',
        'Scripts Bash et PowerShell',
        'Troubleshooting système et réseau'
      ]
    },
    cybersecurite: {
      id: 'cybersecurite',
      nom: 'Cybersécurité',
      sousTitre: 'Protection et ethical hacking',
      emoji: '🔐',
      couleur: '#3b82f6',
      description:
        'Devenez expert en cybersécurité offensive et défensive. Apprenez le pentesting, la détection d’intrusion et la gestion des risques.',
      niveau: 'Intermédiaire à Avancé',
      duree: '8-12 mois',
      certifications: ['CEH', 'OSCP', 'CISSP', 'Security+'],
      etudiants: '3 280+',
      note: 4.9,
      avis: 521,
      modules: [
        { titre: 'Fondamentaux de la sécurité', lecons: 10, duree: '8h', sujets: ['CIA Triad', 'Cryptographie', 'Gestion des risques', 'Normes ISO 27001'] },
        { titre: 'Pentesting Web', lecons: 18, duree: '15h', sujets: ['OWASP Top 10', 'SQL Injection', 'XSS', 'CSRF', 'Burp Suite'] },
        { titre: 'Red Team Operations', lecons: 20, duree: '18h', sujets: ['Reconnaissance', 'Metasploit', 'Exploitation', 'Post-exploitation'] },
        { titre: 'Blue Team & SOC', lecons: 15, duree: '12h', sujets: ['SIEM', 'Détection d’intrusion', 'Analyse de malware', 'Forensics'] },
        { titre: 'Sécurité Cloud', lecons: 12, duree: '10h', sujets: ['AWS Security', 'Azure Security', 'IAM', 'Encryption'] }
      ],
      competences: [
        'Tests d’intrusion professionnels',
        'Exploitation de vulnérabilités',
        'Détection et réponse aux incidents',
        'Analyse de malware',
        'Sécurité applicative (OWASP)',
        'Gestion des risques et conformité'
      ]
    },
    'cloud-devops': {
      id: 'cloud-devops',
      nom: 'Cloud & DevOps',
      sousTitre: 'Infrastructure moderne',
      emoji: '☁️',
      couleur: '#8b5cf6',
      description:
        'Maîtrisez le cloud computing et l’automatisation DevOps. AWS, Azure, Kubernetes, Terraform et CI/CD n’auront plus de secrets pour vous.',
      niveau: 'Intermédiaire à Expert',
      duree: '10-14 mois',
      certifications: ['AWS SAA', 'Azure Administrator', 'CKA', 'Terraform Associate'],
      etudiants: '1 890+',
      note: 4.7,
      avis: 298,
      modules: [
        { titre: 'Cloud Computing Foundations', lecons: 12, duree: '10h', sujets: ['IaaS/PaaS/SaaS', 'Cloud Economics', 'Multi-cloud', 'Migration'] },
        { titre: 'Amazon Web Services (AWS)', lecons: 22, duree: '20h', sujets: ['EC2', 'S3', 'VPC', 'IAM', 'Lambda', 'RDS'] },
        { titre: 'Microsoft Azure', lecons: 18, duree: '16h', sujets: ['Virtual Machines', 'Storage', 'Networking', 'Azure AD'] },
        { titre: 'Conteneurisation', lecons: 15, duree: '14h', sujets: ['Docker', 'Kubernetes', 'Helm', 'Service Mesh'] },
        { titre: 'Infrastructure as Code', lecons: 16, duree: '14h', sujets: ['Terraform', 'Ansible', 'CI/CD', 'GitOps'] }
      ],
      competences: [
        'Architecture cloud AWS/Azure/GCP',
        'Orchestration Kubernetes',
        'Infrastructure as Code (Terraform)',
        'CI/CD avec GitLab/GitHub Actions',
        'Monitoring et observabilité',
        'Automatisation avec Ansible'
      ]
    }
  };

  readonly formules: FormuleTarif[] = [
    {
      nom: 'Cours Simple',
      prix: '49€',
      periode: '/mois',
      description: 'Accès complet aux cours en autonomie',
      fonctionnalites: [
        'Accès à tous les cours du parcours',
        'Labs interactifs 24/7',
        'Exercices pratiques',
        'Certificat de complétion',
        'Support communautaire',
        'Accès à vie aux cours'
      ],
      bouton: 'Commencer',
      miseEnAvant: false
    },
    {
      nom: 'Avec Mentor',
      prix: '129€',
      periode: '/mois',
      description: 'Accompagnement personnalisé par un expert',
      fonctionnalites: [
        'Tout du forfait Cours Simple',
        'Mentorat 1-to-1 hebdomadaire',
        'Revue de code personnalisée',
        'Sessions Q&A en direct',
        'Préparation aux certifications',
        'Projets guidés personnalisés',
        'Accès prioritaire au support',
        'Garantie emploi ou remboursé'
      ],
      bouton: 'Choisir ce forfait',
      miseEnAvant: true,
      badge: 'Populaire'
    }
  ];

  readonly parcoursActuel = computed(() => {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    return this.parcours[id] ?? null;
  });
}
