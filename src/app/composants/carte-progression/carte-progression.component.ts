import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-carte-progression',
  standalone: true,
  templateUrl: './carte-progression.component.html',
  styleUrl: './carte-progression.component.scss'
})
export class CarteProgressionComponent {
  @Input() titre = '';
  @Input() progression = 0;
}
