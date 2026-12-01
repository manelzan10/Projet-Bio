from algorithms.vigenere import encrypt, crack, normalize

# Texte original
message = """
La bioinformatique est une discipline scientifique qui
combine les sciences informatiques et les sciences
biologiques. Elle permet de traiter et de comprendre
les informations contenues dans les séquences génétiques.

Les chercheurs utilisent des méthodes informatiques
pour analyser les données biologiques. Ces méthodes
permettent également de comparer les séquences et
de rechercher les différences entre les espèces.

Le développement des nouvelles technologies représente
une étape essentielle dans la recherche scientifique.
Les connaissances obtenues permettent de mieux comprendre
les mécanismes complexes des cellules vivantes.
"""

# Clé originale
key = "CLE"

# Chiffrement du message
encrypted = encrypt(message, key)

print("===== TEXTE CHIFFRE =====")
print(encrypted)

# Casser Vigenère en connaissant seulement L
result = crack(encrypted, 3)

print("\n===== CLE ORIGINALE =====")
print(key)

print("\n===== CLE RETROUVEE =====")
print(result["key"])

print("\n===== MESSAGE DECHIFFRE =====")
print(result["message"])

# Vérification automatique
if result["key"] == key and result["message"] == normalize(message):
    print("\nTEST REUSSI")
else:
    print("\nTEST NON REUSSI")




from algorithms.vigenere import crack_auto

print("\n===== TEST BONUS =====")

result_auto = crack_auto(encrypted)

print("\n===== LONGUEUR RETROUVEE =====")
print(result_auto["key_length"])

print("\n===== CLE RETROUVEE =====")
print(result_auto["key"])

print("\n===== MESSAGE DECHIFFRE =====")
print(result_auto["message"])

print("\n===== SCORE =====")
print(result_auto["score"])

if result_auto["key"] == "CLE":
    print("\nTEST BONUS REUSSI")
else:
    print("\nTEST BONUS ECHOUE")