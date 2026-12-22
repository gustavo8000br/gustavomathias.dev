export type Education = {
  institution: string;
  course: string;
  modality: string;
  period: string;
};

/**
 * Formação acadêmica exibida no site e no currículo em PDF. Vazia por ora.
 */
export const education: readonly Education[] = [];
