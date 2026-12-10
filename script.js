const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');
const projectList = document.querySelector('#project-list');
const categoryTitle = document.querySelector('#category-title');
const player = document.querySelector('#player');
const video = player.querySelector('video');
const closePlayer = player.querySelector('.close-player');

function selectFormat(format) {
  if (player.open) player.close();

  filters.forEach(button => {
    const active = button.dataset.filter === format;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
  });

  projects.forEach(project => {
    project.hidden = project.dataset.format !== format;
  });

  projectList.dataset.view = format;
  projectList.setAttribute('aria-labelledby', 'tab-' + format);
  categoryTitle.textContent = format === 'vertical'
    ? 'Вертикальные · 9:16'
    : 'Горизонтальные · 16:9';
}

filters.forEach(button => {
  button.addEventListener('click', () => selectFormat(button.dataset.filter));
  button.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const next = button.dataset.filter === 'vertical' ? 'horizontal' : 'vertical';
    selectFormat(next);
    document.querySelector('#tab-' + next).focus();
  });
});

selectFormat('vertical');
document.querySelectorAll('.project-media').forEach(button => {
  button.addEventListener('click', () => {
    video.src = button.dataset.video;
    video.setAttribute('aria-label', button.dataset.title);
    player.showModal();
    video.play().catch(() => {});
  });
});

function stopVideo() {
  video.pause();
  video.removeAttribute('src');
  video.load();
}

closePlayer.addEventListener('click', () => player.close());
player.addEventListener('close', stopVideo);
player.addEventListener('click', event => {
  if (event.target === player) player.close();
});

document.querySelector('#year').textContent = new Date().getFullYear();
