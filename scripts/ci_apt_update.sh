#!/usr/bin/env bash
# Refresh the apt package lists on a GitHub-hosted Ubuntu runner.
#
# The runner image ships package sources that our jobs never install from
# (packages.microsoft.com). When one of them answers with an error,
# `apt-get update` fails and the job fails with it, although every package
# we need comes from the Ubuntu archive. This script removes those sources,
# then runs `apt-get update` up to three times.
#
# For CI only: it deletes files under /etc/apt and calls sudo.
set -euo pipefail

if [ "${CI:-}" != "true" ]; then
  echo "ci_apt_update.sh: for CI runners only (CI is not 'true')" >&2
  exit 2
fi

for source in /etc/apt/sources.list.d/*; do
  [ -f "$source" ] || continue
  if grep -q 'packages\.microsoft\.com' "$source"; then
    echo "removing unused package source: $source"
    sudo rm -f "$source"
  fi
done

for attempt in 1 2 3; do
  if sudo apt-get update; then
    exit 0
  fi
  echo "apt-get update failed (attempt $attempt of 3)" >&2
  sleep $((attempt * 15))
done
exit 1
