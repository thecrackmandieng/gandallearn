import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { BarreLateraleComponent } from '../../composants/barre-laterale/barre-laterale.component';

@Component({
  selector: 'app-administration',
  standalone: true,
  imports: [RouterOutlet, BarreLateraleComponent],
  templateUrl: './administration.component.html',
  styleUrl: './administration.component.scss'
})
export class AdministrationComponent {
  readonly liens = [
    { label: 'Vue globale', route: '/administration/tableau-de-bord' },
    { label: 'Formations', route: '/administration/formations' },
    { label: 'Mentors', route: '/administration/mentors' },
    { label: 'Utilisateurs', route: '/administration/utilisateurs' },
    { label: 'Inscriptions', route: '/administration/inscriptions' }
  ];
}
