#!/usr/bin/env bash

for day in ./days/*; do
  name=$(basename $day)
  echo "#########"
  printf '# %-5s #\n' "$name"
  echo "#########"
  bun run $day/solution.ts
  echo ""
done