export interface InscriptionModele {
  id: string;
  utilisateurId: string;
  formationId: string;
  statut: 'active' | 'terminee' | 'en-attente';
}
