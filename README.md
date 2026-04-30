# VPN Monitor

Un tableau de bord complet et moderne développé en React Native (Expo) pour la surveillance des connexions VPN en temps réel.

## 🚀 Description

**VPN Monitor** est une application mobile cross-platform qui vous permet de garder un œil sur l'état de votre connexion VPN, d'analyser le trafic entrant et sortant, et de recevoir des alertes de sécurité intelligentes. Son design repose sur un style "Glassmorphism" élégant adapté aux modes clair et sombre.

## ✨ Fonctionnalités Principales

- **État du VPN en temps réel :** Surveillez le statut de votre connexion (Connecté, Déconnecté, Instable), la latence, et la perte de paquets.
- **Analyse du trafic :** Suivez la bande passante utilisée en upload et download, ainsi que les vitesses de transfert en temps réel.
- **Alertes de Sécurité (Alert Engine) :** Recevez des notifications intelligentes en cas d'accès non autorisé, de changement de serveur, de dégradation de la sécurité, ou d'activité suspecte.
- **Système Multilingue (i18n) :** Disponible en Français (par défaut), Anglais et Malgache.
- **Thèmes (Dark/Light mode) :** Support complet des thèmes système avec des composants personnalisés (GlassCard, Badge).

## 🛠️ Stack Technique

- **Framework :** [React Native](https://reactnative.dev/) avec [Expo](https://expo.dev/) (Expo Router)
- **Langage :** [TypeScript](https://www.typescriptlang.org/)
- **Composants UI :** Composants natifs personnalisés, `expo-linear-gradient`, `expo-vector-icons`
- **Tests :** `jest`, `react-test-renderer`
- **Linting & Formatage :** `eslint`, `prettier`

## 📦 Installation et Lancement

1. Clonez ce dépôt :
   ```bash
   git clone https://github.com/tsioritony27-cmyk/vpn.git
   cd vpn
   ```

2. Installez les dépendances :
   ```bash
   npm install
   ```

3. Lancez l'application :
   ```bash
   npm start
   ```

## 📜 Scripts Disponibles

- `npm start` : Démarre le serveur Expo (pour lancer sur iOS, Android, ou Web).
- `npm run android` : Démarre directement l'application sur un émulateur ou appareil Android.
- `npm run ios` : Démarre directement l'application sur le simulateur iOS.
- `npm run web` : Ouvre l'application dans votre navigateur.
- `npm run typecheck` : Vérifie les erreurs de types TypeScript sans compiler.
- `npm run doctor` : Vérifie que les dépendances d'Expo sont correctes et compatibles.

## 🧪 Tests

Les tests unitaires sont placés dans les dossiers `__tests__` respectifs des composants, des hooks et des services. Pour lancer vos tests, si Jest est configuré dans vos scripts, vous pouvez utiliser :
```bash
npm test
```

## 🔒 Confidentialité

L'application intègre des pratiques de stockages sécurisés locales via `expo-secure-store` pour l'authentification et ne conserve que les données strictement nécessaires localement.
