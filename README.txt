MO Studio — gym reels site
===================

A plain static website. No build step, no server, no framework, no accounts.
Open index.html in any browser and it works, straight from the folder.

What is in here
---------------
  index.html     the page
  styles.css     all the styling
  app.js         the tabs, the arrows, the full-screen player
  videos.js      THE LIST OF VIDEOS  (the only file you edit)
  fonts/         the three typefaces, bundled
  media/         your video files and their poster images go here

Adding footage
--------------
1. Drop the video and its poster image into media/.
2. Open videos.js and write the file names in the list, for example:

       hero: { file: "levo-fahd.mp4", poster: "levo-fahd.jpg" },

   Leave a slot as { file: "", poster: "" } and it stays an empty 9:16
   placeholder, exactly as it looks now.
3. Save. Reload the page.

Nothing else needs touching. The category tabs, the counts and the rail
arrows all follow the lists in videos.js, so adding a video to a category
automatically shows up in "All work" too.

Every video is vertical 9:16. The poster is the still shown before the
video starts; a frame pulled from the video works well.

Putting it on a domain
----------------------
Upload the contents of this folder (not the folder itself) to the root of
the hosting, so that index.html sits at the top level. Any static host
works: a normal web host over FTP, Netlify, Vercel, Cloudflare Pages,
GitHub Pages. No database, no PHP, no Node.

If the site ever moves into a subfolder instead of the domain root, the
paths in videos.js (mediaFolder) and the font paths in styles.css are the
only two places that would need to change.
