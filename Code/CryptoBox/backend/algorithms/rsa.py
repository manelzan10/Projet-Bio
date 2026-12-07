# RSA jouet codé à la main (aucune bibliothèque RSA, pas de pow(m, e, n))

ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


# Test de primalité par division (p et q doivent être premiers)
def is_prime(number):

    if number < 2:
        return False

    divisor = 2

    while divisor * divisor <= number:

        if number % divisor == 0:
            return False

        divisor += 1

    return True


# Vérification de e : aucun nombre de 2 à e ne divise à la fois e et phi
def validate_e(e, phi):

    if e < 2 or e >= phi:
        return False

    for number in range(2, e + 1):

        if e % number == 0 and phi % number == 0:
            return False

    return True


# Recherche de d : (e * d) mod phi = 1
def find_d(e, phi):

    d = 1

    while (e * d) % phi != 1:
        d += 1

        if d > phi:
            raise ValueError("No private key found")

    return d


# Fabrication des clés à partir de p, q et e
def generate_keys(p, q, e):

    if not is_prime(p) or not is_prime(q):
        raise ValueError("p and q must be prime numbers")

    if p == q:
        raise ValueError("p and q must be different")

    n = p * q

    if n <= 25:
        raise ValueError("n must be greater than 25")

    phi = (p - 1) * (q - 1)

    if not validate_e(e, phi):
        raise ValueError("Invalid e")

    d = find_d(e, phi)

    return {
        "n": n,
        "phi": phi,
        "e": e,
        "d": d
    }


# puissance_mod(m, e, n) : r = 1, puis répéter e fois r = (r * m) mod n
def power_mod(m, e, n):

    r = 1

    for _ in range(e):
        r = (r * m) % n

    return r


# Chiffrement d'un nombre
def encrypt_number(m, e, n):

    if not 0 <= m < n:
        raise ValueError("Message must be between 0 and n - 1")

    return power_mod(m, e, n)


# Déchiffrement d'un nombre
def decrypt_number(c, d, n):

    if not 0 <= c < n:
        raise ValueError("Ciphertext must be between 0 and n - 1")

    return power_mod(c, d, n)


# Chiffrement d'un mot : une lettre = un nombre (A = 0 ... Z = 25)
def encrypt_word(word, e, n):

    if n <= 25:
        raise ValueError("n must be greater than 25")

    numbers = []

    for letter in word:

        if letter not in ALPHABET:
            raise ValueError("Word must contain only letters A-Z")

        numbers.append(encrypt_number(ALPHABET.index(letter), e, n))

    return numbers


# Déchiffrement d'une suite de nombres vers un mot
def decrypt_numbers(numbers, d, n):

    word = ""

    for c in numbers:

        m = decrypt_number(c, d, n)

        if m > 25:
            raise ValueError("Decryption does not give a letter")

        word += ALPHABET[m]

    return word


# Casse RSA : trouver p et q en essayant les diviseurs de n
def find_factors(n):

    divisor = 2

    while divisor * divisor <= n:

        if n % divisor == 0:
            return divisor, n // divisor

        divisor += 1

    raise ValueError("n is prime, it cannot be factored")


def crack(n, e, numbers):

    p, q = find_factors(n)
    phi = (p - 1) * (q - 1)

    if not validate_e(e, phi):
        raise ValueError("Invalid e")

    d = find_d(e, phi)

    return {
        "p": p,
        "q": q,
        "phi": phi,
        "d": d,
        "message": decrypt_numbers(numbers, d, n)
    }


# Tests
if __name__ == "__main__":

    keys = generate_keys(5, 11, 3)
    print(keys)
    print(encrypt_number(9, 3, 55), decrypt_number(14, 27, 55))
    print(encrypt_word("BSD", 3, 55))

    keys = generate_keys(61, 53, 17)
    print(keys)
    print(encrypt_number(65, 17, 3233))
