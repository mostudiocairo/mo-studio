/* ---------------------------------------------------------------------------
   THE ONLY FILE YOU EDIT TO ADD FOOTAGE.

   1. Put your video files and their poster images in the media/ folder.
   2. Write each file's name in the list below.
   3. Save. That is the whole job: no other file needs touching.

   A slot with an empty name ("") stays as the empty 9:16 placeholder it is
   now. Fill the name and the slot becomes a real video card that plays a
   silent preview and opens full screen when tapped.

   Every video is vertical 9:16. The poster is the still frame shown before
   the video plays; it can be a frame pulled from the video itself.
--------------------------------------------------------------------------- */

window.MO_VIDEOS = {

  /* Where the files live, relative to this page. Leave it as it is. */
  mediaFolder: "media/",

  /* The order of the category tabs, and of the library. */
  categories: ["Talking head", "Athletes", "Classes", "Tournaments & events"],

  /* The one big video at the top of the page. */
  hero: { file: "", poster: "" },

  /* The four videos under "The best of it", one per category. */
  top: [
    { tag: "Talking head",        file: "", poster: "" },
    { tag: "Athletes",            file: "", poster: "" },
    { tag: "Classes",             file: "", poster: "" },
    { tag: "Tournaments & events", file: "", poster: "" }
  ],

  /* The library, by category. Add or remove entries freely: the page counts
     them and the rail arrows follow. "All work" is every category in order. */
  library: {

    "Talking head": [
      { file: "sample.mp4", poster: "sample-poster.jpg" }, /* demo clip, replace it */
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" }
    ],

    "Athletes": [
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" }
    ],

    "Classes": [
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" }
    ],

    "Tournaments & events": [
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" },
      { file: "", poster: "" }
    ]

  }
};
