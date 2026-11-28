 /* GOMOKU (Five in a Row) - local two-player game.
    Placed on window.Gomoku. Two human players alternate; on touch
    devices a simple AI option is not required, but we expose start(). */
 (function () {
   var N = 15;
   var board;       // 2D array: 0 empty, 1 black, 2 white
   var current;     // 1 or 2
   var moveCount;
   var over;
   var grid;
   var status;
   var cells;      // 2D of DOM cells

   function el() {
     grid = grid || document.getElementById('gomokuBoard');
     status = status || document.getElementById('gomokuStatus');
   }

   function start() {
     el();
     board = [];
     for (var r = 0; r < N; r++) {
       board.push(new Array(N).fill(0));
     }
     current = 1;
     moveCount = 0;
     over = false;

     // Build cells once.
     grid.innerHTML = '';
     cells = [];
     for (var r = 0; r < N; r++) {
       var row = [];
       for (var c = 0; c < N; c++) {
         var cell = document.createElement('div');
         cell.className = 'cell';
         cell.dataset.r = r;
         cell.dataset.c = c;
         cell.setAttribute('role', 'button');
         cell.setAttribute('aria-label', '行' + (r + 1) + ' 列' + (c + 1));
         (function (r, c) {
           cell.addEventListener('click', function () { place(r, c); });
         })(r, c);
         grid.appendChild(cell);
         row.push(cell);
       }
       cells.push(row);
     }

     // Mark the center star points subtly.
     var stars = [[3,3],[3,11],[11,3],[11,11],[7,7],[3,7],[7,3],[7,11],[11,7]];
     stars.forEach(function (p) {
       var dot = document.createElement('span');
       dot.className = 'cursor';
       cells[p[0]][p[1]].appendChild(dot);
     });

     updateStatus();

     var restart = document.getElementById('gomokuRestart');
     var close = document.getElementById('gomokuClose');
     if (restart) restart.onclick = function () { start(); };
     if (close) close.onclick = function () {
       var panel = document.getElementById('gomokuPanel');
       panel.classList.remove('open');
     };
   }

   function place(r, c) {
     if (over || board[r][c] !== 0) return;
     board[r][c] = current;
     moveCount++;
     var cell = cells[r][c];
     var stone = document.createElement('span');
     stone.className = 'stone';
     stone.style.background = current === 1
       ? 'radial-gradient(circle at 35% 30%, #4b5563, #0f172a 70%)'
       : 'radial-gradient(circle at 35% 30%, #ffffff, #cbd5e1 70%)';
     cell.appendChild(stone);

     var winLine = checkWin(r, c, current);
     if (winLine) {
       over = true;
       winLine.forEach(function (p) { cells[p[0]][p[1]].classList.add('win'); });
       status.innerHTML = '🏆 ' +
         (current === 1 ? '<span class="p1">黑棋</span>' : '<span class="p2">白棋</span>') +
         ' 五连获胜！';
       return;
     }
     if (moveCount === N * N) {
       over = true;
       status.textContent = '平局 · 棋盘已满';
       return;
     }
     current = current === 1 ? 2 : 1;
     updateStatus();
   }

   function updateStatus() {
     status.innerHTML = '轮到 ' +
       (current === 1 ? '<span class="p1">黑棋</span>' : '<span class="p2">白棋</span>') +
       ' 落子';
   }

   function checkWin(r, c, p) {
     var dirs = [[0,1],[1,0],[1,1],[1,-1]];
     for (var d = 0; d < dirs.length; d++) {
       var dr = dirs[d][0], dc = dirs[d][1];
       var line = [[r, c]];
       // forward
       var rr = r + dr, cc = c + dc;
       while (inb(rr, cc) && board[rr][cc] === p) { line.push([rr, cc]); rr += dr; cc += dc; }
       // backward
       rr = r - dr; cc = c - dc;
       while (inb(rr, cc) && board[rr][cc] === p) { line.unshift([rr, cc]); rr -= dr; cc -= dc; }
       if (line.length >= 5) return line;
     }
     return null;
   }

   function inb(r, c) { return r >= 0 && r < N && c >= 0 && c < N; }

   window.Gomoku = { start: start };

   // Initialize when the panel is first opened (cheap, idempotent).
   if (document.readyState === 'loading') {
     document.addEventListener('DOMContentLoaded', start);
   } else {
     start();
   }
 })();
