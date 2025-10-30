import kaplay from "kaplay";

export const k = kaplay({
  width: 1920,
  height: 1080,
  letterbox: true, // scale canvas to keep aspect ratio
  background: [0, 0, 0],
  global: false,
  touchToMouse: true,
  buttons: {
    jump: {
      keyboard: ["space", "up"],
      mouse: "left"
    },
  },
  // remember to uncomment after dev mode
  // debug: false
});