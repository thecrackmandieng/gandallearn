import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

type Lecon = {
  id: number;
  titre: string;
  duree: string;
  terminee: boolean;
  courante?: boolean;
  verrouillee?: boolean;
};

type Onglet = 'apercu' | 'ressources' | 'lab';

@Component({
  selector: 'app-lecteur-formation',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './lecteur-formation.component.html',
  styleUrl: './lecteur-formation.component.scss'
})
export class LecteurFormationComponent {
  private readonly route = inject(ActivatedRoute);

  readonly idCours = computed(() => this.route.snapshot.paramMap.get('id') ?? '1');
  readonly ongletActif = signal<Onglet>('apercu');

  readonly lecons: Lecon[] = [
    { id: 1, titre: 'Introduction à la sécurité réseau', duree: '12:30', terminee: true },
    { id: 2, titre: 'Suite de protocoles TCP/IP', duree: '18:45', terminee: true },
    { id: 3, titre: 'Techniques de scan réseau', duree: '22:15', terminee: true, courante: true },
    { id: 4, titre: 'Configuration de pare-feu', duree: '25:00', terminee: false },
    { id: 5, titre: 'Systèmes IDS et IPS', duree: '20:30', terminee: false },
    { id: 6, titre: 'Technologies VPN', duree: '16:45', terminee: false, verrouillee: true }
  ];

  readonly progression = computed(() => {
    const terminees = this.lecons.filter((lecon) => lecon.terminee).length;
    return Math.round((terminees / this.lecons.length) * 100);
  });

  readonly leconsTerminees = computed(() => this.lecons.filter((lecon) => lecon.terminee).length);

  definirOnglet(onglet: Onglet): void {
    this.ongletActif.set(onglet);
  }
}
