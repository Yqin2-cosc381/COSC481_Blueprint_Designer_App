run locally:
install uv globally
uv run uvicorn src.app:app --host 0.0.0.0 --port 8000

run in server:
git actions will build docker image and push to server to run
http://159.89.148.62:8000/ is the api url