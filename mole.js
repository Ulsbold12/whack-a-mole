let currMoleTile;
let currPlantTile;
let score = 0;
let gameOver = false;

window.onload = function () {
  setGame();
};

function setGame() {
  for (let i = 0; i < 6; i++) {
    let tile = document.createElement("div");
    tile.id = i.toString();
    tile.addEventListener("click", selectTile);
    document.getElementById("board").appendChild(tile);
  }

  setInterval(setMole, 2000);
  setInterval(setPlant, 2000);
}

// ❌ Алдаа: return num.toString гэж бичсэн → ✅ зөв нь return num.toString();
function getRandomTile() {
  let num = Math.floor(Math.random() * 6);
  return num.toString();
}

function setMole() {
  if (gameOver) {
    return; // ❌ retutn → ✅ return
  }
  if (currMoleTile) {
    currMoleTile.innerHTML = "";
  }
  let mole = document.createElement("img");
  mole.src = "./monty.png";

  let num = getRandomTile();

  // Мол ба ургамал давхцахгүй байлгах
  if (currPlantTile && currPlantTile.id == num) {
    return;
  }

  currMoleTile = document.getElementById(num);
  currMoleTile.appendChild(mole);
}

function setPlant() {
  if (gameOver) {
    return;
  }
  if (currPlantTile) {
    currPlantTile.innerHTML = "";
  }
  let plant = document.createElement("img");
  plant.src = "./plant.png";

  let num = getRandomTile();

  if (currMoleTile && currMoleTile.id == num) {
    return;
  }

  currPlantTile = document.getElementById(num);
  currPlantTile.appendChild(plant);
}

function selectTile() {
  if (gameOver) {
    return;
  }
  if (this == currMoleTile) {
    score += 10;
    document.getElementById("score").innerText = score.toString();
  } else if (this == currPlantTile) {
    document.getElementById("score").innerText =
      "GAME OVER: " + score.toString();
    gameOver = true;
  }
}
