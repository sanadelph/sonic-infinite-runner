import {k} from "./kaplayContext";

export const craeteBox = (posX, posY, text) => {
  const box = k.add([
    k.rect(400,400, {radius: 4}),
    k.color(0, 0, 0),
    k.area(),
    k.anchor("center"),
    k.outline(6, k.Color.fromArray([255,255,255])),
    k.pos(posX, posY),
  ]);

  box.add([
    k.text(text, {font:"mania", size:100}),
    k.anchor("center"),
  ]);
};

export const addText = (posX, posY, text, textSize) => {
  k.add([
    k.text(text, {font: "mania", size:textSize}),
    k.anchor("center"),
    k.pos(posX, posY),
  ]);
}