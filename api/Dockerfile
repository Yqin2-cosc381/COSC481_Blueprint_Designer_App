# Use a Python image with uv pre-installed
FROM ghcr.io/astral-sh/uv:python3.12-bookworm-slim

# 1. SETUP USER AND DIRECTORY IMMEDIATELY
RUN groupadd --system --gid 999 nonroot \
 && useradd --system --gid 999 --uid 999 --create-home nonroot

WORKDIR /app
# Ensure nonroot owns the app directory before we start
RUN chown nonroot:nonroot /app

# 2. GLOBAL SETTINGS
ENV UV_COMPILE_BYTECODE=1
ENV UV_LINK_MODE=copy
ENV UV_NO_DEV=1

# Change cache to a location the nonroot user can write to
ENV UV_CACHE_DIR=/home/nonroot/.cache/uv
ENV PATH="/app/.venv/bin:$PATH"

# 3. RUN AS NON-ROOT FROM HERE ON
USER nonroot

# Copy dependency files first
COPY --chown=nonroot:nonroot pyproject.toml uv.lock ./

# Install dependencies
# We don't need --mount=type=cache if we are hitting permission issues in /tmp
RUN uv sync --locked --no-install-project

# Copy the rest of the source
COPY --chown=nonroot:nonroot . .

# Final sync to install the project itself
RUN uv sync --locked

ENTRYPOINT []

CMD ["uv", "run", "uvicorn", "src.app:app", "--host", "0.0.0.0", "--port", "80"]