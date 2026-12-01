from wordfreq import zipf_frequency
import re

ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


# Normalisation du texte
def normalize(message):

    message = message.upper()

    accents = {
        "À": "A", "Â": "A", "Ä": "A",
        "É": "E", "È": "E", "Ê": "E", "Ë": "E",
        "Î": "I", "Ï": "I",
        "Ô": "O", "Ö": "O",
        "Ù": "U", "Û": "U", "Ü": "U",
        "Ç": "C", "Ÿ": "Y",
        "Á": "A", "Ã": "A", "Å": "A",
        "Í": "I", "Ó": "O", "Õ": "O",
        "Ú": "U", "Ý": "Y", "Ñ": "N"
    }

    for accent, letter in accents.items():
        message = message.replace(accent, letter)

    return message


# Validation de la clé
def validate_key(key):

    key = normalize(key)

    if not key or any(letter not in ALPHABET for letter in key):
        raise ValueError("La clé doit contenir uniquement des lettres A-Z.")

    return key


# Chiffrement de Vigenère
def encrypt(message, key):

    message = normalize(message)
    key = validate_key(key)

    result = ""
    j = 0

    for letter in message:

        if letter in ALPHABET:

            m = ALPHABET.index(letter)
            k = ALPHABET.index(key[j % len(key)])

            position = (m + k) % 26

            result += ALPHABET[position]

            j += 1

        else:
            result += letter

    return result


# Déchiffrement de Vigenère
def decrypt(message, key):

    message = normalize(message)
    key = validate_key(key)

    result = ""
    j = 0

    for letter in message:

        if letter in ALPHABET:

            c = ALPHABET.index(letter)
            k = ALPHABET.index(key[j % len(key)])

            position = (c - k) % 26

            result += ALPHABET[position]

            j += 1

        else:
            result += letter

    return result


# Casseur automatique de Vigenère
def crack(message, key_length):

    # Vérification de la longueur
    if not isinstance(key_length, int) or key_length < 1:
        raise ValueError("Invalid key length")

    # Étape 1 : garder uniquement les lettres
    message = normalize(message)

    letters = ""

    for letter in message:
        if letter in ALPHABET:
            letters += letter

    if len(letters) < key_length:
        raise ValueError("Message is too short")

    # Étape 2 : découper en colonnes
    columns = []

    for i in range(key_length):
        column = letters[i::key_length]
        columns.append(column)

    key = ""

    # Analyse de chaque colonne
    for column in columns:

        # Étape 3 : calcul des fréquences
        frequencies = {}

        for letter in ALPHABET:
            frequencies[letter] = column.count(letter)

        # Lettre la plus fréquente
        most_frequent = max(
            frequencies,
            key=frequencies.get
        )

        # Étape 4 : calcul du décalage
        shift = (
            ALPHABET.index(most_frequent)
            - ALPHABET.index("E")
        ) % 26

        # Étape 5 : construction de la clé
        key += ALPHABET[shift]

    # Déchiffrement avec la clé retrouvée
    decrypted_message = decrypt(message, key)

    return {
        "key": key,
        "message": decrypted_message
    }


# Evaluation linguistique du texte
def calculate_score(message):

    words = re.findall(r"[A-Z]+", message.upper())

    if not words:
        return 0

    scores = [
        zipf_frequency(word.lower(), "fr")
        for word in words
    ]

    return sum(scores) / len(scores)


# Casseur sans longueur connue
def crack_auto(message):

    results = []

    # Tester les longueurs de 2 a 10
    for length in range(2, 11):

        try:
            result = crack(message, length)

            score = calculate_score(result["message"])

            results.append({
                "key_length": length,
                "key": result["key"],
                "message": result["message"],
                "score": score
            })

        except ValueError:
            continue

    if not results:
        raise ValueError("Unable to crack the message")

    # Meilleur score, puis plus petite longueur
    best_result = max(
        results,
        key=lambda r: (r["score"], -r["key_length"])
    )

    return best_result