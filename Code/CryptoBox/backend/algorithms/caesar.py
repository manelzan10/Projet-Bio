from wordfreq import zipf_frequency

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


# Évaluation linguistique
def calculate_score(message):

    french_score = zipf_frequency(message.lower(), "fr")
    english_score = zipf_frequency(message.lower(), "en")

    return max(french_score, english_score)


# Force brute intelligente
def brute_force(message):

    results = []

    # Tester les 25 clés
    for key in range(1, 26):

        decoded = decrypt(message, key)

        score = calculate_score(decoded)

        results.append({
            "key": key,
            "message": decoded,
            "score": score
        })

    # Sélectionner le meilleur résultat
    best_result = max(
        results,
        key=lambda item: item["score"]
    )

    # Vérifier si un mot a été reconnu
    if best_result["score"] == 0:
        raise ValueError(
            "No recognizable word found."
        )

    return best_result


# Tests
if __name__ == "__main__":

    print("Encrypt:", encrypt("BONJOUR", 3))

    print("Decrypt:", decrypt("ERQMRXU", 3))

    print("Brute Force:", brute_force("ERQMRXU"))