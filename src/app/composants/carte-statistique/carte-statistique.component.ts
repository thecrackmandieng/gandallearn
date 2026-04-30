import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-carte-statistique',
  standalone: true,
  templateUrl: './carte-statistique.component.html',
  styleUrl: './carte-statistique.component.scss'
})
export class CarteStatistiqueComponent {
  @Input() valeur = '';
  @Input() libelle = '';
}
