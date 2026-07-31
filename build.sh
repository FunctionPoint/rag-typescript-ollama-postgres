#!/bin/bash
# This script builds and tests the Node project.

# Exit script if a step fails
set -e
# Set working directory to script directory.
cd "$(dirname "$0")"

echo "==== Building: TestRag"

# Compile TypeScript

tsc

