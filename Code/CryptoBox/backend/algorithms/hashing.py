import hashlib
from itertools import product

ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


# Empreinte SHA-256 d'un texte
def hash_text(text):
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


# Empreinte SHA-256 d'un fichier (lu par blocs)
# source : chemin du fichier ou objet fichier ouvert en binaire
def hash_file(source):

    sha = hashlib.sha256()

    if isinstance(source, str):
        with open(source, "rb") as file:
            for block in iter(lambda: file.read(65536), b""):
                sha.update(block)
    else:
        for block in iter(lambda: source.read(65536), b""):
            sha.update(block)

    return sha.hexdigest()


# Comparaison de deux fichiers
def compare_files(first, second):

    hash_1 = hash_file(first)
    hash_2 = hash_file(second)

    return {
        "hash_1": hash_1,
        "hash_2": hash_2,
        "identical": hash_1 == hash_2
    }


# Bonus : retrouver un mot de passe de 4 lettres majuscules (AAAA ... ZZZZ)
def crack_password(target_hash, length=4):

    target_hash = target_hash.strip().lower()

    for letters in product(ALPHABET, repeat=length):

        candidate = "".join(letters)

        if hash_text(candidate) == target_hash:
            return candidate

    return None


# Tests
if __name__ == "__main__":

    print(hash_text("abc"))
    print(hash_text(""))
    print(hash_text("BSD"))
