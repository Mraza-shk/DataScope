import os
from urllib.parse import quote_plus
from dotenv import load_dotenv

#load environment variables from .env
load_dotenv()

#API CONFIG
ADZUNA_BASE_URL = "https://api.adzuna.com/v1/api"

ADZUNA_APP_ID = os.getenv("ADZUNA_APP_ID")
ADZUNA_API_KEY = os.getenv("ADZUNA_API_KEY")
ADZUNA_RETRIES = int(
    os.getenv("ADZUNA_RETRIES", 3)
)

ADZUNA_DELAY = int(
    os.getenv("ADZUNA_DELAY", 1)
)

ADZUNA_RESULTS_PER_PAGE = int(
    os.getenv("ADZUNA_RESULTS_PER_PAGE", 50)
)

#DATABASE CONFIG
DB_HOST = os.getenv("DB_HOST")
DB_PORT = os.getenv("DB_PORT")
DB_NAME = os.getenv("DB_NAME")
DB_USER = os.getenv("DB_USER")
DB_PASSWORD = os.getenv("DB_PASSWORD") 

# Encode credentials safely
DB_USER_ENCODED = quote_plus(DB_USER)
DB_PASSWORD_ENCODED = quote_plus(DB_PASSWORD)

DATABASE_URL = (
    f"postgresql://{DB_USER}:{quote_plus(DB_PASSWORD)}"
    f"@{DB_HOST}:{DB_PORT}/{DB_NAME}"
    f"?sslmode=require"
)