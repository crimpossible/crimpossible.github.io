# look.sh <a|b|c> [shots] : pack the drafts and photograph one of them in the real game
cd /tmp/claude-0/s/264281742879/scratchpad/work; node bundle.cjs /home/user/crimpossible.github.io/drafts/src/stage.js out/stage.js && DRAFT=$1 NODE_PATH=$(npm root -g) timeout 110 node shots.cjs $1 $PWD/out/stage.js /tmp/claude-0/s/264281742879/scratchpad/look "$2"
