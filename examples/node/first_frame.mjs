// Image to video: the video starts on your photo and keeps its shape.

import { make } from "./tikiapi.mjs";

await make("first_frame", {
  model: "kling-4.5",
  prompt: "Slow half circle around the bottle, drops run down the glass, the string lights sway in the wind, waves and a quiet ukulele",
  images: ["https://raw.githubusercontent.com/tikiapi/kling-4.5-api/main/assets/inputs/bottle-at-the-bar.jpg"],
  image_mode: "first_frame",
  duration: 5,
  resolution: "480p",
});
