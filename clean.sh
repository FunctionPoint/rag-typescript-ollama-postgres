#!/bin/bash
# This script removes all installed / compiled / generated artifacts for this project.

# Exit script if a step fails
set -e
# Change to script folder.
cd "$(dirname "$0")"

echo "==== Cleaning: TestRag"

rm -fr ./out
rm -f *.tmp
