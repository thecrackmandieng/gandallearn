import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-carte-mentor',
  standalone: true,
  templateUrl: './carte-mentor.component.html',
  styleUrl: './carte-mentor.component.scss'
})
export class CarteMentorComponent {
  @Input() nom = '';
  @Input() expertise = '';
}
