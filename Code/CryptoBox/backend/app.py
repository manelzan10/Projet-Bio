
from flask import Flask, request, jsonify
from flask_cors import CORS
from algorithms import caesar, substitution, transposition, vigenere, rsa, hashing
import re

# Initialisation de Flask
app = Flask(__name__)

# Autoriser la communication avec React
CORS(app, resources={
    r"/api/*": {
        "origins": [
            "http://localhost:5173",
            "http://127.0.0.1:5173"
        ]
    }
})

# Algorithmes disponibles
ALGORITHMS = {
    "caesar": caesar,
    "substitution": substitution,
    "transposition": transposition,
    "vigenere": vigenere
}


# Route principale
@app.route("/")
def home():
    return jsonify({
        "project": "CryptoBox",
        "team": "TwinMinds",
        "status": "API running"
    })


# Route de chiffrement et déchiffrement
@app.route("/api/crypto", methods=["POST"])
def crypto():

    try:
        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            raise ValueError("Invalid JSON data")

        algorithm = data.get("algorithm")
        operation = data.get("operation")
        message = data.get("message", "")
        key = data.get("key", "")

        # Vérification de l'algorithme
        if algorithm not in ALGORITHMS:
            raise ValueError("Invalid algorithm")

        # Vérification du message
        if not isinstance(message, str) or not message.strip():
            raise ValueError("Message cannot be empty")

        # Validation spécifique aux algorithmes du TP1
        if algorithm != "vigenere":

            if not re.fullmatch(r"[A-Z]+", message):
                raise ValueError(
                    "Message must contain only letters A-Z"
                )

        # Vérification de l'opération
        if operation not in ["encrypt", "decrypt", "brute", "crack", "crack_auto"]:
           raise ValueError("Invalid operation")

        # Casseur automatique de Vigenere (Bonus)
        if operation == "crack_auto":

            if algorithm != "vigenere":
                raise ValueError(
                    "Auto Crack is only available for Vigenere"
                )

            result = vigenere.crack_auto(message)

            return jsonify({
                "success": True,
                "result": result
            })


        # Casseur de Vigenère
        if operation == "crack":

            if algorithm != "vigenere":
                raise ValueError(
                    "Crack is only available for Vigenere"
                )

            # Vérification de la longueur de la clé
            if not re.fullmatch(r"[0-9]+", str(key)):
                raise ValueError("Invalid key length")

            key_length = int(key)

            if key_length < 1:
                raise ValueError(
                    "Key length must be greater than zero"
                )

            # Exécution du casseur
            result = vigenere.crack(message, key_length)

            return jsonify({
                "success": True,
                "result": result
            })


        # Force brute de César
        if operation == "brute":

            if algorithm != "caesar":
                raise ValueError(
                    "Brute force is only available for Caesar"
                )

            return jsonify({
                "success": True,
                "result": caesar.brute_force(message)
            })

        # Vérification de la clé de César
        if algorithm == "caesar":

            if not re.fullmatch(r"[0-9]+", str(key)):
                raise ValueError("Invalid Caesar key")

            key = int(key)

            if not 1 <= key <= 25:
                raise ValueError(
                    "Key must be between 1 and 25"
                )

        # Vérification de la clé de Vigenère
        elif algorithm == "vigenere":

            if not isinstance(key, str):
                raise ValueError("Invalid Vigenere key")

            key = vigenere.validate_key(key)

        # Clés de substitution et transposition
        else:

            if not isinstance(key, str) or not re.fullmatch(r"[A-Z]+", key):
                raise ValueError("Invalid key")

        # Sélection de l'algorithme
        module = ALGORITHMS[algorithm]

        # Exécution
        if operation == "encrypt":
            result = module.encrypt(message, key)
        else:
            result = module.decrypt(message, key)

        return jsonify({
            "success": True,
            "result": result
        })

    except (ValueError, TypeError) as error:

        return jsonify({
            "success": False,
            "error": str(error)
        }), 400


# ---------- TP3 : RSA jouet ----------

def to_int(value, name):
    try:
        return int(value)
    except (TypeError, ValueError):
        raise ValueError(f"{name} must be an integer")


def to_numbers(value):
    # Accepte "1 2 27", "1, 2, 27", des retours à la ligne, des tabulations
    # ou une liste [1, 2, 27] : tout ce qui n'est pas un chiffre sépare les nombres
    if isinstance(value, list):
        value = " ".join(str(item) for item in value)

    if not isinstance(value, str):
        raise ValueError("Ciphertext must be a list of numbers")

    numbers = [int(item) for item in re.findall(r"\d+", value)]

    if not numbers:
        raise ValueError("Ciphertext must contain at least one number")

    return numbers


@app.route("/api/rsa", methods=["POST"])
def rsa_route():

    try:
        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            raise ValueError("Invalid JSON data")

        operation = data.get("operation")

        # Fabriquer les clés : p, q, e -> n, phi, d
        if operation == "keys":
            result = rsa.generate_keys(
                to_int(data.get("p"), "p"),
                to_int(data.get("q"), "q"),
                to_int(data.get("e"), "e")
            )

        # Chiffrer un mot (une lettre = un nombre)
        elif operation == "encrypt":
            message = str(data.get("message", "")).upper()

            if not re.fullmatch(r"[A-Z]+", message):
                raise ValueError("Message must contain only letters A-Z")

            result = rsa.encrypt_word(
                message,
                to_int(data.get("e"), "e"),
                to_int(data.get("n"), "n")
            )

        # Déchiffrer avec la clé privée (n, d)
        elif operation == "decrypt":
            result = rsa.decrypt_numbers(
                to_numbers(data.get("numbers")),
                to_int(data.get("d"), "d"),
                to_int(data.get("n"), "n")
            )

        # Casser RSA avec la clé publique (n, e)
        elif operation == "crack":
            result = rsa.crack(
                to_int(data.get("n"), "n"),
                to_int(data.get("e"), "e"),
                to_numbers(data.get("numbers"))
            )

        else:
            raise ValueError("Invalid operation")

        return jsonify({"success": True, "result": result})

    except (ValueError, TypeError) as error:

        return jsonify({
            "success": False,
            "error": str(error)
        }), 400


# ---------- TP3 : empreintes SHA-256 ----------

@app.route("/api/hash", methods=["POST"])
def hash_route():

    try:
        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            raise ValueError("Invalid JSON data")

        operation = data.get("operation")

        # Empreinte d'un texte (le texte vide est autorisé)
        if operation == "text":
            text = data.get("message", "")

            if not isinstance(text, str):
                raise ValueError("Message must be a string")

            result = hashing.hash_text(text)

        # Bonus : retrouver un mot de passe de 4 lettres
        elif operation == "bruteforce":
            target = str(data.get("hash", "")).strip().lower()

            if not re.fullmatch(r"[0-9a-f]{64}", target):
                raise ValueError("Invalid SHA-256 hash")

            result = hashing.crack_password(target)

            if result is None:
                raise ValueError("No 4-letter password matches this hash")

        else:
            raise ValueError("Invalid operation")

        return jsonify({"success": True, "result": result})

    except (ValueError, TypeError) as error:

        return jsonify({
            "success": False,
            "error": str(error)
        }), 400


# Empreinte d'un fichier envoyé depuis le navigateur
@app.route("/api/hash/file", methods=["POST"])
def hash_file_route():

    uploaded = request.files.get("file")

    if uploaded is None:
        return jsonify({"success": False, "error": "File is required"}), 400

    return jsonify({
        "success": True,
        "result": hashing.hash_file(uploaded.stream)
    })


# Comparaison de deux fichiers : identiques ou modifiés ?
@app.route("/api/hash/compare", methods=["POST"])
def hash_compare_route():

    first = request.files.get("file1")
    second = request.files.get("file2")

    if first is None or second is None:
        return jsonify({
            "success": False,
            "error": "Two files are required"
        }), 400

    return jsonify({
        "success": True,
        "result": hashing.compare_files(first.stream, second.stream)
    })


# Démarrage du serveur
if __name__ == "__main__":
    app.run(debug=True, port=5000)
