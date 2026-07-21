# Python backend for DataLens

## Run locally

1. Create a virtual environment
   - `python -m venv .venv`
   - `.venv\Scripts\activate`
2. Install dependencies
   - `pip install -r requirements.txt`
3. Copy environment file
   - `copy .env.example .env`
4. Start server
   - `python app.py`

The service exposes:

- `GET /health`
- `GET /db-test`
- `POST /ask`
