import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';

import { CatalogueFormationService } from '../../services/catalogue-formation.service';

@Component({
  selector: 'app-tarifs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tarifs.component.html',
  styleUrl: './tarifs.component.scss'
})
export class TarifsComponent {
  readonly catalogue = inject(CatalogueFormationService);
}
