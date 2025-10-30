import { k } from "../kaplayContext";
import makeSonic from "../entities/sonic";
import { addText } from "../utils";

export default function mainMenu() {
  if(!k.getData("best-score"))
      k.setData("best-score", 0);

  k.onButtonPress("jump", () => k.go("game"));

  const bgPieceWidth = 1920;
  const bgPieces = [
    k.add([
      k.sprite("chemical-bg"), 
      k.pos(0,0), 
      k.scale(2),
      k.opacity(.8),
    ]),
    k.add([
      k.sprite("chemical-bg"), 
      k.pos(bgPieceWidth * 2,0),  // when we want to place the second image right behind the first one
                                  // we multiply by 2 so the coordinates of the second one is where the first one ends
      k.scale(2),
      k.opacity(.8),
    ]),
  ];

  const platformsWidth = 1280;
  const platforms = [
      k.add([k.sprite("platforms"), k.pos(0,450), k.scale(4)]),
      k.add([k.sprite("platforms"), k.pos(platformsWidth * 4, 450), k.scale(4)]),
  ];

  addText(k.center().x, 200, "SONIC INFINITE RUNNER", 96);
  addText(k.center().x, k.center().y - 200, "Press Space/Click to play", 48);

  makeSonic(k.vec2(200, 745));

  k.onUpdate(() => {
    // background scroll animation
    if(bgPieces[1].pos.x < 0) {
      bgPieces[0].moveTo(bgPieces[1].pos.x + (bgPieceWidth * 2), 0)
      bgPieces.push(bgPieces.shift());
    }
    
    bgPieces[0].move(-100, 0);
    bgPieces[1].moveTo(bgPieces[0].pos.x + (bgPieceWidth * 2), 0);
    
    // platforms scroll animation
    if(platforms[1].pos.x < 0) {
      platforms[0].moveTo(platforms[1].pos.x + platformsWidth * 4, 450)
      platforms.push(platforms.shift());
    }

    platforms[0].move(-4000, 0);
    platforms[1].moveTo(platforms[0].pos.x + platformsWidth * 4, 450);
  });
}