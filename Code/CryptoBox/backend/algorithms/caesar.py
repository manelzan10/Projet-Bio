from wordfreq import zipf_frequency
from functools import lru_cache

ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


# Chiffrement
def encrypt(message, key):

    result = ""

    for letter in message:
        position = ALPHABET.index(letter)
        new_position = (position + key) % 26
        result += ALPHABET[new_position]

    return result


# Déchiffrement
def decrypt(message, key):

    result = ""

    for letter in message:
        position = ALPHABET.index(letter)
        new_position = (position - key) % 26
        result += ALPHABET[new_position]

    return result


# Fréquence linguistique d'un mot
# Le cache évite de recalculer les mêmes fréquences
@lru_cache(maxsize=50000)
def word_score(word):

    french_score = zipf_frequency(word, "fr")
    english_score = zipf_frequency(word, "en")

    return max(french_score, english_score)


# Évaluation linguistique d'un message
def calculate_score(message):

    text = message.lower()
    n = len(text)

    if n == 0:
        return float("-inf")

    # Vérifier si le message entier est un mot
    full_score = word_score(text)

    if full_score >= 3 and n >= 3:
        return 20 + full_score

    # Sinon, rechercher une phrase composée
    # de plusieurs mots
    best = [float("-inf")] * (n + 1)
    best[0] = 0

    for i in range(1, n + 1):

        for j in range(max(0, i - 30), i):

            word = text[j:i]
            length = len(word)
            frequency = word_score(word)

            if frequency >= 3 and length >= 2:

                score = frequency * length - 5

            else:

                score = -15 * length

            best[i] = max(
                best[i],
                best[j] + score
            )

    return best[n] / n
# Force brute intelligente
def brute_force(message):

    if not message:
        raise ValueError("Empty message")

    if any(letter not in ALPHABET for letter in message):
        raise ValueError("Message must contain only letters A-Z")

    results = []

    # Conserver le message original
    candidates = [message]

    # Tester les différentes possibilités
    # de remplissage avec X
    cleaned = message

    while cleaned.endswith("X") and len(cleaned) > 1:

        cleaned = cleaned[:-1]
        candidates.append(cleaned)

    # Tester chaque possibilité
    for candidate in candidates:

        # Tester les 25 clés de César
        for key in range(1, 26):

            decoded = decrypt(candidate, key)

            # Évaluation linguistique
            score = calculate_score(decoded)

            # Pénaliser légèrement la suppression
            # des caractères de remplissage
            score -= 0.05 * (
                len(message) - len(candidate)
            )

            results.append({
                "key": key,
                "message": decoded,
                "score": score
            })

    # Sélectionner le résultat le plus probable
    best_result = max(
        results,
        key=lambda item: item["score"]
    )

    return best_result


# Tests
if __name__ == "__main__":

    messages = [
        "BONJOUR",
        "BONJOURTOUTLEMONDE",
        "VIVEINFORMATIQUE",
        "HELLOWORLD",
        "GOODMORNING",
        "ECUREUIL"
    ]

    for message in messages:

        key = 7

        encrypted = encrypt(message, key)
        decrypted = decrypt(encrypted, key)
        detected = brute_force(encrypted)

        print("Original :", message)
        print("Key :", key)
        print("Encrypted :", encrypted)
        print("Decrypted :", decrypted)
        print("Brute Force :", detected)
        print("-" * 40)

    # Test avec caractères de remplissage
    print("Test with padding:")
    print(brute_force("AYQNAQEHXXXX"))
