/* ---------------------------------------------------------------------------
   THE ONLY FILE YOU EDIT TO ADD FOOTAGE.

   Every video on the page is a Google Drive file. Put the file's ID in "id"
   below and the page does the rest: it shows the video's own Drive thumbnail
   as the poster, and plays the video inside Drive's player when a visitor
   taps it. No download, no YouTube, no Instagram.

   THE FILE HAS TO BE SHARED, or it will not play:
   in Drive, right-click the video > Share > General access >
   "Anyone with the link" > Viewer. Do that once per video, or once for the
   folder if every video is in it.

   The ID is the part of the share link between /d/ and /view:
   https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/view?usp=sharing
                                   ^^^^^^^^^^^^^^^^^^^^^^^^^^^ that is the id

   A slot with no id and no file stays the empty 9:16 placeholder it is now.

   "file" is only for the demo clip that ships with this page; real footage
   uses "id". "poster" is optional: a still of your own, as a file name inside
   media/ (for example "levo-hero.jpg"), for when you want a frame other than
   the one Drive picks.
--------------------------------------------------------------------------- */

window.MO_VIDEOS = {

  /* Where poster images live, relative to this page. Leave it as it is. */
  mediaFolder: "media/",

  /* The order of the category tabs, and of the library. */
  categories: ["Talking head", "Athletes", "Classes", "Tournaments & events"],

  /* The one big video at the top of the page. */
  hero: { id: "", poster: "" },

  /* The four videos under "The best of it", one per category. */
  top: [
    { tag: "Talking head",         id: "", poster: "" },
    { tag: "Athletes",             id: "", poster: "" },
    { tag: "Classes",              id: "", poster: "" },
    { tag: "Tournaments & events", id: "", poster: "" }
  ],

  /* The library, by category. Add or remove entries freely: the page counts
     them and the rail arrows follow. "All work" is every category in order. */
  library: {

    "Talking head": [
      { id: "", file: "sample.mp4", poster: "sample-poster.jpg" }, /* demo clip, replace it */
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" }
    ],

    "Athletes": [
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" }
    ],

    "Classes": [
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" }
    ],

    "Tournaments & events": [
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" },
      { id: "", poster: "" }
    ]

  }
};
