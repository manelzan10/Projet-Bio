
# CryptoBox

## Présentation du projet

CryptoBox est une application web de cryptographie développée avec React pour le Frontend et Python Flask pour le Backend.

Elle permet d'effectuer différentes opérations de chiffrement, de déchiffrement, de cassage et de hachage à travers une interface interactive.

### Cryptographie classique

- Chiffrement de César
- Chiffrement par substitution
- Chiffrement par transposition
- Chiffrement de Vigenère
- Cassage par force brute
- Cassage par analyse fréquentielle

### Cryptographie asymétrique

- Génération des clés RSA
- Chiffrement RSA
- Déchiffrement RSA
- Cassage RSA par factorisation

### Fonctions de hachage

- Hachage de texte avec SHA-256
- Hachage de fichiers avec SHA-256
- Comparaison de fichiers
- Recherche de mots de passe par force brute

L'objectif du projet est de comprendre et d'expérimenter les différents mécanismes de cryptographie classique, de cryptographie asymétrique et de hachage.

**Équipe : TwinMinds**

**Développé par : Silya SADI et Manel ZANOUN**

---

## Captures d'écran

### Menu du laboratoire

![Menu du laboratoire](Code/CryptoBox/frontend/public/images_crypto/images_crypto/menu.png)

### Chiffrement de César

| Chiffrement | Déchiffrement | Brute force |
|:-----------:|:-------------:|:-----------:|
| ![César - chiffrement](Code/CryptoBox/frontend/public/images_crypto/images_crypto/caesar-encrypt.png) | ![César - déchiffrement](Code/CryptoBox/frontend/public/images_crypto/images_crypto/caesar-decrypt.png) | ![César - brute force](Code/CryptoBox/frontend/public/images_crypto/images_crypto/caesar-brute-force.png) |

### Chiffrement par substitution

| Chiffrement | Déchiffrement | Clé invalide |
|:-----------:|:-------------:|:------------:|
| ![Substitution - chiffrement](Code/CryptoBox/frontend/public/images_crypto/images_crypto/substitution-encrypt.png) | ![Substitution - déchiffrement](Code/CryptoBox/frontend/public/images_crypto/images_crypto/substitution-decrypt.png) | ![Substitution - clé invalide](Code/CryptoBox/frontend/public/images_crypto/images_crypto/substitution-invalid-key.png) |

### Chiffrement par transposition

| Chiffrement | Déchiffrement |
|:-----------:|:-------------:|
| ![Transposition - chiffrement](Code/CryptoBox/frontend/public/images_crypto/images_crypto/transposition-encrypt.png) | ![Transposition - déchiffrement](Code/CryptoBox/frontend/public/images_crypto/images_crypto/transposition-decrypt.png) |

### Chiffrement de Vigenère

| Chiffrement | Déchiffrement |
|:-----------:|:-------------:|
| ![Vigenère - chiffrement](Code/CryptoBox/frontend/public/images_crypto/images_crypto/vigenere-encrypt.png) | ![Vigenère - déchiffrement](Code/CryptoBox/frontend/public/images_crypto/images_crypto/vigenere-decrypt.png) |

| Cassage avec longueur de clé | Cassage automatique |
|:----------------------------:|:-------------------:|
| ![Vigenère - crack](Code/CryptoBox/frontend/public/images_crypto/images_crypto/vigenere-crack.png) | ![Vigenère - auto crack](Code/CryptoBox/frontend/public/images_crypto/images_crypto/vigenere-auto-crack.png) |


### Chiffrement RSA

| Génération des clés | Chiffrement |
|:-------------------:|:-----------:|
| ![RSA - génération des clés](Code/CryptoBox/frontend/public/images_crypto/images_crypto/rsa_key.png) | ![RSA - chiffrement](Code/CryptoBox/frontend/public/images_crypto/images_crypto/rsa_encrypt.png) |

| Déchiffrement | Cassage RSA |
|:-------------:|:-----------:|
| ![RSA - déchiffrement](Code/CryptoBox/frontend/public/images_crypto/images_crypto/rsa_decrypt.png) | ![RSA - cassage](Code/CryptoBox/frontend/public/images_crypto/images_crypto/rsa_crack.png) |

### SHA-256 Hash

| Hachage de texte | Hachage de fichier |
|:----------------:|:------------------:|
| ![SHA-256 - texte](Code/CryptoBox/frontend/public/images_crypto/images_crypto/hash_text.png) | ![SHA-256 - fichier](Code/CryptoBox/frontend/public/images_crypto/images_crypto/hash_fichier.png) |

| Comparaison de fichiers | Recherche de mot de passe |
|:-----------------------:|:-------------------------:|
| ![SHA-256 - comparaison](Code/CryptoBox/frontend/public/images_crypto/images_crypto/hash_deux_fichiers.png) | ![SHA-256 - recherche de mot de passe](Code/CryptoBox/frontend/public/images_crypto/images_crypto/hash_psw.png) |


---

## TP1 — Cryptographie classique

### 1. Chiffrement de César

Le chiffrement de César consiste à décaler chaque lettre du message d'un nombre fixe de positions dans l'alphabet.

Chaque lettre est représentée par un entier compris entre 0 et 25.

#### Formule de chiffrement

$$C_i = (P_i + k) \mod 26$$

#### Formule de déchiffrement

$$P_i = (C_i - k) \mod 26$$

Avec :

- P : lettre du message original.
- C : lettre du message chiffré.
- k : clé représentant le décalage.
- i : position de la lettre.

#### Exemple

- Message : BONJOUR
- Clé : 3
- Message chiffré : ERQMRXU

#### Cassage par force brute

Le cassage par force brute consiste à tester les 25 décalages non nuls possibles afin de retrouver le message original.

L'application affiche les différentes possibilités de déchiffrement.

---

### 2. Chiffrement par substitution

Le chiffrement par substitution consiste à remplacer chaque lettre de l'alphabet par une autre lettre selon une clé de substitution.

La clé doit contenir exactement 26 lettres différentes.

#### Exemple de clé

```text
Alphabet original : ABCDEFGHIJKLMNOPQRSTUVWXYZ
Clé               : ZXMOBQEWVFTSAUDJYINCGHLKRP
```

Le chiffrement remplace chaque lettre par la lettre correspondante dans la clé.

Le déchiffrement effectue l'opération inverse.

#### Validation de la clé

L'application vérifie que :

- La clé contient exactement 26 lettres.
- Toutes les lettres sont différentes.
- La clé contient uniquement les lettres de l'alphabet.

Si la clé est invalide, un message d'erreur est affiché.

---

### 3. Chiffrement par transposition

Le chiffrement par transposition consiste à modifier l'ordre des lettres du message sans modifier les lettres elles-mêmes.

#### Étapes du chiffrement

1. Choisir un mot-clé.
2. Écrire le message dans une matrice, ligne par ligne.
3. Utiliser les lettres du mot-clé comme titres des colonnes.
4. Compléter les cases vides avec la lettre X si nécessaire.
5. Trier les colonnes selon l'ordre alphabétique du mot-clé.
6. Lire les colonnes dans le nouvel ordre pour obtenir le message chiffré.

#### Étapes du déchiffrement

1. Déterminer le nombre de colonnes à partir de la clé.
2. Reconstruire la matrice.
3. Retrouver l'ordre initial des colonnes.
4. Lire les lignes pour récupérer le message original.

---

## TP2 — Chiffrement de Vigenère

### 1. Principe du chiffrement

Le chiffrement de Vigenère est un chiffrement polyalphabétique qui utilise un mot-clé pour appliquer différents décalages aux lettres du message.

Chaque lettre est représentée par une valeur numérique comprise entre 0 et 25.

```text
A = 0, B = 1, C = 2, ..., Z = 25
```

La clé est répétée afin de couvrir toutes les lettres du message.

### 2. Formule de chiffrement

$$C_i = (P_i + K_i) \mod 26$$

### 3. Formule de déchiffrement

$$P_i = (C_i - K_i) \mod 26$$

Avec :

- P_i : valeur numérique de la lettre originale.
- C_i : valeur numérique de la lettre chiffrée.
- K_i : valeur numérique de la lettre correspondante de la clé.
- i : position de la lettre.
- mod 26 : permet de rester dans les limites de l'alphabet.

### 4. Exemple de chiffrement

- Message : BONJOUR
- Clé : CLE

| Message original | B | O | N | J | O | U | R |
|:----------------:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Valeur du message | 1 | 14 | 13 | 9 | 14 | 20 | 17 |
| Clé répétée | C | L | E | C | L | E | C |
| Valeur de la clé | 2 | 11 | 4 | 2 | 11 | 4 | 2 |
| Résultat modulo 26 | 3 | 25 | 17 | 11 | 25 | 24 | 19 |
| Message chiffré | D | Z | R | L | Z | Y | T |

Résultat du chiffrement : `DZRLZYT`

Les espaces, les chiffres et les caractères spéciaux sont conservés.

La clé avance uniquement lorsqu'une lettre est traitée.

---

## Cassage du chiffrement de Vigenère

### 1. Cassage avec une longueur de clé connue

Le casseur de Vigenère permet de retrouver une clé candidate et de déchiffrer un message sans connaître la clé originale.

Lorsque la longueur de la clé est connue, l'algorithme utilise l'analyse fréquentielle.

Chaque groupe de lettres chiffrées avec la même lettre de la clé correspond à un chiffrement de César.

#### Étapes du casseur

1. Récupérer le message chiffré.
2. Récupérer la longueur L de la clé.
3. Extraire les lettres du message.
4. Répartir les lettres en L groupes selon leurs positions.
5. Calculer la fréquence des lettres dans chaque groupe.
6. Identifier la lettre la plus fréquente de chaque groupe.
7. Supposer que cette lettre correspond à la lettre E, généralement la plus fréquente en français.
8. Calculer le décalage de chaque groupe.
9. Reconstituer la clé de Vigenère.
10. Déchiffrer le message avec la clé retrouvée.

#### Formule de calcul du décalage

$$K_j = (F_j - 4) \mod 26$$

Avec :

- K_j : décalage correspondant à la position j de la clé.
- F_j : valeur numérique de la lettre la plus fréquente du groupe.
- 4 : valeur numérique de la lettre E.
- j : indice du groupe.

#### Exemple de répartition

Message chiffré : DZRLZYT

Longueur de clé supposée : L = 3

| Groupe 1 | Groupe 2 | Groupe 3 |
|:--------:|:--------:|:--------:|
| D | Z | R |
| L | Z | Y |
| T | | |

Chaque groupe est analysé séparément afin de déterminer une lettre candidate de la clé.

Cet exemple illustre la répartition des lettres. Un message aussi court ne garantit pas un cassage correct.

### 2. Cassage automatique (crack_auto)

La fonction `crack_auto` permet de rechercher une clé lorsque ni la clé ni sa longueur ne sont connues.

Contrairement au casseur classique, l'utilisateur n'a pas besoin de fournir la longueur de la clé.

#### Principe général du cassage automatique

1. Récupérer le message chiffré.
2. Considérer plusieurs longueurs de clé candidates.
3. Répartir les lettres en groupes pour chaque longueur.
4. Appliquer l'analyse fréquentielle.
5. Reconstituer une clé candidate.
6. Déchiffrer le message avec cette clé.
7. Évaluer les résultats obtenus.
8. Sélectionner le résultat considéré comme le plus plausible.
9. Retourner le message déchiffré, la clé et sa longueur.

#### Choix de la longueur de clé

Le principe du cassage automatique consiste à comparer les résultats associés aux différentes longueurs de clé candidates.

La longueur retenue est celle qui correspond au meilleur résultat selon le critère d'évaluation utilisé par l'algorithme.

La longueur obtenue constitue une estimation de la longueur de la clé originale.

Le critère exact de classement et la plage des longueurs testées restent à préciser à partir du code source de `crack_auto`.

#### Résultats retournés

- `message` : message déchiffré.
- `key` : clé retrouvée.
- `key_length` : longueur de la clé retrouvée.

### 3. Limites du casseur de Vigenère

L'analyse fréquentielle est généralement plus efficace sur les messages longs, car les fréquences des lettres sont plus représentatives.

Pour les messages courts, la lettre E n'est pas nécessairement la lettre la plus fréquente.

Le cassage automatique ne garantit donc pas de retrouver systématiquement la clé originale.

---

## TP3 — Cryptographie asymétrique et hachage

## Chiffrement RSA

RSA est un algorithme de cryptographie asymétrique qui utilise deux clés différentes :

- Une clé publique pour le chiffrement.
- Une clé privée pour le déchiffrement.

CryptoBox propose quatre opérations RSA :

- Generate Keys
- Encrypt
- Decrypt
- Crack RSA

### 1. Génération des clés RSA (Generate Keys)

#### Étapes de génération

1. Choisir deux nombres premiers distincts p et q.
2. Calculer le module n.
3. Calculer l'indicatrice d'Euler phi(n).
4. Choisir un exposant public e premier avec phi(n), tel que 1 < e < phi(n).
5. Calculer l'exposant privé d, inverse modulaire de e.

#### Formules

Calcul du module :

$$n = p \times q$$

Calcul de l'indicatrice d'Euler :

$$\phi(n) = (p-1)(q-1)$$

Condition sur l'exposant public :

$$\gcd(e,\phi(n)) = 1$$

Calcul de l'exposant privé :

$$e \times d \equiv 1 \pmod{\phi(n)}$$

Les clés obtenues sont :

- Clé publique : (n, e)
- Clé privée : (n, d)

#### Exemple

| Paramètre | Valeur |
|-----------|--------|
| p | 61 |
| q | 53 |
| e | 17 |
| n | 3233 |
| phi(n) | 3120 |
| d | 2753 |

Résultats :

- Clé publique : (3233, 17)
- Clé privée : (3233, 2753)

### 2. Chiffrement RSA (Encrypt)

Le chiffrement RSA utilise la clé publique (n, e).

Dans CryptoBox, chaque lettre est convertie en une valeur numérique comprise entre 0 et 25.

```text
A = 0, B = 1, C = 2, ..., Z = 25
```

#### Formule de chiffrement

$$C = M^e \mod n$$

Avec :

- M : valeur numérique de la lettre originale.
- C : valeur chiffrée.
- e : exposant public.
- n : module RSA.

La valeur M doit être inférieure à n.

#### Exemple

- Message : BSD
- n : 14453
- e : 5

| Lettre | Valeur numérique | Valeur chiffrée |
|:------:|:----------------:|:----------------:|
| B | 1 | 1 |
| S | 18 | 10678 |
| D | 3 | 243 |

Résultat :

```text
1 10678 243
```

L'application affiche également les détails du chiffrement de chaque lettre.

### 3. Déchiffrement RSA (Decrypt)

Le déchiffrement RSA utilise la clé privée (n, d).

#### Formule de déchiffrement

$$M = C^d \mod n$$

Avec :

- C : valeur chiffrée.
- M : valeur numérique originale.
- d : exposant privé.
- n : module RSA.

#### Étapes du déchiffrement

1. Saisir le module n.
2. Saisir l'exposant privé d.
3. Saisir les valeurs chiffrées.
4. Appliquer la formule de déchiffrement à chaque valeur.
5. Convertir les valeurs numériques obtenues en lettres.
6. Afficher le message déchiffré.

#### Exemple

- n : 24523
- d : 8803

Message chiffré :

```text
19799 3794 12730 14372 5486 2048 2832 3794
```

Résultat affiché :

```text
VGHUDCFG
```

L'application affiche également les différentes étapes du déchiffrement.

### 4. Cassage RSA (Crack RSA)

Le casseur RSA permet de retrouver la clé privée à partir de la clé publique lorsque le module n est suffisamment petit pour être factorisé.

#### Étapes du casseur RSA

1. Récupérer la clé publique (n, e).
2. Factoriser le module n.
3. Retrouver les nombres premiers p et q.
4. Calculer l'indicatrice d'Euler phi(n).
5. Calculer l'inverse modulaire de e.
6. Retrouver l'exposant privé d.
7. Reconstituer la clé privée (n, d).
8. Déchiffrer les valeurs chiffrées.
9. Convertir les résultats numériques en lettres.

#### Exemple

Clé publique :

- n : 14453
- e : 5

Factorisation :

$$14453 = 97 \times 149$$

Calcul de l'indicatrice d'Euler :

$$\phi(n) = (97-1)(149-1) = 14208$$

Calcul de l'exposant privé :

$$d = 8525$$

Clé privée retrouvée :

```text
(n = 14453, d = 8525)
```

Message chiffré :

```text
4758 3463 8364 5887 7960 7960 9968 8364
```

Message déchiffré affiché :

```text
XRWUQQNW
```

### 5. Limites du casseur RSA

La factorisation est réalisable lorsque le module n est petit.

Lorsque les nombres premiers utilisés sont suffisamment grands, la factorisation devient extrêmement difficile avec les méthodes classiques connues.

Le chiffrement RSA utilisé dans CryptoBox est une version pédagogique qui traite les lettres individuellement, sans mécanisme de padding sécurisé.

Le chiffrement déterministe lettre par lettre est également vulnérable à la comparaison des valeurs chiffrées.

Cette implémentation ne doit pas être utilisée pour protéger des données sensibles dans un environnement réel.

---

## Fonction de hachage SHA-256

SHA-256 (Secure Hash Algorithm 256 bits) est une fonction de hachage cryptographique qui transforme des données de taille quelconque en une empreinte numérique de taille fixe.

L'empreinte SHA-256 possède :

- 256 bits.
- 32 octets.
- 64 caractères hexadécimaux.

Contrairement au chiffrement, le hachage est une opération à sens unique.

Il n'existe pas de clé permettant de déchiffrer directement une empreinte SHA-256.

CryptoBox propose quatre fonctionnalités :

- Text
- File
- Compare Files
- Find Password

### 1. Hachage de texte (Text)

Cette fonctionnalité permet de calculer l'empreinte SHA-256 d'un texte saisi par l'utilisateur.

Le texte peut également être vide.

#### Formule

$$H = SHA256(M)$$

Avec :

- M : message original.
- H : empreinte numérique.

#### Exemple

Message :

```text
hello
```

Empreinte SHA-256 :

```text
2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824
```

Une petite modification du message entraîne généralement une modification importante de l'empreinte obtenue.

Ce phénomène est appelé effet avalanche.

### 2. Hachage de fichier (File)

Cette fonctionnalité permet de calculer l'empreinte SHA-256 d'un fichier.

#### Étapes

1. Sélectionner un fichier.
2. Lire son contenu sous forme binaire.
3. Calculer son empreinte SHA-256.
4. Afficher l'empreinte sous forme hexadécimale.

Cette opération permet notamment de vérifier l'intégrité d'un fichier en comparant son empreinte à une empreinte de référence fiable.

#### Exemple

Nom du fichier : `TEST1.txt`

Contenu du fichier :

```text
hello
```

Taille : 5 octets.

Empreinte obtenue :

```text
2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824
```

Le résultat est identique au hachage du texte `hello`, car le contenu binaire est identique.

### 3. Comparaison de fichiers (Compare Files)

Cette fonctionnalité permet de comparer deux fichiers à partir de leurs empreintes SHA-256.

#### Étapes

1. Sélectionner un premier fichier.
2. Sélectionner un deuxième fichier.
3. Calculer l'empreinte SHA-256 de chaque fichier.
4. Comparer les deux empreintes.
5. Afficher le résultat de la comparaison.

#### Interprétation des résultats

- Empreintes identiques : les fichiers sont considérés comme identiques avec une très forte probabilité.
- Empreintes différentes : les fichiers sont différents.

#### Exemple

| Caractéristique | Premier fichier | Deuxième fichier |
|-----------------|-----------------|------------------|
| Nom | TEST1.txt | TEST2.txt |
| Contenu | hello | hello |
| Taille | 5 octets | 5 octets |

Les deux fichiers possèdent la même empreinte SHA-256 :

```text
2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824
```

Résultat affiché :

```text
IDENTICAL
```

Cette fonctionnalité permet de détecter les modifications apportées au contenu d'un fichier.

### 4. Recherche de mot de passe (Find Password)

Cette fonctionnalité pédagogique permet de rechercher un mot de passe composé de quatre lettres majuscules à partir de son empreinte SHA-256.

Le principe repose sur une recherche exhaustive, également appelée force brute.

#### Principe du casseur SHA-256

1. Récupérer l'empreinte SHA-256 fournie par l'utilisateur.
2. Vérifier que l'empreinte contient 64 caractères hexadécimaux.
3. Considérer les combinaisons possibles de quatre lettres majuscules.
4. Calculer les empreintes SHA-256 des candidats.
5. Comparer les empreintes avec l'empreinte recherchée.
6. Retourner le mot de passe correspondant si une correspondance est trouvée.

#### Nombre de combinaisons possibles

L'alphabet contient 26 lettres majuscules.

La longueur du mot de passe est égale à 4.

$$N = 26^4 = 456976$$

La recherche exhaustive peut donc nécessiter jusqu'à 456 976 essais.

Cette opération ne consiste pas à déchiffrer SHA-256, mais à rechercher une entrée produisant la même empreinte dans un espace limité.

### 5. Limites du cassage SHA-256

La recherche exhaustive est réalisable lorsque les mots de passe sont courts et utilisent un ensemble limité de caractères.

Le nombre de combinaisons augmente exponentiellement avec la longueur du mot de passe.

#### Formule générale

$$N = A^L$$

Avec :

- A : nombre de caractères possibles.
- L : longueur du mot de passe.
- N : nombre total de combinaisons.

Plus la longueur du mot de passe augmente, plus le temps nécessaire à la recherche exhaustive peut devenir important.

Dans un environnement réel, les mots de passe doivent être protégés avec des algorithmes spécialisés comme Argon2id, bcrypt ou scrypt, associés à un sel unique.

---

## Comparaison des algorithmes

| Algorithme | Type | Clé | Réversible | Méthode de cassage étudiée |
|------------|------|-----|------------|----------------------------|
| César | Symétrique classique | Décalage numérique | Oui | Force brute |
| Substitution | Symétrique classique | Alphabet de substitution | Oui | Non implémentée |
| Transposition | Symétrique classique | Mot-clé | Oui | Non implémentée |
| Vigenère | Symétrique classique | Mot-clé | Oui | Analyse fréquentielle |
| RSA | Asymétrique | Clé publique et privée | Oui | Factorisation |
| SHA-256 | Hachage | Aucune | Non | Recherche exhaustive d'une entrée |

---

## Technologies utilisées

### Backend

- Python
- Flask
- Flask-CORS
- Wordfreq

### Frontend

- React
- JavaScript
- Vite
- CSS

### Outils de développement

- Visual Studio Code
- Git
- GitHub

---

## Structure du projet

```text
README.md
Code/
└── CryptoBox/
    ├── backend/
    │   ├── algorithms/
    │   ├── app.py
    │   └── test_vigenere.py
    │
    └── frontend/
        ├── src/
        ├── public/
        │   └── images_crypto/
        │       └── images_crypto/
        ├── package.json
        └── ...
```

### Description des dossiers

- `algorithms/` : contient les différents algorithmes de cryptographie.
- `app.py` : contient le serveur Flask et les routes de l'API.
- `test_vigenere.py` : contient les tests du chiffrement de Vigenère.
- `src/` : contient les composants et les pages React.
- `public/` : contient les ressources utilisées par le Frontend.
- `images_crypto/` : contient les captures d'écran du projet.
- `venv/` : environnement virtuel Python créé localement.
- `node_modules/` : dépendances JavaScript installées localement.

Les dossiers `venv/` et `node_modules/` ne doivent pas être ajoutés au dépôt GitHub.

---

## Installation et lancement du projet

### 1. Prérequis

Avant de lancer le projet, il faut installer :

- Python
- Node.js et npm
- Git
- Visual Studio Code (recommandé)

### 2. Lancement du Backend

Le Backend est développé avec Python et Flask.

#### Étape 1 : Accéder au dossier Backend

Depuis la racine du dépôt GitHub, ouvrir un terminal et exécuter :

```bash
cd Code/CryptoBox/backend
```

#### Étape 2 : Créer l'environnement virtuel

Cette commande est nécessaire uniquement lors de la première installation.

Sous Windows :

```powershell
python -m venv venv
```

Sous Linux ou macOS :

```bash
python3 -m venv venv
```

#### Étape 3 : Activer l'environnement virtuel

Sous Windows avec PowerShell :

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\venv\Scripts\Activate.ps1
```

Sous Linux ou macOS :

```bash
source venv/bin/activate
```

#### Étape 4 : Installer les dépendances

```bash
python -m pip install flask flask-cors wordfreq
```

Si le fichier `requirements.txt` est disponible et contient toutes les dépendances du Backend, utiliser de préférence :

```bash
python -m pip install -r requirements.txt
```

#### Étape 5 : Démarrer le serveur Flask

```bash
python app.py
```

Le serveur Backend sera accessible à l'adresse :

[http://127.0.0.1:5000/](http://127.0.0.1:5000/)

### 3. Lancement du Frontend

Le Frontend est développé avec React et Vite.

Ouvrir un deuxième terminal sans fermer le terminal du Backend.

#### Étape 1 : Accéder au dossier Frontend

Depuis la racine du dépôt GitHub :

```bash
cd Code/CryptoBox/frontend
```

#### Étape 2 : Installer les dépendances

Cette commande est nécessaire lors de la première installation ou lorsque les dépendances sont modifiées.

Sous Windows avec PowerShell :

```powershell
npm.cmd install
```

Sous Linux ou macOS :

```bash
npm install
```

#### Étape 3 : Démarrer le serveur de développement

Sous Windows avec PowerShell :

```powershell
npm.cmd run dev
```

Sous Linux ou macOS :

```bash
npm run dev
```

Le Frontend est généralement accessible à l'adresse :

[http://localhost:5173/](http://localhost:5173/)

Si le port 5173 est occupé, Vite peut utiliser un autre port, par exemple 5174.

Dans ce cas, utiliser l'adresse affichée dans le terminal et vérifier que la configuration Flask-CORS autorise ce port.

---

## Communication entre le Frontend et le Backend

Le Frontend communique avec le Backend à travers une API REST.

L'adresse utilisée pour les opérations de cryptographie classique est :

[http://127.0.0.1:5000/api/crypto](http://127.0.0.1:5000/api/crypto)

Les échanges de données de cette API sont effectués au format JSON.

Flask-CORS permet d'autoriser les requêtes provenant du serveur React.

### Architecture générale

```text
Utilisateur
     |
     v
Interface React
     |
     | Requête HTTP
     v
API REST Flask
     |
     v
Algorithmes de cryptographie
     |
     v
Résultat
     |
     v
Affichage dans React
```

---

## Tests et exemples d'utilisation

| Fonctionnalité | Entrée | Clé ou paramètre | Résultat attendu |
|----------------|--------|------------------|------------------|
| César - Encrypt | BONJOUR | 3 | ERQMRXU |
| César - Decrypt | ERQMRXU | 3 | BONJOUR |
| Vigenère - Encrypt | BONJOUR | CLE | DZRLZYT |
| Vigenère - Decrypt | DZRLZYT | CLE | BONJOUR |
| RSA - Generate Keys | p = 61, q = 53 | e = 17 | n = 3233, d = 2753 |
| RSA - Encrypt | BSD | n = 14453, e = 5 | 1 10678 243 |
| SHA-256 - Text | hello | Aucune clé | Empreinte de 64 caractères |
| SHA-256 - File | TEST1.txt | Contenu : hello | Même empreinte que hello |
| SHA-256 - Compare Files | TEST1.txt et TEST2.txt | Contenus identiques | IDENTICAL |

Les fonctionnalités peuvent être testées directement depuis l'interface du laboratoire CryptoBox.

---

## Remarques

Pour utiliser correctement l'application, les deux serveurs doivent fonctionner simultanément :

- Le Backend Flask sur le port 5000.
- Le Frontend React sur le port indiqué par Vite.

CryptoBox est un projet pédagogique destiné à comprendre les principes de la cryptographie, du hachage et du cassage des algorithmes étudiés.

Les fonctionnalités de cassage sont destinées exclusivement aux exercices pédagogiques et aux challenges autorisés.

Les implémentations pédagogiques présentées ne doivent pas être utilisées pour protéger des données sensibles dans un environnement réel.

---


---

# Enquête BSD — Identification d'une empreinte digitale et déchiffrement Vigenère

## 1. Présentation de l'enquête

Dans le cadre de l'interrogation de BSD, nous avons réalisé une enquête informatique visant à identifier le propriétaire d'une empreinte digitale partielle retrouvée sur une clé USB, puis à déchiffrer un message secret.

L'enquête combine deux domaines :

- **Traitement d'images :** comparaison d'une empreinte partielle avec plusieurs empreintes digitales complètes à l'aide de Python et OpenCV.
- **Cryptographie :** déchiffrement d'un message avec l'algorithme de Vigenère en utilisant la clé associée au suspect identifié.

L'objectif est de retrouver le coupable, d'obtenir sa clé de chiffrement et de découvrir le code secret.

## 2. Environnement et outils utilisés

Les outils utilisés pour cette partie sont :

- Python : programmation de l'enquête.
- OpenCV (`cv2`) : traitement et comparaison des images.
- pathlib : gestion des chemins des fichiers.
- Algorithme de Vigenère : déchiffrement du message secret.

Installation de la bibliothèque OpenCV :

```bash
pip install opencv-python
```

## 3. Organisation des fichiers

Les fichiers de l'enquête sont organisés de la manière suivante :

```text
backend/
│
├── vigenere.py
│
└── enquete/
    ├── __init__.py
    ├── enquete.py
    │
    ├── empreintes/
    │   ├── team21_AMANDE.png
    │   ├── team20_POIVRIER.png
    │   ├── team34_GLYCINE.png
    │   ├── team44_EBENE.png
    │   └── ...
    │
    └── resultats/
        ├── trace.png
        └── coupable_annote.png
```

- `enquete.py` : programme principal de l'enquête.
- `empreintes/` : contient les empreintes digitales des équipes.
- `resultats/trace.png` : contient l'empreinte partielle retrouvée sur la clé USB.
- `resultats/coupable_annote.png` : contient l'empreinte du coupable avec la zone correspondante annotée.
- `vigenere.py` : contient la fonction de déchiffrement Vigenère.

## 4. Méthode de comparaison des empreintes

### 4.1. Chargement des images

Les images sont chargées en niveaux de gris avec OpenCV :

```python
trace = cv2.imread(str(TRACE_PATH), 0)
empreinte = cv2.imread(str(fichier), 0)
```

Le paramètre `0` permet de charger les images en niveaux de gris afin de simplifier leur traitement.

### 4.2. Réduction des dimensions

Les deux images sont redimensionnées à 50 % de leur taille initiale :

```python
t = cv2.resize(trace, None, fx=0.5, fy=0.5)
e = cv2.resize(empreinte, None, fx=0.5, fy=0.5)
```

Cette opération permet de réduire le coût des calculs.

### 4.3. Recherche par rotation

L'empreinte partielle peut être tournée par rapport à l'empreinte complète.

Pour tenir compte de cette différence d'orientation, le programme teste plusieurs angles de rotation allant de -60° à +60°, avec un pas de 3°.

```python
for angle in range(-60, 61, 3):
    M = cv2.getRotationMatrix2D(
        (w/2, h/2), angle, 1
    )
```

Pour chaque angle, l'image est tournée avec `cv2.warpAffine()`.

### 4.4. Extraction de la zone centrale

Après rotation, seule la partie centrale de la trace est conservée :

```python
centre = r[h//4:3*h//4, w//4:3*w//4]
```

Cela permet de limiter l'influence du fond gris de la clé USB.

### 4.5. Calcul du score de similarité

La comparaison est réalisée avec :

```python
res = cv2.matchTemplate(
    e, centre, cv2.TM_CCOEFF_NORMED
)
```

La méthode `TM_CCOEFF_NORMED` permet de calculer un score de corrélation normalisé entre la trace et l'empreinte complète.

Le meilleur score obtenu parmi toutes les rotations est conservé :

```python
meilleur = max(meilleur, res.max())
```

Le score final représente la meilleure similarité détectée entre les deux images.

## 5. Identification du coupable

Le seuil imposé par l'enseignant est :

**Seuil = 0,60**

La règle de décision est la suivante :

- Si le score est strictement supérieur à 0,60, l'empreinte est considérée comme une correspondance.
- Si aucun score ne dépasse 0,60 et que le carnet est complet, la réponse est `INCONNU`.

Les résultats sont ensuite triés par ordre décroissant afin d'identifier la meilleure correspondance.

### 5.1. Tableau des résultats obtenus

Voici les scores obtenus lors de l'exécution du programme :

| Équipe | Clé | Score |
|---|---|---:|
| Team 21 | AMANDE | **0.7519** |
| Team 20 | POIVRIER | 0.3378 |
| Team 34 | GLYCINE | 0.3207 |
| Team 44 | EBENE | 0.3084 |
| Team 2 | SAFRAN | 0.2908 |
| Team 38 | ERABLE | 0.2777 |
| Team 49 | PIMENT | 0.2717 |
| Team 40 | PEUPLIER | 0.2711 |
| Team 11 | FIGUIER | 0.2680 |
| Team 50 | CORIANDRE | 0.2592 |
| Team 27 | COTON | 0.2484 |
| Team 26 | MYRTILLE | 0.2480 |
| Team 9 | CANNELLE | 0.2448 |
| Team 7 | NOISETTE | 0.2407 |
| Team 23 | CERISIER | 0.2407 |
| Team 19 | ORANGER | 0.2339 |
| Team 18 | BASILIC | 0.2335 |
| Team 35 | ORCHIDEE | 0.2308 |
| Team 3 | TAMARIN | 0.2286 |
| Team 45 | MELEZE | 0.2257 |
| Team 13 | GINGEMBRE | 0.2225 |
| Team 14 | VANILLE | 0.2210 |
| Team 17 | ROMARIN | 0.2166 |
| Team 36 | SAPIN | 0.2136 |
| Team 25 | FRAMBOISE | 0.2082 |
| Team 29 | LILAS | 0.1893 |

### 5.2. Interprétation des résultats

Le meilleur score obtenu est :

**Team 21 : 0.7519**

Puisque :

0.7519 > 0.60

L'empreinte correspond à celle de la Team 21.

La clé associée à cette équipe est :

```text
AMANDE
```

Toutes les autres équipes ont obtenu un score inférieur au seuil fixé.

La Team 21 est donc identifiée comme le coupable.

## 6. Analyse des pièges

L'exercice présente deux pièges possibles :

### 6.1. Le faux jumeau

Un faux jumeau est une empreinte qui présente une ressemblance avec la trace, mais dont le score reste inférieur au seuil de 0,60.

Il ne faut donc pas identifier un suspect uniquement à partir d'une ressemblance visuelle.

Dans nos résultats, seule la Team 21 dépasse le seuil. Les autres empreintes sont écartées par la règle de décision.

### 6.2. Le faux doigt

Le faux doigt correspond à une trace qui n'appartient à aucune équipe de la promotion.

Dans ce cas, si toutes les empreintes ont été récupérées et qu'aucun score ne dépasse 0,60, la réponse doit être `INCONNU`.

Dans notre enquête, ce cas ne s'est pas produit puisque la Team 21 a obtenu un score supérieur au seuil.

## 7. Déchiffrement du message avec Vigenère

Après avoir identifié le coupable, nous récupérons sa clé :

```text
AMANDE
```

Cette clé est utilisée pour déchiffrer le message chiffré propre à la Team 25.

### 7.1. Message chiffré

```text
UZ CBQWEUL QH HEFEPWMVQ : CBPTADEM WSUVOHUW,
NQ DRYMNQZ WDQAUS. YH GOPE RVX CXEZHRTUNR.
```

### 7.2. Principe du déchiffrement

Le déchiffrement utilise la formule de Vigenère :

$$P_i = (C_i - K_i) \mod 26$$

Avec :

- P : lettre du message original.
- C : lettre du message chiffré.
- K : lettre correspondante de la clé.
- mod 26 : opération modulo 26.

La fonction `decrypt()` déjà développée dans notre projet CryptoBox est réutilisée pour effectuer cette opération.

```python
message_clair = decrypt(MESSAGE, cle)
```

### 7.3. Message déchiffré

Après application de la clé `AMANDE`, le programme affiche :

```text
UN CONSEIL DE DETECTIVE : COMPAREZ TOUJOURS,
NE DEVINEZ JAMAIS. LE CODE EST CLEMENTINE.
```

Le code secret obtenu est donc :

```text
CLEMENTINE
```

## 8. Annotation de l'empreinte du coupable (Bonus)

Pour compléter l'analyse, le programme génère une image annotée indiquant la zone de l'empreinte de la Team 21 correspondant à la trace retrouvée sur la clé USB.

L'angle de rotation correspondant à la meilleure comparaison est :

**Angle : 24°**

Image générée :

`enquete/resultats/coupable_annote.png`

Cette annotation permet de visualiser la zone de correspondance entre l'empreinte partielle et l'empreinte complète du suspect.

## 9. Exécution du programme

Pour lancer l'enquête, il faut se placer dans le dossier Backend et activer l'environnement virtuel.

### Sous Windows (PowerShell)

```powershell
cd Code/CryptoBox/backend

.\venv\Scripts\Activate.ps1

python -m enquete.enquete
```

Le programme affiche automatiquement :

1. Le tableau des scores de toutes les empreintes.
2. Le nom du suspect identifié.
3. Sa clé de Vigenère.
4. Le message déchiffré.
5. Le flag final.

## 10. Conclusion de l'enquête

Cette enquête nous a permis de mettre en pratique le traitement d'images et la cryptographie au sein d'un même programme Python.

Grâce à OpenCV, nous avons comparé une empreinte partielle avec les empreintes des différentes équipes en testant plusieurs orientations et en calculant un score de similarité.

Le meilleur résultat obtenu est celui de la Team 21, avec un score de 0.7519, supérieur au seuil de 0.60.

La clé `AMANDE` a ensuite permis de déchiffrer le message avec Vigenère.

**Résultat final :**

- Équipe identifiée : Team 21
- Clé utilisée : AMANDE
- Code obtenu : CLEMENTINE
- Flag : `BSD{CLEMENTINE}`

Cette expérience montre l'importance de comparer les résultats à l'aide de mesures objectives plutôt que de se fier uniquement à une ressemblance visuelle.

---



## Auteurs

**Équipe TwinMinds**

- Silya SADI
- Manel ZANOUN

**Université des Sciences et de la Technologie Houari Boumediene (USTHB)**

**Master 2 — Bio-informatique et Data Science**

---

**Projet CryptoBox — TwinMinds**
