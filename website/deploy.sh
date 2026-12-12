#!/bin/bash
# Build the Astro site and publish it to the OVH web hosting (www/) over SFTP (encrypted, port 22).
# Credentials come from ../secret_variables.properties (HOST, USERNAME, PASSWORD), same as the Flutter deploy.
# WARNING: `mirror --delete` replaces everything in /www (the current Flutter site included).
set -euo pipefail
cd "$(dirname "$0")"

npm run build

# shellcheck disable=SC1091
source ../secret_variables.properties

LOCAL_DIR='./dist'
REMOTE_DIR='www'   # relative to the SFTP home (/home/dicques)

echo "Deploying $LOCAL_DIR to $HOST:$REMOTE_DIR"
lftp -u "$USERNAME","$PASSWORD" "sftp://$HOST:22" <<EOF
set sftp:auto-confirm yes
set net:max-retries 2
mirror -R --delete --parallel=4 --verbose "$LOCAL_DIR" "$REMOTE_DIR"
bye
EOF
echo "Deployment completed."

# IndexNow: tell Bing, Yandex, Seznam, Naver (Bing feeds ChatGPT and Copilot search) that the pages changed.
INDEXNOW_KEY='02f81dffdde73c967650f6d42f549780'
URLS=$(grep -o '<loc>[^<]*' dist/sitemap.xml | sed 's/<loc>//' | python3 -c 'import sys,json;print(json.dumps([l.strip() for l in sys.stdin if l.strip()]))')
curl -sS -o /dev/null -w "IndexNow: HTTP %{http_code}\n" -X POST https://api.indexnow.org/indexnow \
  -H 'Content-Type: application/json; charset=utf-8' \
  -d "{\"host\":\"dicquemare-solution.fr\",\"key\":\"$INDEXNOW_KEY\",\"keyLocation\":\"https://dicquemare-solution.fr/$INDEXNOW_KEY.txt\",\"urlList\":$URLS}" || true
