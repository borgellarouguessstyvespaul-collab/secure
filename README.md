# Secure Message - Chiffrement César

## Description
**Secure Message** est une application mobile développée avec React Native et Expo. Elle permet de sécuriser vos messages en utilisant l'algorithme de cryptographie classique de **Jules César** (décalage cyclique des lettres). 

Cette application offre une interface graphique simple, moderne et intuitive pour chiffrer et déchiffrer des textes, facilitant ainsi la communication sécurisée et confidentielle entre deux utilisateurs qui s'accordent sur une clé de décalage.

---

## Fonctionnalités Principales
- **Chiffrement César** : Transforme un texte clair en un texte chiffré incompréhensible à l'aide d'une clé numérique ajustable.
- **Déchiffrement César** : Restaure le texte original à partir du message chiffré en utilisant la même clé de décalage.
- **Support Multilingue Dynamique** (Créole / Français) : Adapté aux besoins des utilisateurs locaux.
- **Thème Sombre & Clair (Mode Nuit)** : Bascule dynamique et fluide de l'affichage pour un confort visuel optimal.
- **Compteur de caractères** : Affiche en temps réel la taille du message saisi.
- **Bouton de Ré-injection (Re-sezi)** : Permet d'intervertir rapidement le résultat obtenu vers la zone d'entrée pour un traitement inverse immédiat.
- **Copie rapide** : Copie le résultat en un clic dans le presse-papiers (Clipboard).
- **Partage natif** : Envoi direct du message chiffré vers d'autres applications de messagerie grâce à l'API Share native du système d'exploitation.
- **Historique et Navigation** : Navigation par onglets (bas de page) incluant un écran "Istorik" pour suivre, relire et effacer tous les messages récemment chiffrés ou déchiffrés.

---

## Architecture de l'Application
L'application repose sur une architecture simple et robuste :

- **Composants d'interface (UI)** :
  - Zone d'édition de texte (`TextInput` multiligne).
  - Gestionnaire de clé numérique de décalage.
  - Boutons d'actions rapides et ergonomiques.
  - Affichage dynamique du résultat en conteneur en pointillé.
- **Gestion d'état globale** :
  - `message` (Saisie d'entrée)
  - `shift` (Clé de chiffrement)
  - `result` (Message traité final)
  - `isDark` (Thème clair ou sombre)

---

## Guide d'installation et Démarrage

### Prérequis
- Node.js installé sur votre machine
- Expo Go installé sur votre smartphone (Android/iOS) pour tester en temps réel.

### Installation
1. Installez les packages nécessaires dans le projet :
   ```bash
   npm install
   ```

2. Lancez le serveur de développement Expo :
   ```bash
   npm run start
   ```

3. Scannez le QR Code généré dans le terminal avec l'application **Expo Go** pour démarrer l'application sur votre smartphone.
