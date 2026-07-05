from flask import Blueprint, request, jsonify

from database import users

import bcrypt

import jwt

import os

from datetime import datetime, timedelta

from dotenv import load_dotenv


load_dotenv()


auth = Blueprint(
    "auth",
    __name__
)


# =====================
# SIGNUP
# =====================

@auth.route(
    "/signup",
    methods=["POST"]
)
def signup():

    data = request.json


    if users.find_one({"email": data["email"]}):

        return jsonify(
            {
                "message": "Email already exists"
            }
        ), 400


    hashed_password = bcrypt.hashpw(
        data["password"].encode("utf-8"),
        bcrypt.gensalt()
    )


    users.insert_one(
        {
            "fullName": data["fullName"],
            "username": data["username"],
            "email": data["email"],
            "password": hashed_password.decode("utf-8"),
        }
    )


    return jsonify(
        {
            "message": "Account created successfully"
        }
    ), 201



# =====================
# LOGIN
# =====================

@auth.route(
    "/login",
    methods=["POST"]
)
def login():

    data = request.json


    user = users.find_one(
        {
            "email": data["email"]
        }
    )


    if not user:

        return jsonify(
            {
                "message": "User not found"
            }
        ), 404


    check_password = bcrypt.checkpw(
        data["password"].encode("utf-8"),
        user["password"].encode("utf-8")
    )


    if not check_password:

        return jsonify(
            {
                "message": "Wrong password"
            }
        ), 401



    token = jwt.encode(
        {
            "user_id": str(user["_id"]),
            "exp": datetime.utcnow()
            +
            timedelta(hours=24)
        },
        os.getenv("SECRET_KEY"),
        algorithm="HS256"
    )


    return jsonify(
        {
            "message": "Login successful",

            "token": token,

            "user": {
                "fullName": user["fullName"],
                "username": user["username"],
                "email": user["email"],
            }
        }
    )