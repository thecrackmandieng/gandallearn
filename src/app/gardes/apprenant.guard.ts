import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthentificationService } from '../services/authentification.service';

export const apprenantGuard: CanActivateFn = () => {
  const auth = inject(AuthentificationService);
  const router = inject(Router);

  return auth.estConnecte() && (auth.role() === 'apprenant' || auth.role() === 'administrateur')
    ? true
    : router.createUrlTree(['/connexion']);
};
