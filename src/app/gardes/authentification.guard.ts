import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthentificationService } from '../services/authentification.service';

export const authentificationGuard: CanActivateFn = () => {
  const auth = inject(AuthentificationService);
  const router = inject(Router);

  return auth.estConnecte() ? true : router.createUrlTree(['/connexion']);
};
