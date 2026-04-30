import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-carte-tarif',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carte-tarif.component.html',
  styleUrl: './carte-tarif.component.scss'
})
export class CarteTarifComponent {
  @Input() nom = '';
  @Input() prix = '';
  @Input() avantages: string[] = [];
}
