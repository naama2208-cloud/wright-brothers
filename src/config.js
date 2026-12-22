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
    mode:'stills',

    stills:[
      /* focus = the point the camera moves toward (0–1 from top-left); zoom from → to over this photo's stretch */
      {src:'assets/journey/workshop.jpg', depth:'assets/journey/workshop-depth.png', focus:[.46,.36], from:1.04, to:2.3, light:'warm'},
      {src:'assets/journey/kittyhawk.jpg',depth:'assets/journey/kittyhawk-depth.png',focus:[.62,.42], from:1.02, to:1.32, light:'cool'}
    ],
    crossfade:.22,                 /* share of each photo's stretch spent crossfading into the next */
    bloom:true,                    /* the crossfade goes through daylight (leaving through the doors) */

    sequence:{pattern:'assets/sequence/frame_{i}.webp', count:0, start:1, pad:4},

    dimAtEnd:.35                   /* darken the last picture a little so the invitation reads */
  },

  particles:{on:false, count:70},   /* dust in the workshop, sand blown sideways on the dunes */

  launch:'2027-01-25T12:00:00+02:00',
  invitation:{where:'Kitty Hawk', when:'Monday 25.01.2027'}
};
