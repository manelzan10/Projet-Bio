
ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


# Vérification de la clé
def validate_key(key):
    return len(key) == 26 and set(key) == set(ALPHABET)


# Chiffrement
def encrypt(message, key):

    if not validate_key(key):
        raise ValueError("Invalid substitution key")

    result = ""

    for letter in message:
        position = ALPHABET.index(letter)
        result += key[position]

    return result


# Déchiffrement
def decrypt(message, key):

    if not validate_key(key):
        raise ValueError("Invalid substitution key")

    result = ""

    for letter in message:
        position = key.index(letter)
        result += ALPHABET[position]

    return result


# Tests
if __name__ == "__main__":

    key = "QWERTYUIOPASDFGHJKLZXCVBNM"

    message = "ATTAQUE"

    encrypted = encrypt(message, key)
    decrypted = decrypt(encrypted, key)

    print("Message original :", message)
    print("Cle :", key)
    print("Chiffrement :", encrypted)
    print("Dechiffrement :", decrypted)
