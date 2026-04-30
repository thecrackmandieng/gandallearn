export interface ModuleFormation {
  titre: string;
  duree: string;
  format: string;
}

export interface ParcoursFormation {
  id: string;
  titre: string;
  niveau: string;
  public: string;
  objectif: string;
  competences: string[];
  modules: ModuleFormation[];
}
