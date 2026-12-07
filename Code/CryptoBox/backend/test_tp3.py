from algorithms import rsa, hashing

# ---------- Partie A : RSA ----------
keys = rsa.generate_keys(5, 11, 3)
assert (keys["n"], keys["phi"], keys["d"]) == (55, 40, 27)
assert rsa.encrypt_number(9, 3, 55) == 14
assert rsa.decrypt_number(14, 27, 55) == 9
assert rsa.encrypt_word("BSD", 3, 55) == [1, 2, 27]

keys = rsa.generate_keys(61, 53, 17)
assert (keys["n"], keys["d"]) == (3233, 2753)
assert rsa.encrypt_number(65, 17, 3233) == 2790

# ---------- Partie B : SHA-256 ----------
assert hashing.hash_text("abc") == "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
assert hashing.hash_text("") == "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
assert hashing.hash_text("BSD") == "49d9777da612e1f4e9269fa9f93ea324a66f9dcc7722ad812de124ef3f266d93"

# ---------- Challenge du groupe 25 ----------
print("Flag RSA :", rsa.decrypt_numbers(
    [19799, 3794, 12730, 14372, 5486, 2048, 2832, 3794], 8803, 24523))

print("Flag casse RSA :", rsa.crack(
    14453, 5, [4758, 3463, 8364, 5887, 7960, 7960, 9968, 8364])["message"])

print("Bonus :", hashing.crack_password(
    "125102309c079c36582c4543967cb33aa746ca0b75fd34ddfeed350435e5b1ac"))

print("TOUS LES TESTS SONT REUSSIS")
