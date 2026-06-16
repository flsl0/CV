#!/bin/bash
# without spaces
# jq 'with_entries(.value |= gsub(".";"█"))' prod.json > redacted.json
# jq 'with_entries(.value |= gsub("[[:alnum:][:space:]]"; "█"))' prod.json > redacted.json

# with spaces
jq 'with_entries(.value |= gsub("[[:alnum:]]"; "█"))' data.json > redacted.json
