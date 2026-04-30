import { Injectable } from '@angular/core';

import { DomaineFormation } from '../interfaces/domaine.interface';
import { FormuleAbonnement } from '../interfaces/formule.interface';
import { ParcoursFormation } from '../interfaces/parcours.interface';

@Injectable({
  providedIn: 'root'
})
export class CatalogueFormationService {
  readonly parcours: ParcoursFormation[] = [
    {
      id: 'administration-systeme-reseau',
      titre: 'Parcours Administrateur Systeme & Reseau',
      niveau: 'Niveau 1 a 2',
      public: 'Debutants, BTS, BUT et reconversion',
      objectif: 'Construire les bases d exploitation, de reseau local, de virtualisation et de supervision.',
      competences: ['Linux et shell', 'Windows Server', 'TCP/IP, VLAN, routage', 'Supervision et sauvegarde'],
      modules: [
        { titre: 'Prise en main Linux', duree: '3 semaines', format: 'Videos + labs' },
        { titre: 'Services reseau et segmentation', duree: '4 semaines', format: 'Labs + quiz' },
        { titre: 'Virtualisation Proxmox / VMware', duree: '2 semaines', format: 'Projet guide' }
      ]
    },
    {
      id: 'analyste-cyber',
      titre: 'Parcours Analyste Cyber',
      niveau: 'Niveau 2 a 3',
      public: 'Licence, Master et professionnels',
      objectif: 'Comprendre les menaces, auditer, detecter et repondre a des incidents.',
      competences: ['CIA et gestion du risque', 'Pentest encadre', 'Blue Team / SOC', 'ISO 27001 et gouvernance'],
      modules: [
        { titre: 'Fondamentaux cyber', duree: '2 semaines', format: 'Videos + quiz' },
        { titre: 'Pentest avec Kali et Metasploit', duree: '4 semaines', format: 'Labs pratiques' },
        { titre: 'Detection et reponse SOC', duree: '4 semaines', format: 'Simulation + projet' }
      ]
    },
    {
      id: 'ingenieur-cloud-devops',
      titre: 'Parcours Ingenieur Cloud & DevOps',
      niveau: 'Niveau 2 a 3',
      public: 'Intermediaires, avancees et professionnels',
      objectif: 'Industrialiser le deploiement d applications et l administration d infrastructures cloud.',
      competences: ['AWS / Azure / GCP', 'Docker & Kubernetes', 'Terraform', 'CI/CD et observabilite'],
      modules: [
        { titre: 'Conteneurs et Docker', duree: '2 semaines', format: 'Labs + evaluation' },
        { titre: 'Kubernetes en pratique', duree: '4 semaines', format: 'Projet de cluster' },
        { titre: 'Terraform et pipelines', duree: '3 semaines', format: 'Cas reel' }
      ]
    }
  ];

  readonly domaines: DomaineFormation[] = [
    {
      id: 'systemes-reseaux',
      titre: 'Systemes & Reseaux',
      description: 'Administration, support, architecture reseau, virtualisation et services d infrastructure.',
      outils: ['Linux', 'Windows Server', 'Proxmox', 'VMware', 'Wireshark'],
      debouches: ['Administrateur systeme', 'Technicien infrastructure', 'Support reseau']
    },
    {
      id: 'cybersecurite',
      titre: 'Cybersecurite',
      description: 'Pentest, Blue Team, supervision, forensic et mise en conformite.',
      outils: ['Kali Linux', 'Metasploit', 'SIEM', 'OpenVAS', 'TheHive'],
      debouches: ['Analyste SOC', 'Consultant securite', 'Pentester junior']
    },
    {
      id: 'cloud-devops',
      titre: 'Cloud & DevOps',
      description: 'Deploiement cloud, conteneurisation, automatisation et observabilite.',
      outils: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform'],
      debouches: ['Ingenieur cloud', 'Ingenieur DevOps', 'SRE junior']
    }
  ];

  readonly formules: FormuleAbonnement[] = [
    {
      nom: 'Decouverte',
      prix: '0 EUR',
      description: 'Pour commencer sans risque et decouvrir les fondamentaux.',
      avantages: ['Acces aux modules d introduction', 'Quiz de base', 'Parcours d orientation']
    },
    {
      nom: 'Professionnel',
      prix: '29 EUR / mois',
      description: 'La formule la plus equilibree pour apprendre avec pratique et suivi.',
      avantages: ['Tous les parcours videos', 'Labs pratiques Docker', 'Projets portfolio', 'Tableau de progression'],
      miseEnAvant: true
    },
    {
      nom: 'Certification',
      prix: '149 EUR / parcours',
      description: 'Ideal pour valider officiellement les competences acquises.',
      avantages: ['Examen final', 'Correction de projet', 'Certificat de reussite', 'Badge partageable']
    }
  ];
}
