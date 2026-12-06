import React, { useState, useEffect, useRef } from 'react';

const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

const GRID_SIZE_x = isMobile ? 18 : 40;
const GRID_SIZE_y = isMobile ? 17 : 20;
const cellSize = isMobile
  ? Math.floor((window.innerWidth * 0.92) / GRID_SIZE_x)
  : 20;

const INITIAL_SNAKE = [{ x: Math.floor(GRID_SIZE_x / 2), y: Math.floor(GRID_SIZE_y / 2) }];
const INITIAL_DIR = { x: 1, y: 0 };

export default function Snake() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 15, y: 10 });
  const [gameOver, setGameOver] = useState(false);

  const [bestScore, setBestScore] = useState(() => {
    const saved = localStorage.getItem('medarcade_snake_best');
    return saved ? Number(saved) : 0;
  });

  const currentScore = snake.length - 1;
  useEffect(() => {
    if (currentScore > bestScore) {
      setBestScore(currentScore);
      localStorage.setItem('medarcade_snake_best', String(currentScore));
  }
}, [currentScore, bestScore]);

  const nextDir = useRef(INITIAL_DIR);
  const lastMovedDir = useRef(INITIAL_DIR);

  const changeDirection = (newDir) => {

    const current = lastMovedDir.current;
    if (current.x + newDir.x === 0 && current.y + newDir.y === 0) return;
    nextDir.current = newDir;
  };

  // 1. Слушаем нажатия клавиш
  useEffect(() => {
    const handleKeyDown = (e) => {
      const current = lastMovedDir.current;

      switch (e.code) {
        case 'ArrowUp':
        case 'KeyW':
          changeDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 'KeyS':
          changeDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'KeyA':
          changeDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'KeyD':
          changeDirection({ x: 1, y: 0 });
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // 2. Главный игровой цикл
  useEffect(() => {
    if (gameOver) return;

    const moveSnake = setInterval(() => {
      setSnake((prevSnake) => {
        const dir = nextDir.current;
        lastMovedDir.current = dir;

        const head = prevSnake[0];
        const newHead = { x: head.x + dir.x, y: head.y + dir.y };
        const isEating = newHead.x === food.x && newHead.y === food.y;

        // Проверка стен и врезания в себя
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE_x ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE_y ||
          prevSnake.some(seg => seg.x === newHead.x && seg.y === newHead.y)
        ) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Проверка еды
        if (isEating) {
          setFood({
            x: Math.floor(Math.random() * GRID_SIZE_x),
            y: Math.floor(Math.random() * GRID_SIZE_y),
          });
        } else {
          newSnake.pop(); // Убираем кончик хвоста, если не поели
        }

        return newSnake;
      });
    }, 150); // Скорость: 1 шаг в 150 мс

    return () => clearInterval(moveSnake);
  }, [food, gameOver]);

  const resetGame = () => {
    // 1. Возвращаем змейку в центр и задаём начальное направление вправо
    setSnake(INITIAL_SNAKE);
    nextDir.current = INITIAL_DIR;
    setGameOver(false);

    // 2. Генерируем новую еду в свободной клетке (не на змейке)
    let newFood;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE_x),
        y: Math.floor(Math.random() * GRID_SIZE_y),
      };
    } while (
      INITIAL_SNAKE.some((seg) => seg.x === newFood.x && seg.y === newFood.y)
    );

    setFood(newFood);
  };

  // 3. Отрисовка сетки
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex justify-between items-center w-[80%]">
        {/* Плашка со счётом (и рекордом) */}
          <div className="flex flex-col md:flex-row items-center gap-2">

            <div className="flex gap-2 items-center">
              {/* Светящийся индикатор в стиле еды */}
              <span className="h-2.5 w-2.5 rounded-full bg-pink-500 shadow-[0_0_8px_#ec4899]" />
              <span className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                Счёт
              </span>
              <span className="font-mono text-lg font-black text-cyan-300 drop-shadow-[0_0_8px_rgba(103,232,249,0.5)]">
                {String(currentScore).padStart(2, '0')}
              </span>
            </div>

            <div className="mx-4 w-4 h-[1px] md:h-4 md:w-[1px] bg-sky-500/20" />

            <div className="flex gap-2 items-center">
              <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                Рекорд
              </span>
              <span className="font-mono text-sm font-bold text-emerald-400">
                {String(bestScore).padStart(2, '0')}
              </span>
            </div>
          </div>

        <button
          type="button"
          onClick={resetGame}
          className="group flex cursor-pointer items-center gap-2 rounded-xl border border-sky-400/30 bg-slate-950/60 px-4 py-2.5 text-xs font-bold tracking-wider text-sky-300 uppercase backdrop-blur-sm shadow-[0_0_20px_rgba(14,165,233,0.1)] transition-all hover:border-cyan-300 hover:bg-sky-500/15 hover:text-white active:scale-95"
          title="Начать заново"
        >
          <svg
            className="h-4 w-4 text-cyan-400 transition-transform duration-300 group-hover:-rotate-180"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          <span>Заново</span>
        </button>
      </div>
      <div
        className="grid overflow-hidden rounded-2xl border border-cyan-500/70 bg-slate-950/60 shadow-[0_0_30px_rgba(14,165,233,0.3)] backdrop-blur-sm"
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE_x}, ${cellSize}px)`,
        }}
      >
        {Array.from({ length: GRID_SIZE_x * GRID_SIZE_y }).map((_, i) => {
          const x = i % GRID_SIZE_x;
          const y = Math.floor(i / GRID_SIZE_x);

          const isHead = snake[0].x === x && snake[0].y === y;
          const isSnake = snake.some(seg => seg.x === x && seg.y === y);
          const isFood = food.x === x && food.y === y;

          const dir = lastMovedDir.current;
          let eyeLayout = 'flex-col justify-between items-end py-1 pr-0.5'; // вправо (по умолчанию)
          if (dir.x === -1) eyeLayout = 'flex-col justify-between items-start py-1 pl-0.5'; // влево
          if (dir.y === -1) eyeLayout = 'flex-row justify-between items-start px-1 pt-0.5'; // вверх
          if (dir.y === 1) eyeLayout = 'flex-row justify-between items-end px-1 pb-0.5'; // вниз


          return (
            <div
              key={i}
              style={{ width: cellSize, height: cellSize }}
              className={`relative ${
                isHead
                  ? `flex scale-95 rounded-[6px] bg-cyan-300 shadow-[0_0_10px_#67e8f9] ${eyeLayout}`
                  : isSnake
                    ? 'rounded-[5px] bg-[#34d399] shadow-[0_0_8px_rgba(52,211,153,0.6)] scale-90'
                    : isFood
                      ? 'rounded-full border border-pink-300 bg-pink-500 shadow-[0_0_12px_#ec4899,0_0_20px_rgba(236,72,153,0.6)] scale-90'
                      : 'border border-cyan-500/[0.07] bg-transparent'
              }`}
            >
              {isHead && (
                <>
                  <span className="h-1 w-1 rounded-full bg-slate-950" />
                  <span className="h-1 w-1 rounded-full bg-slate-950" />
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Крестовина D-Pad только для мобильных экранов */}
      <div className="mt-4 grid h-36 w-36 grid-cols-3 grid-rows-3 gap-1.5 md:hidden">
        <div />
        <button
          type="button"
          onPointerDown={() => changeDirection({ x: 0, y: -1 })}
          className="flex cursor-pointer items-center justify-center rounded-t-xl border border-sky-400/40 bg-slate-900/80 text-sky-300 shadow-[0_0_12px_rgba(56,189,248,0.15)] transition active:scale-95 active:border-sky-300 active:bg-sky-400/30 touch-none select-none"
        >
          ▲
        </button>
        <div />

        <button
          type="button"
          onPointerDown={() => changeDirection({ x: -1, y: 0 })}
          className="flex cursor-pointer items-center justify-center rounded-l-xl border border-sky-400/40 bg-slate-900/80 text-sky-300 shadow-[0_0_12px_rgba(56,189,248,0.15)] transition active:scale-95 active:border-sky-300 active:bg-sky-400/30 touch-none select-none"
        >
          ◀
        </button>

        <div className="flex items-center justify-center rounded-md border border-sky-500/20 bg-slate-900/90">
          <div className="h-3.5 w-3.5 rounded-full border border-sky-400/30 bg-sky-950/50" />
        </div>

        <button
          type="button"
          onPointerDown={() => changeDirection({ x: 1, y: 0 })}
          className="flex cursor-pointer items-center justify-center rounded-r-xl border border-sky-400/40 bg-slate-900/80 text-sky-300 shadow-[0_0_12px_rgba(56,189,248,0.15)] transition active:scale-95 active:border-sky-300 active:bg-sky-400/30 touch-none select-none"
        >
          ▶
        </button>

        <div />
        <button
          type="button"
          onPointerDown={() => changeDirection({ x: 0, y: 1 })}
          className="flex cursor-pointer items-center justify-center rounded-b-xl border border-sky-400/40 bg-slate-900/80 text-sky-300 shadow-[0_0_12px_rgba(56,189,248,0.15)] transition active:scale-95 active:border-sky-300 active:bg-sky-400/30 touch-none select-none"
        >
          ▼
        </button>
        <div />
      </div>
    </div>
  );
}
