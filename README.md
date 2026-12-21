# Μπλόφα! — how to put it online

This folder is the whole website. It has no server and no database: the host's
phone runs the game, and the other phones connect to it directly.

## Before you go live

1. Open `privacy.html` and fill in the two highlighted blanks (your name and email).
2. Check the name "Μπλόφα" on EUIPO's free TMview search (tmdn.org/tmview).

## Option A: Netlify (easiest, free)

1. Unzip this folder.
2. Create a free account at netlify.com.
3. Go to app.netlify.com/drop and drag the unzipped folder onto the page.
4. You get an address like `something.netlify.app`. Rename it under
   Site configuration → Change site name (e.g. `blofa-game.netlify.app`).

## Option B: GitHub Pages (free)

1. Create a new public repository on github.com.
2. Upload all the files (keep the `fonts` and `js` folders).
3. Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
4. After a minute the game is at `yourname.github.io/repository-name`.

## Playing

- The host taps "Νέο δωμάτιο" and then "Στείλε σύνδεσμο" to send friends a link.
- Opening the link takes friends straight to the room. They can also type the code
  (format KM4TZ7). Codes only use letters that look the same in Greek and Latin,
  so typing them on a Greek keyboard works too.
- The room locks when the game starts. Anyone arriving later waits and joins the next game.
- Missing Greek accent marks are added to answers automatically (καλημερα → καλημέρα).
  Spelling mistakes are left as they are.
- The host must keep the page open during the game. If the host's page reloads,
  the game picks up where it left off.

## Notes

- Connections go through the free public PeerJS service (0.peerjs.com). It's fine
  for friends, but has no uptime guarantee. For heavy use, you can run your own
  PeerJS server and point the `Peer(...)` calls at it.
- Fonts (Comfortaa, Fira Sans) are included under the SIL Open Font License
  (`fonts/OFL-LICENSE.txt`). PeerJS is MIT licensed (`js/peerjs-LICENSE.txt`).
- `accents.txt` is derived from the FrequencyWords Greek list by Hermit Dave
  (github.com/hermitdave/FrequencyWords), licensed CC BY-SA 4.0. That file stays
  under the same license; keep this credit if you publish the site.
- To add questions, edit the `BANK` list near the top of the script in `index.html`.
  Questions with `truth:true` need a real answer as the second item.
