/* ONE PLACE TO CHANGE THINGS.
   Scroll length, where each moment sits, which photos/frames the journey uses, particles, launch time.

   journey.mode — the single switch:
     'stills'   : crossfade between still photos, each one pushing slowly forward toward its focus point (default now)
     'sequence' : scrub through an image sequence (frames extracted from a video). Fill in `sequence` below.
     'depth'    : the stills with a depth map each (parallax). Needs `depth` files next to each still.

   To use your video clips:
     1. Extract frames, e.g.  ffmpeg -i clip.mp4 -vf "fps=24,scale=1600:-1" -c:v libwebp -q:v 78 assets/sequence/frame_%04d.webp
     2. Set mode:'sequence' and count to the number of frames.  */
window.WB_CONFIG={
  /* one stop = one screen height of scrolling */
  stops:{quote:0,declaration:1,journeyFrom:2,journeyTo:8,invitation:8},
  scroll:{smoothing:5.5},          /* higher = follows the scroll faster; lower = softer, floatier */

  journey:{
    on:true,                       /* false = no photo journey: the line → the declaration → the invitation, all in the air */
    mode:'hangar',                  /* 'world': the photos hang in the 3D air and you fly into each (one stop per photo) */

    stills:[
      /* each chapter = one slot. focus = where the camera moves toward (0–1 from top-left); zoom from → to.
         grade: 'warm' | 'cool' (slate blue-grey) · air: 'none' | 'airflow' | 'sand' · bloomOut: leave through daylight
         curve: gentle concave panorama (0 = flat) · horizon: where the horizon sits (0–1), kept straight by the curve */
      {chapter:'workshop', src:'assets/journey/workshop.jpg', focus:[.6,.6],  from:1.04, to:1.55, grade:'warm', air:'none'},
      {chapter:'windbox',  src:'assets/journey/windbox.jpg',  focus:[.31,.66],from:1.04, to:1.6,  grade:'cool', air:'airflow'},   /* the camera moves into the mouth of the funnel */
      {chapter:'departure',world:false,src:'assets/journey/workshop.jpg', focus:[.46,.36],from:1.3,  to:3.2,  grade:'warm', air:'none', bloomOut:true},
      {chapter:'dunes',    src:'assets/journey/dunes.jpg',    focus:[.55,.45],from:1.06, to:1.3,  grade:'warm', air:'sand', curve:.06, horizon:.42}
    ],
    crossfade:.22,                 /* share of each photo's stretch spent crossfading into the next */
    bloom:true,                    /* the crossfade goes through daylight (leaving through the doors) */

    sequence:{pattern:'assets/sequence/frame_{i}.webp', count:0, start:1, pad:4},

    dimAtEnd:.35                   /* darken the last picture a little so the invitation reads */
  },

  particles:{on:true, count:90},     /* thin horizontal streaks only (no dots): airflow at the wind box, sand on the dunes */

  /* sound: procedural by default. To use your own recordings, put mp3 paths here (they loop). */
  audio:{room:null, hum:null, coast:null, air:null, volume:.7},

  launch:'2027-01-25T12:00:00+02:00',
  invitation:{where:'Kitty Hawk', when:'Monday 25.01.2027'}
};
