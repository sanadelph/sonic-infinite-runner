import {k} from "../kaplayContext";

export default function makeRing(pos) {
  const ring = k.add([
    k.sprite("ring", {anim: "spin"}),
    k.area(),
    k.scale(4),
    k.anchor("center"),
    k.pos(pos),
    k.offscreen(),
    "ring", // a tag to identify the object
  ]);

  return ring;
}