import makeMotobug from "../entities/motobug";
import makeRing from "../entities/ring";
import makeSonic from "../entities/sonic";
import { k } from "../kaplayContext";

export default function game() {
  k.setGravity(3100);
  const citySFX = k.play("city", {volume:.1, loop:true});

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

  // score
  let score = 0;
  let scoreMultiplier = 0;

  const scoreText = k.add([
    k.text(`SCORE: ${score}`, {font: "mania", size: 72}),
    k.pos(20, 20),
  ])

  // sonic
  const sonic = makeSonic(k.vec2(200, 745));
  sonic.setControls();
  sonic.setEvents();
  sonic.onCollide("enemy", (enemy) => {
    if(!sonic.isGrounded()) {
      k.play("destroy", {volume:.3});
      k.play("hyper-ring", {volume:.3});
      k.destroy(enemy);
      sonic.play("jump");
      sonic.jump();
      // when sonic jumps on an enemy once it gives 1
      // but the next times this happens the score will be 10 times
      // the scoreMultiplier
      scoreMultiplier += 1;
      score += 10 * scoreMultiplier;
      scoreText.text = `SCORE: ${score}`;
      if(scoreMultiplier === 1) sonic.ringCollectUI.text = "+10";
      if(scoreMultiplier > 1) sonic.ringCollectUI.text = `x${scoreMultiplier}`;
      k.wait(1, () => {
        sonic.ringCollectUI.text = "";
      });
      return;
    }

    k.play("hurt", {volume:.3});
    k.setData("current-score", score);
    k.go("gameover", citySFX);
  });
  sonic.onCollide("ring", (ring) => {
    k.play("ring", {volume:.3});
    k.destroy(ring);
    score++;
    scoreText.text = `SCORE: ${score}`;
    sonic.ringCollectUI.text = "+1";
    k.wait(1, () => (sonic.ringCollectUI.text = ""))
  });

  let gameSpeed = 300;
  k.loop(1, () => {
    gameSpeed += 50;
  });

  // motobug
  const spawnMotobug = () => {
    const motobug = makeMotobug(k.vec2(1950, 745));
    motobug.onUpdate(() => {
      if(gameSpeed < 3000) {
        motobug.move(-(gameSpeed + 300), 0);
        return;
      }

      motobug.move(-gameSpeed, 0);
    });

    motobug.onExitScreen(() => {
      if(motobug.pos.x < 0) 
        k.destroy(motobug);
    });

    const waitTime = k.rand(0.5, 2.5);
    k.wait(waitTime, spawnMotobug);
  };

  const spawnRing = () => {
    const ring = makeRing(k.vec2(1950, 745));
    ring.onUpdate(() => {
      ring.move(-gameSpeed, 0);
    });

    ring.onExitScreen(() => {
      if(ring.pos.x < 0) 
        k.destroy(ring);
    });

    const waitTime = k.rand(0.5, 3);
    k.wait(waitTime, spawnRing);
  };

  spawnMotobug();
  spawnRing();

  k.add([
    k.rect(1920, 300),
    k.pos(0, 832),
    k.opacity(0),
    k.area(),
    k.body({isStatic: true}), //not affected by gravity
  ]);

  k.onUpdate(() => {
    if(sonic.isGrounded())
      scoreMultiplier = 0;

    if(bgPieces[1].pos.x < 0) {
      bgPieces[0].moveTo(bgPieces[1].pos.x + (bgPieceWidth * 2), 0)
      bgPieces.push(bgPieces.shift());
    }
    
    bgPieces[0].move(-100, 0);
    bgPieces[1].moveTo(bgPieces[0].pos.x + (bgPieceWidth * 2), 0);

    if(platforms[1].pos.x < 0) {
      platforms[0].moveTo(platforms[1].pos.x + platformsWidth * 4, 450)
      platforms.push(platforms.shift());
    }

    platforms[0].move(-gameSpeed, 0);
    platforms[1].moveTo(platforms[0].pos.x + platformsWidth * 4, 450);
  })
}