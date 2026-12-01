/** Règles alignées sur le back (PinteFlush-back/src/backend/core/utils/validation.ts et auth/dto.ts). */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMAIL_MAX_LENGTH = 254;
export const PASSWORD_MIN_LENGTH = 20;
/** bcrypt ignore tout ce qui dépasse 72 octets : le back refuse au-delà à l'inscription. */
export const PASSWORD_MAX_BYTES = 72;
export const NAME_MAX_LENGTH = 100;

/** Renvoie un message d'erreur, ou null si l'email est valide. */
export const validateEmail = (email: string): string | null => {
  const value = email.trim();
  if (value === '') {
    return "L'email est requis.";
  }
  if (value.length > EMAIL_MAX_LENGTH || !EMAIL_REGEX.test(value)) {
    return "Format d'email invalide.";
  }
  return null;
};

/** Renvoie un message d'erreur, ou null si le mot de passe est valide. */
export const validatePassword = (password: string): string | null => {
  if (password === '') {
    return 'Le mot de passe est requis.';
  }
  if (password.length < PASSWORD_MIN_LENGTH) {
    return `Le mot de passe doit contenir au moins ${PASSWORD_MIN_LENGTH} caractères.`;
  }
  return null;
};

/** Comme validatePassword, avec la limite de taille imposée à la création du compte. */
export const validateNewPassword = (password: string): string | null => {
  const error = validatePassword(password);
  if (error) {
    return error;
  }
  if (new TextEncoder().encode(password).length > PASSWORD_MAX_BYTES) {
    return `Le mot de passe ne doit pas dépasser ${PASSWORD_MAX_BYTES} octets.`;
  }
  return null;
};

/** Renvoie un message d'erreur, ou null si la confirmation correspond. */
export const validatePasswordConfirmation = (password: string, confirmation: string): string | null => {
  if (confirmation === '') {
    return 'La confirmation est requise.';
  }
  if (confirmation !== password) {
    return 'Les mots de passe ne correspondent pas.';
  }
  return null;
};

/** Renvoie un message d'erreur, ou null si le prénom / nom est valide. */
export const validateName = (name: string, label: string): string | null => {
  const value = name.trim();
  if (value === '') {
    return `Le ${label} est requis.`;
  }
  if (value.length > NAME_MAX_LENGTH) {
    return `Le ${label} ne doit pas dépasser ${NAME_MAX_LENGTH} caractères.`;
  }
  return null;
};
