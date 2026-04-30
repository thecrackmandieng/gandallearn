import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { BarreNavigationComponent } from '../../composants/barre-navigation/barre-navigation.component';
import { PiedPageComponent } from '../../composants/pied-page/pied-page.component';

@Component({
  selector: 'app-publique',
  standalone: true,
  imports: [RouterOutlet, BarreNavigationComponent, PiedPageComponent],
  templateUrl: './publique.component.html',
  styleUrl: './publique.component.scss'
})
export class PubliqueComponent {}
