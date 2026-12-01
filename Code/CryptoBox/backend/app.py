
from flask import Flask, request, jsonify
from flask_cors import CORS
from algorithms import caesar, substitution, transposition, vigenere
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


# Démarrage du serveur
if __name__ == "__main__":
    app.run(debug=True, port=5000)
