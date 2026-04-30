import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-barre-laterale',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './barre-laterale.component.html',
  styleUrl: './barre-laterale.component.scss'
})
export class BarreLateraleComponent {
  @Input() titre = '';
  @Input() liens: { label: string; route: string }[] = [];
}
