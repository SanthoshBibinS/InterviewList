import jwt
import os

from functools import wraps
from flask import request, jsonify

from dotenv import load_dotenv


load_dotenv()


def token_required(function):

    @wraps(function)
    def wrapper(*args, **kwargs):


        token = None


        if "Authorization" in request.headers:

            token = (
                request.headers["Authorization"]
                .split(" ")[1]
            )


        if not token:

            return jsonify(
                {
                    "message": "Token missing"
                }
            ), 401



        try:

            data = jwt.decode(
                token,
                os.getenv("SECRET_KEY"),
                algorithms=["HS256"]
            )


            request.user_id = data["user_id"]



        except:


            return jsonify(
                {
                    "message": "Invalid token"
                }
            ), 401



        return function(
            *args,
            **kwargs
        )


    return wrapper