#!/bin/bash
# Build one of the two sites and publish it to the OVH web hosting over SFTP (encrypted, port 22).
#   ./deploy.sh            freelance portfolio -> ~/tiago  (https://tiago.dicquemare-solution.fr, OVH multisite entry)
#   ./deploy.sh studio     studio / agency     -> ~/www    (https://dicquemare-solution.fr)
# Credentials come from ../secret_variables.properties (HOST, USERNAME, PASSWORD), same as the Flutter deploy.
# WARNING: `mirror --delete` replaces everything in the target folder.
set -euo pipefail
cd "$(dirname "$0")"

TARGET="${1:-freelance}"
case "$TARGET" in
  freelance) BUILD='build';        LOCAL_DIR='./dist';        REMOTE_DIR='tiago'; HOSTNAME='tiago.dicquemare-solution.fr' ;;
  studio)    BUILD='build:studio'; LOCAL_DIR='./dist-studio'; REMOTE_DIR='www';   HOSTNAME='dicquemare-solution.fr' ;;
  *) echo "Usage: $0 [freelance|studio]" >&2; exit 1 ;;
esac

npm run "$BUILD"

# shellcheck disable=SC1091
source ../secret_variables.properties

echo "Deploying $TARGET: $LOCAL_DIR to $HOST:$REMOTE_DIR"
lftp -u "$USERNAME","$PASSWORD" "sftp://$HOST:22" <<EOF
set sftp:auto-confirm yes
set net:max-retries 2
mirror -R --delete --parallel=4 --verbose "$LOCAL_DIR" "$REMOTE_DIR"
bye
EOF
echo "Deployment completed."

# IndexNow: tell Bing, Yandex, Seznam, Naver (Bing feeds ChatGPT and Copilot search) that the pages changed.
INDEXNOW_KEY='02f81dffdde73c967650f6d42f549780'
URLS=$(grep -o '<loc>[^<]*' "$LOCAL_DIR/sitemap.xml" | sed 's/<loc>//' | python3 -c 'import sys,json;print(json.dumps([l.strip() for l in sys.stdin if l.strip()]))')
curl -sS -o /dev/null -w "IndexNow: HTTP %{http_code}\n" -X POST https://api.indexnow.org/indexnow \
  -H 'Content-Type: application/json; charset=utf-8' \
  -d "{\"host\":\"$HOSTNAME\",\"key\":\"$INDEXNOW_KEY\",\"keyLocation\":\"https://$HOSTNAME/$INDEXNOW_KEY.txt\",\"urlList\":$URLS}" || true
