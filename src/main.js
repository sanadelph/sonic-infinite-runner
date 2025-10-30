import { k } from "./kaplayContext";
import game from "./scenes/game";
import gameover from "./scenes/gameover";
import mainMenu from "./scenes/mainMenu";
// const kContext = kaplay({
//   width: 1280,
//   height: 720
// });
// kContext.loadBean();
// kContext.setGravity(1800);
// const player = kContext.add([
//   kContext.sprite("bean"),
//   kContext.pos(kContext.center()),
//   kContext.area(),
//   kContext.body(),
//   kContext.offscreen()
// ]);
// player.onKeyPress("space", () => {
//   if(player.isGrounded())
//     player.jump();
// });
// player.onExitScreen(() => {
//   kContext.go("gameover");
// });
// kContext.scene("gameover", () => {
//   kContext.add([
//     kContext.text("Game Over"),
//     kContext.pos(kContext.center())
//   ])
// });
// kContext.add([
//   kContext.rect(kContext.width(), 300),
//   kContext.pos(0, 500),
//   kContext.area(),
//   kContext.outline(3),
//   kContext.body({isStatic: true})
// ]);
// let counter = 0;
// const counterUI = kContext.add([
//   kContext.text("0"),
// ])
// kContext.loop(1, () => {
//   counter++;
//   counterUI.text = counter;
// });
// kContext.loop(1, () => {
//   const speeds = [300, 500, 800];
//   const currentSpeed = speeds[Math.floor(Math.random() * speeds.length)];
//   kContext.add([
//     kContext.rect(50, 50),
//     kContext.pos(800, 500),
//     kContext.area(),
//     kContext.body(),
//     kContext.outline(2),
//     kContext.move(kContext.vec2(-1, 0), currentSpeed)
//   ])
// })

// Loaing sprites

k.loadSprite("chemical-bg", "graphics/chemical-bg.png");
k.loadSprite("platforms", "graphics/platforms.png");
k.loadSprite("sonic", "graphics/sonic.png", {
  sliceX: 8, //how many frames per row
  sliceY: 2, //how many frames per column
  anims: {
    run: {from:0, to:7, loop:true, speed:35},
    jump: {from:8, to:15, loop:true, speed:100},
  }
});

k.loadSprite("ring", "graphics/ring.png", {
  sliceX: 16, //how many frames per row
  sliceY: 1, //how many frames per column
  anims: {
    spin: {from:0, to:15, loop:true, speed:30},
  }
});

k.loadSprite("motobug", "graphics/motobug.png", {
  sliceX: 5, //how many frames per row
  sliceY: 1, //how many frames per column
  anims: {
    run: {from:0, to:4, loop:true, speed:8},
  }
});

// loading font
k.loadFont("mania", "fonts/mania.ttf");

// loading sounds
k.loadSound("destroy", "sounds/Destroy.wav");
k.loadSound("hurt", "sounds/Hurt.wav");
k.loadSound("hyper-ring", "sounds/HyperRing.wav");
k.loadSound("ring", "sounds/Ring.wav");
k.loadSound("jump", "sounds/Jump.wav");
k.loadSound("city", "sounds/city.mp3");

k.scene("main-menu", mainMenu);

k.scene("game", game);

k.scene("gameover", gameover);

k.go("main-menu");
