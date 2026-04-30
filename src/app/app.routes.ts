import { Routes } from '@angular/router';
import { administrateurGuard } from './gardes/administrateur.guard';
import { apprenantGuard } from './gardes/apprenant.guard';
import { AdministrationComponent } from './mises-en-page/administration/administration.component';
import { ApprenantComponent } from './mises-en-page/apprenant/apprenant.component';
import { PubliqueComponent } from './mises-en-page/publique/publique.component';
import { AdministrationFormationsComponent } from './pages/administration-formations/administration-formations.component';
import { AdministrationInscriptionsComponent } from './pages/administration-inscriptions/administration-inscriptions.component';
import { AdministrationMentorsComponent } from './pages/administration-mentors/administration-mentors.component';
import { AdministrationUtilisateursComponent } from './pages/administration-utilisateurs/administration-utilisateurs.component';
import { AccueilComponent } from './pages/accueil/accueil.component';
import { CertificationsComponent } from './pages/certifications/certifications.component';
import { ConnexionComponent } from './pages/connexion/connexion.component';
import { DetailFormationComponent } from './pages/detail-formation/detail-formation.component';
import { DetailParcoursComponent } from './pages/detail-parcours/detail-parcours.component';
import { DomainesComponent } from './pages/domaines/domaines.component';
import { EnvironnementLabComponent } from './pages/environnement-lab/environnement-lab.component';
import { InscriptionComponent } from './pages/inscription/inscription.component';
import { LecteurFormationComponent } from './pages/lecteur-formation/lecteur-formation.component';
import { ListeFormationsComponent } from './pages/liste-formations/liste-formations.component';
import { ParcoursComponent } from './pages/parcours/parcours.component';
import { ProfilComponent } from './pages/profil/profil.component';
import { TableauBordAdministrationComponent } from './pages/tableau-bord-administration/tableau-bord-administration.component';
import { TableauBordApprenantComponent } from './pages/tableau-bord-apprenant/tableau-bord-apprenant.component';
import { TarifsComponent } from './pages/tarifs/tarifs.component';

export const routes: Routes = [
  {
    path: '',
    component: PubliqueComponent,
    children: [
      {
        path: '',
        component: AccueilComponent,
        title: 'GandalLearn | Plateforme de formation IT'
      },
      {
        path: 'connexion',
        component: ConnexionComponent,
        title: 'Connexion | GandalLearn'
      },
      {
        path: 'inscription',
        component: InscriptionComponent,
        title: 'Inscription | GandalLearn'
      },
      {
        path: 'formations',
        component: ListeFormationsComponent,
        title: 'Formations | GandalLearn'
      },
      {
        path: 'formations/:id',
        component: DetailFormationComponent,
        title: 'Detail Formation | GandalLearn'
      },
      {
        path: 'parcours',
        component: ParcoursComponent,
        title: 'Parcours | GandalLearn'
      },
      {
        path: 'parcours/:id',
        component: DetailParcoursComponent,
        title: 'Detail Parcours | GandalLearn'
      },
      {
        path: 'domaines',
        component: DomainesComponent,
        title: 'Domaines | GandalLearn'
      },
      {
        path: 'tarifs',
        component: TarifsComponent,
        title: 'Tarifs | GandalLearn'
      }
    ]
  },
  {
    path: 'apprenant',
    component: ApprenantComponent,
    canActivate: [apprenantGuard],
    children: [
      {
        path: 'tableau-de-bord',
        component: TableauBordApprenantComponent,
        title: 'Tableau de bord apprenant | GandalLearn'
      },
      {
        path: 'lecteur-formation',
        component: LecteurFormationComponent,
        title: 'Lecteur de formation | GandalLearn'
      },
      {
        path: 'lecteur-formation/:id',
        component: LecteurFormationComponent,
        title: 'Lecteur de formation | GandalLearn'
      },
      {
        path: 'environnement-lab',
        component: EnvironnementLabComponent,
        title: 'Environnement Lab | GandalLearn'
      },
      {
        path: 'environnement-lab/:id',
        component: EnvironnementLabComponent,
        title: 'Environnement Lab | GandalLearn'
      },
      {
        path: 'certifications',
        component: CertificationsComponent,
        title: 'Certifications | GandalLearn'
      },
      {
        path: 'profil',
        component: ProfilComponent,
        title: 'Profil | GandalLearn'
      },
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'tableau-de-bord'
      }
    ]
  },
  {
    path: 'administration',
    component: AdministrationComponent,
    canActivate: [administrateurGuard],
    children: [
      {
        path: 'tableau-de-bord',
        component: TableauBordAdministrationComponent,
        title: 'Tableau de bord administration | GandalLearn'
      },
      {
        path: 'formations',
        component: AdministrationFormationsComponent,
        title: 'Administration formations | GandalLearn'
      },
      {
        path: 'mentors',
        component: AdministrationMentorsComponent,
        title: 'Administration mentors | GandalLearn'
      },
      {
        path: 'utilisateurs',
        component: AdministrationUtilisateursComponent,
        title: 'Administration utilisateurs | GandalLearn'
      },
      {
        path: 'inscriptions',
        component: AdministrationInscriptionsComponent,
        title: 'Administration inscriptions | GandalLearn'
      },
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'tableau-de-bord'
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
