from pymongo import MongoClient
import os
from dotenv import load_dotenv


load_dotenv()


client = MongoClient(
    os.getenv("MONGO_URI")
)


db = client["interview_tracker"]


users = db["users"]


interviews = db["interviews"]