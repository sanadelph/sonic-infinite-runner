import { k } from "../kaplayContext";
import { addText, craeteBox } from "../utils";

export default function gameover(citySFX) {
  citySFX.paused = true;
  let bestScore  = k.getData("best-score");
  const currentScore = k.getData("current-score");

  const rankGrades = ["F", "E", "D", "C", "B", "A", "S"];
  const rankValues = [50, 80, 100, 200, 300, 400, 500];

  let currentRank = "F";
  let bestRank = "F";

  for(let i = 0; i < rankValues.length; i++) {
    if(rankValues[i] < currentScore) {
      currentRank = rankGrades[i];
    }
    if(rankValues[i] < bestScore) {
      bestRank = rankGrades[i];
    }
  }

  if(bestScore < currentScore) {
    k.setData("best-score", currentScore);
    bestScore = currentScore;
    bestRank = currentRank;
  }

  addText(k.center().x, k.center().y - 300, "GAME OVER", 96);
  addText(k.center().x - 400, k.center().y - 200, `BEST SCORE: ${bestScore}`, 64);
  addText(k.center().x + 400, k.center().y - 200, `CURRENT SCORE: ${currentScore}`, 64);

  craeteBox(k.center().x - 400, k.center().y + 50, bestRank);
  craeteBox(k.center().x + 400, k.center().y + 50, currentRank);

  k.wait(1, () => {
    addText(k.center().x, k.center().y + 350, "Press Space/Click/Touch to play again!", 64);
    k.onButtonPress("jump", () => k.go("game"));
  })
}