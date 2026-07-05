from flask import Flask
from flask_cors import CORS
from routes.interviews import interview

from routes.auth import auth


app = Flask(__name__)


CORS(app)


app.register_blueprint(
    auth,
    url_prefix="/api/auth"
)

app.register_blueprint(
    interview,
    url_prefix="/api/interviews"
)


@app.route("/")
def home():

    return {
        "message": "Interview Tracker API Running"
    }



if __name__ == "__main__":

    app.run(
        debug=True,
        port=5000
    )