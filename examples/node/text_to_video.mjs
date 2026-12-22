// Text to video: one long take with sound.

import { make } from "./tikiapi.mjs";

await make("text_to_video", {
  model: "kling-4.5",
  prompt: "One take through a night train: the camera glides from the last carriage to the driver's cab, past a chess game, a sleeping violinist and a child at the window. Wheels on rails, low voices",
  duration: 15,
  aspect_ratio: "16:9",
  resolution: "480p",
});
