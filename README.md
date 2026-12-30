# Friends holo cards

Plain HTML, CSS and JavaScript. No build step. Upload this folder to any static host.

- It must be served over https. Phones only share tilt on secure pages, and opening `index.html` directly from a folder breaks the sound and card masks.
- Edit messages, menu names and menu order in `cards.js`.
- The sounds in `assets/audio` are stand-ins. Replace `music.mp3`, `hover.mp3`, `select.mp3` and `flip.mp3` with the ones from the invite and keep the file names.
- Each card has its own link, for example `/#architect`. Ids: headgirl, architect, wizard, pimp, coolkid, writer, loverboy.
- Every message is readable by anyone who has the site link.
