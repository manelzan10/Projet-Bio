import cv2
from pathlib import Path
from algorithms.vigenere import decrypt


# Chemins des fichiers
BASE_DIR = Path(__file__).resolve().parent

TRACE_PATH = BASE_DIR / "resultats" / "trace.png"
EMPREINTES_DIR = BASE_DIR / "empreintes"


# Seuil fixé par le professeur
SEUIL = 0.60


# Message chiffré de la Team 25
MESSAGE = """UZ CBQWEUL QH HEFEPWMVQ : CBPTADEM WSUVOHUW,
NQ DRYMNQZ WDQAUS. YH GOPE RVX CXEZHRTUNR."""


# Fonction de comparaison du professeur
def score(trace, empreinte):

    t = cv2.resize(trace, None, fx=0.5, fy=0.5)
    e = cv2.resize(empreinte, None, fx=0.5, fy=0.5)

    h, w = t.shape
    meilleur = -1

    for angle in range(-60, 61, 3):

        M = cv2.getRotationMatrix2D(
            (w/2, h/2), angle, 1
        )

        r = cv2.warpAffine(
            t, M, (w, h),
            borderMode=cv2.BORDER_REPLICATE
        )

        centre = r[h//4:3*h//4, w//4:3*w//4]

        res = cv2.matchTemplate(
            e, centre, cv2.TM_CCOEFF_NORMED
        )

        meilleur = max(meilleur, res.max())

    return meilleur


# Charger la trace en niveaux de gris
trace = cv2.imread(str(TRACE_PATH), 0)

if trace is None:
    print("Erreur : trace.png introuvable.")
    exit()


# Comparer la trace avec les suspects
resultats = []

for fichier in EMPREINTES_DIR.glob("*.png"):

    empreinte = cv2.imread(str(fichier), 0)

    if empreinte is None:
        print("Erreur :", fichier.name)
        continue

    team, cle = fichier.stem.split("_", 1)

    valeur = score(trace, empreinte)

    resultats.append((team, cle, valeur))


# Trier les scores du plus grand au plus petit
resultats.sort(key=lambda x: x[2], reverse=True)


# Afficher les résultats
print("\n===== ENQUETE TEAM 25 =====")
print("Seuil utilise :", SEUIL)
print("-" * 45)

for team, cle, valeur in resultats:
    print(f"{team:10} | {cle:12} | {valeur:.4f}")

print("-" * 45)


# Identifier le coupable
if resultats and resultats[0][2] > SEUIL:

    team, cle, valeur = resultats[0]

    print("Suspect identifie :", team)
    print("Cle Vigenere :", cle)
    print("Score :", valeur)


    # Réutiliser le déchiffrement du TP2
    message_clair = decrypt(MESSAGE, cle)

    print("\n===== MESSAGE DECHIFFRE =====")
    print(message_clair)


    # Extraire le code final
    if "LE CODE EST " in message_clair:

        code = message_clair.split("LE CODE EST ")[1]
        code = code.strip().rstrip(".")

        print("\n===== FLAG =====")
        print("BSD{" + code + "}")

    else:
        print("Code non trouve dans le message.")


else:

    print("Aucune correspondance dans le carnet actuel.")
    print("Il faut verifier si le carnet est complet.")