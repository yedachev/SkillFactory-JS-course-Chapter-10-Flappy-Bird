(function () {
  const canvas = document.getElementById('gameCanvas');
  const currentScoreEl = document.getElementById('currentScore');
  const bestScoreEl = document.getElementById('bestScore');
  const restartButton = document.getElementById('restartButton');

  const sprite = new Image();
  sprite.src = 'img/sprite.png';

  sprite.onload = function () {
    const game = new Game(canvas, sprite, currentScoreEl, bestScoreEl, restartButton);
    game.init();
  };
})();
