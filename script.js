function makeGrid(size) {
  const container = document.getElementById('container');
  container.innerHTML = '';
  const squareSize = 960 / size;
  for (let i = 0; i < size * size; i++) {
    const div = document.createElement('div');
    div.classList.add('square');
    div.style.width = `${squareSize}px`;
    div.style.height = `${squareSize}px`;
    container.appendChild(div);
  }
  document.querySelectorAll('.square').forEach((square) =>
    square.addEventListener('mouseenter', () => {
      square.style.background = 'black';
    })
  );
}

makeGrid(16);

document.getElementById('reset').onclick = function () {
  let size = parseInt(prompt('Grid size (max 100)?', '16'));
  size = Math.min(Math.max(size, 1), 100) || 16;
  makeGrid(size);
};
