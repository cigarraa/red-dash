const player = document.getElementById('player');
const gameArea = document.getElementById('gameArea');
const vidaBar = document.getElementById('vida');
const energiaDiv = document.getElementById('energia');
const pontuacaoDiv = document.getElementById('pontuacao');

let vida = 100, energia = 3, pontuacao = 0, gameOver = false;

// posição inicial player
let playerPos = {x: 0, y: 0};
function initPlayer(){
  playerPos.x = (gameArea.clientWidth - player.offsetWidth)/2;
  playerPos.y = gameArea.clientHeight - player.offsetHeight - 10;
  player.style.left = playerPos.x + 'px';
  player.style.top = playerPos.y + 'px';
}
initPlayer();

// ====== ITENS ======
function criarItem() {
  const item = document.createElement('div');
  item.classList.add('item');
  item.style.left = Math.random() * (gameArea.clientWidth - 30) + 'px';
  item.style.top = Math.random() * (gameArea.clientHeight - 30) + 'px';
  gameArea.appendChild(item);
}
for(let i=0;i<5;i++) criarItem();

function atualizarHUD(){
  pontuacaoDiv.textContent = 'Score: ' + pontuacao;
  energiaDiv.textContent = '⚡'.repeat(energia);
  vidaBar.style.width = vida + '%';
  vidaBar.style.background = vida>60?'green':vida>30?'yellow':'red';
}

// ====== INIMIGOS ======
function criarInimigo() {
  const enemy = document.createElement('div');
  enemy.classList.add('enemy');
  enemy.style.left = Math.random()*(gameArea.clientWidth-50)+'px';
  enemy.style.top = Math.random()*(gameArea.clientHeight-50)+'px';
  enemy.dataset.dx = (Math.random()>0.5?1:-1)*2;
  enemy.dataset.dy = (Math.random()>0.5?1:-1)*2;
  gameArea.appendChild(enemy);
}
for(let i=0;i<3;i++) criarInimigo();

function moverInimigos() {
  if(gameOver) return;
  document.querySelectorAll('.enemy').forEach(enemy=>{
    let x = parseFloat(enemy.style.left);
    let y = parseFloat(enemy.style.top);
    let dx = parseFloat(enemy.dataset.dx);
    let dy = parseFloat(enemy.dataset.dy);

    x += dx; y += dy;

    if(x<0 || x>gameArea.clientWidth - enemy.offsetWidth) enemy.dataset.dx=-dx;
    if(y<0 || y>gameArea.clientHeight - enemy.offsetHeight) enemy.dataset.dy=-dy;

    enemy.style.left = x + 'px';
    enemy.style.top = y + 'px';
  });
  requestAnimationFrame(moverInimigos);
}
moverInimigos();

// ====== COLISÕES ======
function checarColisaoItens(){
  if(gameOver) return;
  document.querySelectorAll('.item').forEach(item=>{
    const pR = player.getBoundingClientRect();
    const iR = item.getBoundingClientRect();
    if(!(pR.right<iR.left || pR.left>iR.right || pR.bottom<iR.top || pR.top>iR.bottom)){
      pontuacao += 100;
      energia = Math.min(energia+1,5);
      vida = Math.min(vida+5,100);
      atualizarHUD();
      item.remove();
      criarItem();
    }
  });
  checarVitoriaDerrota();
}

function checarColisaoInimigos(){
  if(gameOver) return;
  document.querySelectorAll('.enemy').forEach(enemy=>{
    const pR = player.getBoundingClientRect();
    const eR = enemy.getBoundingClientRect();
    if(!(pR.right<eR.left || pR.left>eR.right || pR.bottom<eR.top || pR.top>eR.bottom)){
      vida -= 20;
      energia = Math.max(energia-1,0);
      atualizarHUD();
    }
  });
  checarVitoriaDerrota();
}

// ====== MOVIMENTO PLAYER ======
document.addEventListener('keydown', e=>{
  if(gameOver) return;
  const step = 10;
  if(e.key==='ArrowLeft') playerPos.x-=step;
  if(e.key==='ArrowRight') playerPos.x+=step;
  if(e.key==='ArrowUp') playerPos.y-=step;
  if(e.key==='ArrowDown') playerPos.y+=step;

  playerPos.x = Math.max(0, Math.min(playerPos.x, gameArea.clientWidth - player.offsetWidth));
  playerPos.y = Math.max(0, Math.min(playerPos.y, gameArea.clientHeight - player.offsetHeight));

  player.style.left = playerPos.x + 'px';
  player.style.top = playerPos.y + 'px';

  checarColisaoItens();
  checarColisaoInimigos();
});

// ====== VITÓRIA / DERROTA ======
function checarVitoriaDerrota(){
  if(pontuacao>=500){ gameOver=true; setTimeout(()=>alert("🎉 Parabéns! Você venceu!"),100);}
  if(vida<=0){ gameOver=true; setTimeout(()=>alert("💀 Você perdeu! A vida acabou!"),100);}
}

// ====== REDIMENSIONAMENTO ======
window.addEventListener('resize', ()=>{
  playerPos.x = Math.min(playerPos.x, gameArea.clientWidth - player.offsetWidth);
  playerPos.y = Math.min(playerPos.y, gameArea.clientHeight - player.offsetHeight);
  player.style.left = playerPos.x + 'px';
  player.style.top = playerPos.y + 'px';

  document.querySelectorAll('.enemy').forEach(enemy=>{
    let x = parseFloat(enemy.style.left);
    let y = parseFloat(enemy.style.top);
    x = Math.min(x, gameArea.clientWidth - enemy.offsetWidth);
    y = Math.min(y, gameArea.clientHeight - enemy.offsetHeight);
    enemy.style.left = x+'px';
    enemy.style.top = y+'px';
  });
});