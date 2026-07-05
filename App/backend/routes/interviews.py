from flask import Blueprint, request, jsonify

from database import interviews

from bson import ObjectId

from middleware.auth_middleware import token_required


interview = Blueprint(
    "interview",
    __name__
)


# =====================
# ADD INTERVIEW
# =====================

@interview.route(
    "/add",
    methods=["POST"]
)
@token_required
def add_interview():

    data = request.json


    new_interview = {

        "user_id": request.user_id,

        "company": data["company"],

        "role": data["role"],

        "date": data["date"],

        "time": data["time"],

        "round": data["round"],

        "mode": data["mode"],

        "status": data["status"],

    }


    interviews.insert_one(
        new_interview
    )


    return jsonify(
        {
            "message": "Interview added successfully"
        }
    ), 201



# =====================
# GET USER INTERVIEWS
# =====================

@interview.route(
    "/",
    methods=["GET"]
)
@token_required
def get_interviews():


    data = []


    user_interviews = interviews.find(
        {
            "user_id": request.user_id
        }
    )


    for item in user_interviews:

        data.append(
            {
                "id": str(item["_id"]),

                "company": item["company"],

                "role": item["role"],

                "date": item["date"],

                "time": item["time"],

                "round": item["round"],

                "mode": item["mode"],

                "status": item["status"],
            }
        )


    return jsonify(data)



# =====================
# DELETE OWN INTERVIEW
# =====================

@interview.route(
    "/<id>",
    methods=["DELETE"]
)
@token_required
def delete_interview(id):


    interviews.delete_one(
        {
            "_id": ObjectId(id),

            "user_id": request.user_id
        }
    )


    return jsonify(
        {
            "message": "Interview deleted"
        }
    )
# =====================
# UPDATE INTERVIEW
# =====================

@interview.route(
    "/<id>",
    methods=["PUT"]
)
@token_required
def update_interview(id):


    data = request.json


    interviews.update_one(

        {
            "_id": ObjectId(id),

            "user_id": request.user_id
        },


        {
            "$set": {

                "company": data["company"],

                "role": data["role"],

                "date": data["date"],

                "time": data["time"],

                "round": data["round"],

                "mode": data["mode"],

                "status": data["status"],

            }
        }

    )


    return jsonify(
        {
            "message": "Interview updated successfully"
        }
    )