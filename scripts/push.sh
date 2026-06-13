#!/usr/bin/env bash
# Build multi-arch image and push to Docker Hub.
#
# Usage:
#   DOCKERHUB_USER=youruser ./scripts/push.sh            # tags :latest and :<git-sha>
#   DOCKERHUB_USER=youruser TAG=v0.2.0 ./scripts/push.sh # also tags :v0.2.0
#
# Requires: docker buildx, `docker login` already performed.

set -euo pipefail

: "${DOCKERHUB_USER:?Set DOCKERHUB_USER to your Docker Hub username}"
IMAGE="${DOCKERHUB_USER}/ferry-times"
PLATFORMS="${PLATFORMS:-linux/amd64,linux/arm64}"

SHA="$(git rev-parse --short HEAD 2>/dev/null || echo dev)"
TAG="${TAG:-}"

TAGS=(--tag "${IMAGE}:latest" --tag "${IMAGE}:${SHA}")
if [[ -n "${TAG}" ]]; then
  TAGS+=(--tag "${IMAGE}:${TAG}")
fi

if ! docker buildx inspect ferry-times-builder >/dev/null 2>&1; then
  docker buildx create --name ferry-times-builder --use >/dev/null
else
  docker buildx use ferry-times-builder
fi

echo "Building ${IMAGE} for ${PLATFORMS} (sha=${SHA}, tag=${TAG:-none})…"
docker buildx build \
  --platform "${PLATFORMS}" \
  "${TAGS[@]}" \
  --push \
  .

echo "Pushed:"
printf '  %s\n' "${IMAGE}:latest" "${IMAGE}:${SHA}" ${TAG:+"${IMAGE}:${TAG}"}
