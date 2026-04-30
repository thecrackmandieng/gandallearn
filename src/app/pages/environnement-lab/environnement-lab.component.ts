import { CommonModule } from '@angular/common';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';

type TacheLab = {
  id: number;
  titre: string;
  terminee: boolean;
};

type StatutLab = 'arrete' | 'en-cours' | 'complete';

@Component({
  selector: 'app-environnement-lab',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './environnement-lab.component.html',
  styleUrl: './environnement-lab.component.scss'
})
export class EnvironnementLabComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  readonly idCours = computed(() => this.route.snapshot.paramMap.get('id') ?? '1');
  readonly commande = signal('');
  readonly curseurVisible = signal(true);
  readonly statutLab = signal<StatutLab>('en-cours');
  readonly tempsRestant = signal('45:23');
  readonly sortieTerminal = signal<string[]>([
    '$ Bienvenue dans l’environnement Lab GandalLearn',
    '$ Cible : 192.168.1.100',
    "$ Tapez 'help' pour les commandes disponibles",
    '$'
  ]);

  readonly taches = signal<TacheLab[]>([
    { id: 1, titre: 'Scanner le réseau cible', terminee: false },
    { id: 2, titre: 'Identifier les ports ouverts', terminee: false },
    { id: 3, titre: 'Énumérer les services', terminee: false },
    { id: 4, titre: 'Documenter les résultats', terminee: false }
  ]);

  constructor() {
    const intervalId = window.setInterval(() => {
      this.curseurVisible.update((valeur) => !valeur);
    }, 500);

    this.destroyRef.onDestroy(() => window.clearInterval(intervalId));
  }

  executerCommande(): void {
    const entree = this.commande().trim();
    if (!entree) return;

    const lignes = [...this.sortieTerminal()];
    lignes[lignes.length - 1] = `$ ${entree}`;

    if (entree === 'help') {
      lignes.push('Commandes disponibles :');
      lignes.push('  nmap - Outil de scan réseau');
      lignes.push('  netstat - Statistiques réseau');
      lignes.push('  ping - Tester la connectivité');
      lignes.push('  clear - Nettoyer le terminal');
      lignes.push('  help - Afficher ce message');
    } else if (entree.startsWith('nmap')) {
      lignes.push('Démarrage de Nmap 7.94 ( https://nmap.org )');
      lignes.push('Rapport de scan Nmap pour 192.168.1.100');
      lignes.push("L'hôte est actif (latence de 0.00023s).");
      lignes.push('PORT     ÉTAT    SERVICE');
      lignes.push('22/tcp   ouvert  ssh');
      lignes.push('80/tcp   ouvert  http');
      lignes.push('443/tcp  ouvert  https');
      this.marquerTaches([1, 2, 3]);
    } else if (entree === 'clear') {
      this.sortieTerminal.set(['$']);
      this.commande.set('');
      return;
    } else if (entree.startsWith('ping')) {
      lignes.push('PING 192.168.1.100 (192.168.1.100): 56 data bytes');
      lignes.push('64 bytes from 192.168.1.100: icmp_seq=0 ttl=64 time=0.23 ms');
      lignes.push('64 bytes from 192.168.1.100: icmp_seq=1 ttl=64 time=0.25 ms');
    } else if (entree === 'netstat') {
      lignes.push('Connexions réseau actives :');
      lignes.push('tcp 0 0 192.168.1.100:22 LISTEN');
      lignes.push('tcp 0 0 192.168.1.100:80 LISTEN');
      lignes.push('tcp 0 0 192.168.1.100:443 LISTEN');
    } else {
      lignes.push(`bash: ${entree}: commande introuvable`);
    }

    lignes.push('$');
    this.sortieTerminal.set(lignes);
    this.commande.set('');
  }

  demarrerLab(): void {
    this.statutLab.set('en-cours');
    this.tempsRestant.set('45:23');
  }

  arreterLab(): void {
    this.statutLab.set('arrete');
  }

  reinitialiserLab(): void {
    this.statutLab.set('en-cours');
    this.tempsRestant.set('45:23');
    this.sortieTerminal.set([
      '$ Bienvenue dans l’environnement Lab GandalLearn',
      '$ Cible : 192.168.1.100',
      "$ Tapez 'help' pour les commandes disponibles",
      '$'
    ]);
    this.taches.set(this.taches().map((tache) => ({ ...tache, terminee: false })));
    this.commande.set('');
  }

  soumettreLab(): void {
    this.marquerTaches([4]);
    this.statutLab.set('complete');
    this.tempsRestant.set('Soumis');
  }

  private marquerTaches(ids: number[]): void {
    this.taches.set(
      this.taches().map((tache) => (ids.includes(tache.id) ? { ...tache, terminee: true } : tache))
    );
  }
}
