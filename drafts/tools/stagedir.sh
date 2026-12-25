# the page as it is published: the repo's own fonts and today's gym.js are added here, not copied into drafts/
S=/tmp/claude-0/s/264281742879/scratchpad; R=/home/user/crimpossible.github.io
rm -rf $S/site; mkdir -p $S/site/fonts; cp -r $R/drafts/{index.html,page.css,page.js,text.js,files,pics} $S/site/; rm -f $S/site/files/edges.bin; cp $R/fonts/*.woff2 $S/site/fonts/
