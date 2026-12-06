/** Aligné sur le back (PinteFlush-back/src/backend/packages/user/dto.ts). */
export const BIO_MAX_LENGTH = 500;

/** Renvoie un message d'erreur, ou null si la bio est valide (elle est facultative). */
export const validateBio = (bio: string): string | null =>
  bio.trim().length > BIO_MAX_LENGTH ? `La bio doit contenir au plus ${BIO_MAX_LENGTH} caractères.` : null;

export interface ProfileFields {
  firstName: string;
  lastName: string;
  email: string;
  bio: string;
}

export interface ProfileValues {
  firstName: string;
  lastName: string;
  email: string;
  bio: string | null;
}

/**
 * Champs réellement modifiés par rapport au profil actuel, nettoyés comme le fait le back
 * (trim, email en minuscules, bio vide → null).
 */
export const getProfileChanges = (fields: ProfileFields, current: ProfileValues): Partial<ProfileValues> => {
  const next: ProfileValues = {
    firstName: fields.firstName.trim(),
    lastName: fields.lastName.trim(),
    email: fields.email.trim().toLowerCase(),
    bio: fields.bio.trim() || null,
  };
  const changes: Partial<ProfileValues> = {};
  if (next.firstName !== current.firstName) {
    changes.firstName = next.firstName;
  }
  if (next.lastName !== current.lastName) {
    changes.lastName = next.lastName;
  }
  if (next.email !== current.email) {
    changes.email = next.email;
  }
  if (next.bio !== current.bio) {
    changes.bio = next.bio;
  }
  return changes;
};
