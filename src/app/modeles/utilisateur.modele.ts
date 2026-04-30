export interface UtilisateurModele {
  id: string;
  nom: string;
  email: string;
  role: 'visiteur' | 'apprenant' | 'administrateur' | 'mentor';
}
