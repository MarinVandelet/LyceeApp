import lyceesRaw from "../lycees-donnees-generales-v1.json";

export type Lycee = {
  code_uai: string;
  num_siret: number | null;
  code_academie: string;
  academie: string;
  dep: string;
  sigle_uai: string;
  nature_uai: string;
  patronyme: string;
  nom_etablissement: string;
  statut: string;
  contrat_etablissement: string | null;
  adresse_postale: string;
  code_postal: string;
  code_insee: string;
  libelle: string;
  telephone: string | null;
  fax: string | null;
  site_web: string | null;
  mail: string | null;
  ministere_tutelle: string | null;
  internat: string | null;
  annee_construction: number | null;
  date_maj: string;
  position: {
    lon: number;
    lat: number;
  } | null;
};

export const lycees = lyceesRaw as Lycee[];
