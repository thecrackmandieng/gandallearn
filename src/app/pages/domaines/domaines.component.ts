import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';

import { CatalogueFormationService } from '../../services/catalogue-formation.service';

@Component({
  selector: 'app-domaines',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './domaines.component.html',
  styleUrl: './domaines.component.scss'
})
export class DomainesComponent {
  readonly catalogue = inject(CatalogueFormationService);
}
