import { BIO_MAX_LENGTH, getProfileChanges, validateBio } from './validation';

const current = {
  firstName: 'Jean',
  lastName: 'Dupont',
  email: 'jean@dupont.fr',
  bio: null,
};

describe('validateBio', () => {
  it('accepte une bio vide ou à la limite', () => {
    expect(validateBio('')).toBeNull();
    expect(validateBio('x'.repeat(BIO_MAX_LENGTH))).toBeNull();
  });

  it('refuse une bio trop longue', () => {
    expect(validateBio('x'.repeat(BIO_MAX_LENGTH + 1))).not.toBeNull();
  });
});

describe('getProfileChanges', () => {
  it("ne renvoie rien si seuls des espaces ou la casse de l'email changent", () => {
    expect(
      getProfileChanges(
        {
          firstName: ' Jean ',
          lastName: 'Dupont',
          email: 'JEAN@dupont.fr ',
          bio: '   ',
        },
        current,
      ),
    ).toEqual({});
  });

  it('renvoie uniquement les champs modifiés, nettoyés', () => {
    expect(
      getProfileChanges(
        {
          firstName: 'Paul',
          lastName: 'Dupont',
          email: 'jean@dupont.fr',
          bio: ' Joueur ',
        },
        current,
      ),
    ).toEqual({
      firstName: 'Paul',
      bio: 'Joueur',
    });
  });

  it('supprime la bio quand le champ est vidé', () => {
    expect(
      getProfileChanges(
        {
          firstName: 'Jean',
          lastName: 'Dupont',
          email: 'jean@dupont.fr',
          bio: '',
        },
        {
          ...current,
          bio: 'Ancienne bio',
        },
      ),
    ).toEqual({ bio: null });
  });
});
