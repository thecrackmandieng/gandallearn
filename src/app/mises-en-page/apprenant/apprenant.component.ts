import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { BarreLateraleComponent } from '../../composants/barre-laterale/barre-laterale.component';

@Component({
  selector: 'app-apprenant',
  standalone: true,
  imports: [RouterOutlet, BarreLateraleComponent],
  templateUrl: './apprenant.component.html',
  styleUrl: './apprenant.component.scss'
})
export class ApprenantComponent {
  readonly liens = [
    { label: 'Tableau de bord', route: '/apprenant/tableau-de-bord' },
    { label: 'Lecteur de formation', route: '/apprenant/lecteur-formation' },
    { label: 'Environnement lab', route: '/apprenant/environnement-lab' },
    { label: 'Certifications', route: '/apprenant/certifications' },
    { label: 'Profil', route: '/apprenant/profil' }
  ];
}
