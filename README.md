# PinteFlush

Jeu de poker en réalité augmentée (Expo / React Native, Android) — projet Ynov
Go!. Backend : [PinteFlush-back](../PinteFlush-back) (Colyseus + Express).

## Prérequis

- Node ≥ 24, JDK 17, Android SDK (voir « Problèmes »).
- Un téléphone Android compatible ARCore (la RA ne fonctionne pas sur
  émulateur), avec le débogage USB activé.
- Le backend lancé.

## Installation

```bash
npm install            # installe aussi les hooks Husky (script prepare)
cp .env.example .env   # voir « Joindre le backend depuis le téléphone »
```

Le dossier `android/` est généré (Continuous Native Generation) et non versionné
: ne jamais le modifier à la main.

## Lancement

La RA (Viro) exige du code natif : Expo Go ne suffit pas, il faut une
development build.

Première fois, ou après un changement de dépendance native, de `app.json` ou de
plugin Expo :

```bash
npx expo prebuild -p android --clean   # régénère android/
npm run android                        # build + installation sur le téléphone (expo run:android)
```

> Sous Windows, lancer ces commandes depuis un chemin court (voir « Problèmes
> »). Le fichier `android/local.properties` est à recréer après chaque
> `prebuild --clean`.

Pour ajouter un paquet : `npx expo install <paquet>` (versions compatibles avec
le SDK).

### Joindre le backend depuis le téléphone

Sur le téléphone, `localhost` désigne le téléphone lui-même, pas le PC. Deux
solutions :

**En USB (recommandé)** : garder `localhost` dans `.env` et rediriger le port du
backend vers le PC, à refaire à chaque branchement du câble :

```bash
adb reverse tcp:2567 tcp:2567
adb reverse --list   # vérifie que la redirection est active
```

**En Wi-Fi** : mettre l'IP LAN du PC (`ipconfig`, adresse `192.168.x.x`, pas
celle de WSL en `172.x`) dans `.env`, téléphone et PC sur le même réseau :

```properties
EXPO_PUBLIC_API_URL=http://192.168.x.x:2567
EXPO_PUBLIC_WS_URL=ws://192.168.x.x:2567
```

Il faut aussi autoriser le port dans le pare-feu Windows (PowerShell en
administrateur) :

```powershell
New-NetFirewallRule -DisplayName "PinteFlush back 2567" -Direction Inbound -Protocol TCP -LocalPort 2567 -Action Allow -Profile Private
```

Les variables `EXPO_PUBLIC_*` sont figées au bundle : après une modification de
`.env`, relancer Metro avec `npx expo start --dev-client --clear`.

### Comptes de test

`npm run db:seed` dans PinteFlush-back crée 25 joueurs et 14 parties terminées
(à Nantes et à Treillières), rejouable sur une base existante :

- `joueur01@seed.pinteflush.dev` … `joueur25@seed.pinteflush.dev`, mot de passe
  `pinteflush-seed-password` ;
- `joueur01` a joué toutes les parties : historique sur plusieurs pages.

Les terrains de la carte sont ceux à moins de 1 km de la position du téléphone.

## Build de l'APK

APK Android installable (sans serveur Metro), via EAS dans le cloud :

```bash
npx eas-cli@latest build -p android --profile preview
```

Ou localement (JDK 17 + Android SDK requis) :

```bash
npx expo prebuild -p android --clean
cd android && ./gradlew assembleRelease
# APK : android/app/build/outputs/apk/release/app-release.apk
```

Les `EXPO_PUBLIC_*` étant figées au build, renseigner l'URL du backend joignable
par les téléphones avant de le lancer : dans `eas.json` (profil `preview`, champ
`env`) pour EAS, qui n'envoie pas `.env` ; dans `.env` pour un build local. Le
HTTP en clair est autorisé via `expo-build-properties`, le temps que le backend
n'ait pas de HTTPS.

## Qualité

```bash
npm run lint           # ESLint (expo lint)
npm run lint:fix       # ESLint avec correction automatique
npm run format         # Prettier : formate tout le projet
npm run format:check   # Prettier : vérifie sans modifier (CI)
npm run fix            # eslint --fix + prettier sur src/
npm run typecheck      # vérification TypeScript
npm test               # tests Jest
npm run test:coverage  # tests avec couverture
npm run check          # format:check + lint + typecheck + tests (= la CI)
```

## Architecture

### Couches

Imports autorisés dans un seul sens (appliqué par ESLint) :

```
app/  ─────►  navigation/  ─────►  features/<x>  ─────►  shared/
(composition)   (écrans → routes)   (une par domaine)     (briques communes)
```

- `shared/` ne dépend de rien d'autre dans `src/`.
- `features/` dépend de `shared/` et, via leur `index.ts`, d'autres features.
- `navigation/` assemble les écrans des features ; `app/` assemble le tout.

### Une feature

```
features/<feature>/
  index.ts        API publique (écrans, stores, hooks exportés)
  screens/        écrans fins : composition uniquement
  components/     composants propres à la feature
  hooks/          logique réutilisable (état local, effets)
  store/          stores zustand
  services/       appels API et services natifs de la feature
  <nom>.types.ts  types de la feature
```

Créer uniquement les dossiers utiles.

### Navigation

`RootNavigator` choisit `Auth` / `App` selon `authStore.status`. `MainTabs`
(Jouer, Club — classement, historique et carte —, Profil) vit dans `AppStack`
avec les écrans de partie (scan, salle d'attente, partie RA, fin de partie) et
les écrans de profil / réglages.

Deep link d'invitation : `pinteflush://join/<JETON>` inscrit à la partie puis
ouvre sa salle d'attente (après connexion si besoin). L'invitation est à usage
unique et expire au bout de 2 minutes.

## Conventions Git

Hooks Husky (mêmes conventions que PinteFlush-back) :

- `pre-commit` : lint-staged (ESLint --fix + Prettier sur les fichiers stagés).
- `commit-msg` : `FEATURE - description` — FEATURE en MAJUSCULES, description de
  7 à 60 caractères. Ex. : `AUTH - Écran de connexion`.

## Tests

```bash
npm test               # tous les tests, une seule commande (aussi lancée en CI)
npm run test:coverage  # avec rapport de couverture
```

Jest + React Native Testing Library 14 (API asynchrone : `await render`,
`await fireEvent.press`). Les tests sont placés à côté du code (`*.test.ts(x)`)
:

- **Unitaires** : utilitaires et validation (`gameCode`, `legalActions`,
  `mapping`, `formatGame`, `base64`, validation du profil), services avec API
  simulée (`historyService`, `leaderboardService`).
- **Intégration** : parcours de connexion complet
  (`src/navigation/AuthNavigator.test.tsx` : navigation réelle, store zustand
  réel, API simulée — validation, succès, refus serveur, lien vers
  l'inscription).
- **Composants** : `GameSummaryCard`, `SelectField`, hooks branchés sur l'API
  simulée (`useGameHistory`, `useLeaderboard`).

Les capacités natives et réseau (position, caméra, RA, client Colyseus, API)
sont isolées dans les dossiers `services/` des features pour être substituées
dans les tests.

## Crédits

Cartes © contributeurs OpenStreetMap, tuiles OpenFreeMap.

## Règles du jeu

PinteFlush est un **Texas Hold'em No Limit** de 2 à 3 joueurs réunis au même
endroit. Chacun voit la table de poker posée en réalité augmentée sur une
surface plane devant lui ; le serveur de jeu (Colyseus) détient l'état de la
partie et applique les règles, les téléphones n'envoient que des intentions.

**Lancer une partie**

1. Un joueur crée la partie : un QR code d'invitation (lien
   `pinteflush://join/<JETON>`, usage unique, 2 minutes) s'affiche.
2. Les autres le scannent depuis « Rejoindre une partie » ; à moins de 1 km, ils
   arrivent dans la salle d'attente.
3. L'hôte lance la partie ; chaque joueur pose la table en RA.

**Déroulement**

- Chaque joueur commence avec **1 000 jetons**. Blindes : **10 / 20**.
- À chaque main : 2 cartes privées par joueur, puis flop (3 cartes), turn et
  river, avec un tour d'enchères avant chaque étape.
- À son tour, un joueur peut **se coucher**, **checker**, **suivre** ou
  **relancer** (au moins la grosse blinde ou la dernière relance) ; tapis
  possible.
- Chaque tour dure **30 s** : sans action, le joueur checke si c'est possible,
  sinon il se couche.
- Au showdown, la meilleure combinaison de 5 cartes remporte le pot (pots
  secondaires gérés en cas de tapis).
- Un joueur sans jetons est éliminé ; **le dernier joueur avec des jetons gagne
  la partie**.
- Un joueur déconnecté a **30 s** pour revenir avant d'être considéré comme
  ayant abandonné.

**Classement** : à la fin de la partie, le classement final met à jour le score
**ELO** de chaque joueur (facteur K = 32), visible dans le profil et le
classement global.

## Problèmes

### `SDK location not found` (Android)

Gradle échoue avec « SDK location not found » lorsqu'il ne trouve pas le SDK
Android.

Solution : créer le fichier `android/local.properties` (non versionné, car
`android/` est généré) avec le chemin de ton SDK :

```properties
sdk.dir=C:/Users/<utilisateur>/AppData/Local/Android/Sdk
```

Alternative : définir la variable d'environnement `ANDROID_HOME` vers ce même
dossier. Le fichier est à recréer après un `expo prebuild --clean`, sauf si
`ANDROID_HOME` est définie.

### `adb: command not found`

`adb` est installé avec le SDK Android mais son dossier n'est pas dans le
`PATH`. L'ajouter une fois pour toutes (PowerShell, puis rouvrir le terminal et
VS Code) :

```powershell
[Environment]::SetEnvironmentVariable("Path", [Environment]::GetEnvironmentVariable("Path", "User") + ";$env:LOCALAPPDATA\Android\Sdk\platform-tools", "User")
```

Si besoin, l'appeler par son chemin complet :
`"$LOCALAPPDATA/Android/Sdk/platform-tools/adb.exe" reverse tcp:2567 tcp:2567`.

### `Filename longer than 260 characters` (build Android sous Windows)

Le build natif (CMake/ninja) échoue si un chemin dépasse 260 caractères, ce qui
arrive facilement avec un projet dans OneDrive.

Solution sans déplacer le projet : créer un lecteur virtuel sur le dossier
**parent** et lancer les commandes depuis celui-ci.

```powershell
subst P: "C:\Users\<utilisateur>\...\React-Native"
cd P:\PinteFlush-app
npx expo run:android
```

- Le lecteur disparaît au redémarrage : refaire le `subst`.
- Si l'erreur persiste, supprimer `android/app/.cxx` (cache CMake conservant
  l'ancien chemin) puis relancer.
