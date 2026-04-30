# Commandes completes pour recreer le projet Angular en francais

## 1. Creer le projet Angular standalone

```bash
npm install -g @angular/cli
ng new gandallearn --routing --style=scss --standalone
cd gandallearn
```

## 2. Generer les pages publiques

```bash
mkdir -p src/app/pages/accueil
mkdir -p src/app/pages/inscription
mkdir -p src/app/pages/liste-formations
mkdir -p src/app/pages/detail-formation
mkdir -p src/app/pages/detail-parcours
mkdir -p src/app/pages/parcours
mkdir -p src/app/pages/domaines
mkdir -p src/app/pages/tarifs
mkdir -p src/app/pages/connexion

ng g c pages/accueil --standalone --skip-tests
ng g c pages/connexion --standalone --skip-tests
ng g c pages/inscription --standalone --skip-tests
ng g c pages/liste-formations --standalone --skip-tests
ng g c pages/detail-formation --standalone --skip-tests
ng g c pages/detail-parcours --standalone --skip-tests
ng g c pages/parcours --standalone --skip-tests
ng g c pages/domaines --standalone --skip-tests
ng g c pages/tarifs --standalone --skip-tests
```

## 3. Generer les pages apprenant

```bash
mkdir -p src/app/pages/tableau-bord-apprenant
mkdir -p src/app/pages/lecteur-formation
mkdir -p src/app/pages/environnement-lab
mkdir -p src/app/pages/certifications
mkdir -p src/app/pages/profil

ng g c pages/tableau-bord-apprenant --standalone --skip-tests
ng g c pages/lecteur-formation --standalone --skip-tests
ng g c pages/environnement-lab --standalone --skip-tests
ng g c pages/certifications --standalone --skip-tests
ng g c pages/profil --standalone --skip-tests
```

## 4. Generer les pages administration

```bash
mkdir -p src/app/pages/tableau-bord-administration
mkdir -p src/app/pages/administration-formations
mkdir -p src/app/pages/administration-mentors
mkdir -p src/app/pages/administration-utilisateurs
mkdir -p src/app/pages/administration-inscriptions

ng g c pages/tableau-bord-administration --standalone --skip-tests
ng g c pages/administration-formations --standalone --skip-tests
ng g c pages/administration-mentors --standalone --skip-tests
ng g c pages/administration-utilisateurs --standalone --skip-tests
ng g c pages/administration-inscriptions --standalone --skip-tests
```

## 5. Generer les mises en page

```bash
mkdir -p src/app/mises-en-page/publique
mkdir -p src/app/mises-en-page/apprenant
mkdir -p src/app/mises-en-page/administration

ng g c mises-en-page/publique --standalone --skip-tests
ng g c mises-en-page/apprenant --standalone --skip-tests
ng g c mises-en-page/administration --standalone --skip-tests
```

## 6. Generer les composants partages

```bash
mkdir -p src/app/composants/barre-navigation
mkdir -p src/app/composants/barre-laterale
mkdir -p src/app/composants/pied-page
mkdir -p src/app/composants/carte-formation
mkdir -p src/app/composants/carte-mentor
mkdir -p src/app/composants/carte-tarif
mkdir -p src/app/composants/carte-statistique
mkdir -p src/app/composants/carte-progression

ng g c composants/barre-navigation --standalone --skip-tests
ng g c composants/barre-laterale --standalone --skip-tests
ng g c composants/pied-page --standalone --skip-tests
ng g c composants/carte-formation --standalone --skip-tests
ng g c composants/carte-mentor --standalone --skip-tests
ng g c composants/carte-tarif --standalone --skip-tests
ng g c composants/carte-statistique --standalone --skip-tests
ng g c composants/carte-progression --standalone --skip-tests
```

## 7. Generer les services

```bash
mkdir -p src/app/services

ng g s services/authentification
ng g s services/utilisateur
ng g s services/formation
ng g s services/parcours
ng g s services/mentor
ng g s services/inscription
ng g s services/paiement
ng g s services/lab
ng g s services/certification
ng g s services/catalogue-formation
```

## 8. Generer les gardes

```bash
mkdir -p src/app/gardes

ng g guard gardes/authentification
ng g guard gardes/administrateur
ng g guard gardes/apprenant
```

## 9. Creer les modeles et environnements

```bash
mkdir -p src/app/modeles
mkdir -p src/environments
mkdir -p src/assets/images
mkdir -p src/assets/icons
mkdir -p src/assets/mock

touch src/app/modeles/utilisateur.modele.ts
touch src/app/modeles/formation.modele.ts
touch src/app/modeles/mentor.modele.ts
touch src/app/modeles/parcours-formation.modele.ts
touch src/app/modeles/inscription.modele.ts
touch src/app/modeles/certificat.modele.ts
touch src/app/modeles/formule-tarifaire.modele.ts

touch src/environments/environment.ts
touch src/environments/environment.development.ts
touch src/environments/environment.production.ts
```

## 10. Installer les dependances utiles

```bash
npm install bootstrap @angular/material chart.js ng2-charts rxjs lucide-angular aos swiper
```

## 11. Lancer le projet

```bash
npm install
ng serve -o
npm run build
```

## 12. Structure finale conseillee

```text
src/
  app/
    gardes/
    modeles/
    composants/
      barre-navigation/
      barre-laterale/
      pied-page/
      carte-formation/
      carte-mentor/
      carte-tarif/
      carte-statistique/
      carte-progression/
    mises-en-page/
      publique/
      apprenant/
      administration/
    pages/
      accueil/
      inscription/
      liste-formations/
      detail-formation/
      detail-parcours/
      parcours/
      domaines/
      tarifs/
      connexion/
      tableau-bord-apprenant/
      lecteur-formation/
      environnement-lab/
      certifications/
      profil/
      tableau-bord-administration/
      administration-formations/
      administration-mentors/
      administration-utilisateurs/
      administration-inscriptions/
    services/
  environments/
  assets/
    images/
    icons/
    mock/
```
