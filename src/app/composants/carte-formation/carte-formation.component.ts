import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-carte-formation',
  standalone: true,
  templateUrl: './carte-formation.component.html',
  styleUrl: './carte-formation.component.scss'
})
export class CarteFormationComponent {
  @Input() titre = '';
  @Input() description = '';
  @Input() niveau = '';
}
