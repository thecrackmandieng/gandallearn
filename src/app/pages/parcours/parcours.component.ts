import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';

import { CatalogueFormationService } from '../../services/catalogue-formation.service';

@Component({
  selector: 'app-parcours',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './parcours.component.html',
  styleUrl: './parcours.component.scss'
})
export class ParcoursComponent {
  readonly catalogue = inject(CatalogueFormationService);
}
