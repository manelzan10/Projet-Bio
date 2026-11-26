
# Vérification du mot-clé
def validate_key(key):
    return bool(key) and all(
        letter in "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        for letter in key
    )


# Ordre alphabétique des colonnes
def get_order(key):
    return sorted(
        range(len(key)),
        key=lambda i: (key[i], i)
    )


# Chiffrement
def encrypt(message, key):

    if not validate_key(key):
        raise ValueError("Invalid keyword")

    columns = len(key)

    # Compléter la dernière ligne avec X
    while len(message) % columns != 0:
        message += "X"

    # Construire la matrice
    matrix = []

    for i in range(0, len(message), columns):
        matrix.append(message[i:i + columns])

    # Trier les colonnes
    order = get_order(key)

    result = ""

    # Lire les colonnes de haut en bas
    for col in order:
        for row in matrix:
            result += row[col]

    return result


# Déchiffrement
def decrypt(message, key):

    if not validate_key(key):
        raise ValueError("Invalid keyword")

    columns = len(key)

    if len(message) % columns != 0:
        raise ValueError("Invalid ciphertext length")

    rows = len(message) // columns

    order = get_order(key)

    # Créer une matrice vide
    matrix = [
        [""] * columns
        for _ in range(rows)
    ]

    position = 0

    # Remplir les colonnes
    for col in order:
        for row in range(rows):
            matrix[row][col] = message[position]
            position += 1

    result = ""

    # Lire la matrice ligne par ligne
    for row in matrix:
        result += "".join(row)

    return result


# Tests
if __name__ == "__main__":

    message = "RENDEZVOUSAMIDI"
    key = "PORTE"

    encrypted = encrypt(message, key)
    decrypted = decrypt(encrypted, key)

    print("Message original :", message)
    print("Mot-cle :", key)
    print("Chiffrement :", encrypted)
    print("Dechiffrement :", decrypted)
