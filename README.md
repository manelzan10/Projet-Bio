# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.


# ---------------------------------------------------------------------------------------------

# CryptoBox

## Présentation du projet

CryptoBox est une application web de cryptographie développée avec React pour le Frontend et Python Flask pour le Backend.

Elle permet d'effectuer différentes opérations de chiffrement et de déchiffrement à l'aide de plusieurs algorithmes :

- Chiffrement de César
- Chiffrement par substitution
- Chiffrement par transposition
- Chiffrement de Vigenère

L'application propose également des fonctionnalités de cassage automatique pour certains algorithmes.

## Captures d'écran


### Menu du laboratoire

![Menu du laboratoire](Projet-Bio-main\Projet-Bio-main\Code\CryptoBox\frontend\public\images_crypto\images_crypto\menu.png)

### Chiffrement de César

| Chiffrement | Déchiffrement | Brute force |
|:-----------:|:-------------:|:-----------:|
| ![César - chiffrement](Projet-Bio-main\Projet-Bio-main\Code\CryptoBox\frontend\public\images_crypto/caesar-encrypt.png) | ![César - déchiffrement](Projet-Bio-main\Projet-Bio-main\Code\CryptoBox\frontend\public\images_crypto/caesar-decrypt.png) | ![César - brute force](Projet-Bio-main\Projet-Bio-main\Code\CryptoBox\frontend\public\images_crypto/caesar-brute-force.png) |

### Chiffrement par substitution

| Chiffrement | Déchiffrement | Clé invalide |
|:-----------:|:-------------:|:------------:|
| ![Substitution - chiffrement](Projet-Bio-main\Projet-Bio-main\Code\CryptoBox\frontend\public\images_crypto/substitution-encrypt.png) | ![Substitution - déchiffrement](Projet-Bio-main\Projet-Bio-main\Code\CryptoBox\frontend\public\images_crypto/substitution-decrypt.png) | ![Substitution - clé invalide](Projet-Bio-main\Projet-Bio-main\Code\CryptoBox\frontend\public\images_crypto/substitution-invalid-key.png) |

### Chiffrement par transposition

| Chiffrement | Déchiffrement |
|:-----------:|:-------------:|
| ![Transposition - chiffrement](Projet-Bio-main\Projet-Bio-main\Code\CryptoBox\frontend\public\images_crypto/transposition-encrypt.png) | ![Transposition - déchiffrement](Projet-Bio-main\Projet-Bio-main\Code\CryptoBox\frontend\public\images_crypto/transposition-decrypt.png) |

### Chiffrement de Vigenère

| Chiffrement | Déchiffrement |
|:-----------:|:-------------:|
| ![Vigenère - chiffrement](Projet-Bio-main\Projet-Bio-main\Code\CryptoBox\frontend\public\images_crypto/vigenere-encrypt.png) | ![Vigenère - déchiffrement](Projet-Bio-main\Projet-Bio-main\Code\CryptoBox\frontend\public\images_crypto/vigenere-decrypt.png) |

| Cassage avec longueur de clé | Cassage automatique |
|:----------------------------:|:-------------------:|
| ![Vigenère - crack](Projet-Bio-main\Projet-Bio-main\Code\CryptoBox\frontend\public\images_crypto/vigenere-crack.png) | ![Vigenère - auto crack](Projet-Bio-main\Projet-Bio-main\Code\CryptoBox\frontend\public\images_crypto/vigenere-auto-crack.png) |

## Technologies utilisées

**Backend :**
- Python
- Flask
- Flask-CORS
- Wordfreq

**Frontend :**
- React
- JavaScript
- Vite
- CSS

## Structure du projet


CryptoBox/
│
├── backend/
│   ├── algorithms/
│   ├── venv/
│   ├── app.py
│   └── test_vigenere.py
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
└── README.md


## Installation et lancement du projet

### 1. Prérequis

Avant de lancer le projet, il faut installer :

- Python
- Node.js et npm
- Visual Studio Code (recommandé)

### 2. Lancement du Backend

Le Backend est développé avec Python et Flask.

**Étape 1 : Accéder au dossier Backend**

Ouvrir un terminal PowerShell et exécuter :


cd adresse d acces au backend


**Étape 2 : Créer l'environnement virtuel**

Cette commande est nécessaire uniquement lors de la première installation :


python -m venv venv


**Étape 3 : Activer l'environnement virtuel**


Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\venv\Scripts\Activate.ps1


**Étape 4 : Installer les dépendances**


python -m pip install flask flask-cors wordfreq


**Étape 5 : Démarrer le serveur Flask**


python app.py


Le serveur Backend sera accessible à l'adresse :

http://127.0.0.1:5000/

### 3. Lancement du Frontend

Le Frontend est développé avec React et Vite.

Ouvrir un deuxième terminal PowerShell.

**Étape 1 : Accéder au dossier Frontend**


cd chemin d acces de frontend


**Étape 2 : Installer les dépendances**

Cette commande est nécessaire lors de la première installation :


npm.cmd install


**Étape 3 : Démarrer le serveur de développement**

npm.cmd run dev


Le Frontend sera accessible à l'adresse :

http://localhost:5173/

## Communication entre le Frontend et le Backend

Le Frontend communique avec le Backend à travers une API REST.

L'adresse utilisée pour les requêtes est :


http://127.0.0.1:5000/api/crypto


Les échanges de données sont effectués au format JSON. Flask-CORS permet d'autoriser les requêtes provenant du serveur React.

## Remarque

Pour utiliser correctement l'application, les deux serveurs doivent fonctionner simultanément :

- Le Backend Flask sur le port 5000.
- Le Frontend React sur le port 5173.



**Projet CryptoBox — TwinMinds**
