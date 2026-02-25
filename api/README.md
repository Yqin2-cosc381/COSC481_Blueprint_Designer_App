run locally:
install uv globally
uv run uvicorn src.app:app --host 0.0.0.0 --port 8000

run in cloud:
git actions will build docker image and push to cloud to run
http://159.89.148.62:8000/ is the api url

API and mongodb are running separately in cloud, so docker compose is for local development not production,
production env, mongodb is running individually in the same network: app-network, it will be created in cloud by
devops not develop for secure reasons.
and the mongodb is starting by devops not any pipline in the backend repo since mongodb is controlled by devops not dev to
prevent data, dev only have the right to write and read data from the blue_print database in mangodb