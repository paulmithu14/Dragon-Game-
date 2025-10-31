let score = 0;
let cross = true;

document.onkeydown = function (e) {
  const dino = document.querySelector('.dino');

  if (e.keyCode == 38) {
    if (!dino.classList.contains('animateDino')) {
      dino.classList.add('animateDino');
      setTimeout(() => {
        dino.classList.remove('animateDino');
      }, 1200); 
    }
  }

  if (e.keyCode == 39) {
    let dinoX = parseInt(window.getComputedStyle(dino).getPropertyValue('left'));
    dino.style.left = (dinoX + 112) + "px";
  }

  if (e.keyCode == 37) {
    let dinoX = parseInt(window.getComputedStyle(dino).getPropertyValue('left'));
    dino.style.left = (dinoX - 112) + "px";
  }
};

setInterval(() => {
  const dino = document.querySelector('.dino');
  const obstacle = document.querySelector('.obstacle');
  const gameOver = document.querySelector('.GAMEOVER');

  let dx = parseInt(window.getComputedStyle(dino).getPropertyValue('left'));
  let dy = parseInt(window.getComputedStyle(dino).getPropertyValue('bottom'));

  let ox = parseInt(window.getComputedStyle(obstacle).getPropertyValue('left'));
  let oy = parseInt(window.getComputedStyle(obstacle).getPropertyValue('bottom'));

  let offsetX = Math.abs(dx - ox);
  let offsetY = Math.abs(dy - oy);


  if (offsetX < 80 && offsetY < 40) {
    gameOver.style.visibility = 'visible';
    obstacle.classList.remove('obsani');
  } 

  else if (offsetX < 100 && cross) {
    score += 1;
    updateScore(score);
    cross = false;
    setTimeout(() => (cross = true), 1000);

    setTimeout(() => {
      let aniDur = parseFloat(
        window.getComputedStyle(obstacle).getPropertyValue('animation-duration')
      );
      let newDur = aniDur > 3 ? aniDur - 0.1 : aniDur;
      obstacle.style.animationDuration = newDur + 's';
    }, 500);
  }
}, 150);

function updateScore(score) {
  document.getElementById('scorecont').innerHTML = "Your Score: " + score;
}


