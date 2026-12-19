import { getPlayerPos, heatmapId, validMatches } from "./api.js";

const canvas = document.querySelector("#mapCanvas");

const width = 600;
const height = 600;

const dpi = window.devicePixelRatio || 1;

canvas.width = width * dpi;
canvas.height = height * dpi;

canvas.style.width = "600px";
canvas.style.height = "600px";

let c = canvas.getContext("2d");

const heatmapKey = heatmapId();

const img = new Image();
img.src = "../Assets/minimap.png";

img.onload = function () {
  c.drawImage(img, 0, 0, width * dpi, height * dpi);
};

const heatmap = h337.create({
  container: document.getElementById("heatmapContainer"),
  radius: 20,
  blur: 0.4,
  minOpacity: 0.1,
  gradient: {
    ".2": "blue",
    ".3": "green",
    ".4": "yellow",
    ".6": "orange",
    ".9": "red",
  },
});

console.log(
  document.getElementById("heatmapContainer").getBoundingClientRect(),
);

const displayPos = async (summonerName, tagLine, summonerRole) => {
  try {
    c.drawImage(img, 0, 0, width * dpi, height * dpi);

    let matchPos = await getPlayerPos(summonerName, tagLine, summonerRole);
    let m = 0.0385;

    let newPosList = [];

    for (let i = 0; i < matchPos.length; i++) {
      let newPos = [];
      for (let p = 0; p < matchPos[i].length; p++) {
        let x = Math.round(matchPos[i][p].x * m);
        let y = Math.round((16000 - matchPos[i][p].y) * m);

        newPosList.push({ x, y, value: 1 });
      }
    }

    console.log(newPosList.slice(0, 5));
    console.log("Max X:", Math.max(...newPosList.map((p) => p.x)));
    console.log("Max Y:", Math.max(...newPosList.map((p) => p.y)));

    const allPos = newPosList.flat();
    heatmap.setData({
      min: 0,
      max: 9,
      data: allPos,
    });
    console.log(document.querySelector("#heatmapContainer canvas"));

    localStorage.setItem(heatmapKey, JSON.stringify(newPosList));
  } catch {
    console.error(error);
  }
};

const form = document.getElementById("player-info");
const loader = document.getElementById("loader");
const playerNameInput = document.getElementById("summonerName");
const playerRoles = document.getElementById("selectRole");

const errorText = document.getElementById("errorMessage");
let valid;

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  valid = false;
  matchesDisplayed.textContent = "";
  try {
    const playerInput = playerNameInput.value.toLowerCase();
    const [summonerName, tagLine] = playerInput.split("#");
    if (!tagLine) {
      errorText.textContent = "Please enter a valid summoner user";
      throw new Error(errorText.textContent);
    }
    const summonerRole = await playerRoles.value;
    loader.textContent = "generating heatmap...";
    await displayPos(summonerName, tagLine, summonerRole);
    valid = true;
  } catch (error) {
    console.error(error);
  } finally {
    loader.textContent = "";
    if (valid) {
      matchesDisplayed.textContent = validMatches + " matches displayed";
    }
  }
});
