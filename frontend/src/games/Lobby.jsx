import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Snake from './Snake.jsx';
import arrBack from '../assets/img/arr-back.png';

export default function Lobby() {
  const navigate = useNavigate();
  const [activeGame, setActiveGame] = useState(null);

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between h-screen overflow-hidden bg-[radial-gradient(ellipse_at_bottom,#1b2735_0%,#090a0f_100%)] text-white select-none">
      {/* Слой мелких звёзд */}
      <div
        className="pointer-events-none absolute inset-0 animate-pulse opacity-75"
        style={{
          backgroundImage: `
            radial-gradient(1px 1px at 20px 30px, #fff, transparent),
            radial-gradient(1px 1px at 90px 140px, rgba(255,255,255,0.8), transparent),
            radial-gradient(1px 1px at 160px 80px, #fff, transparent),
            radial-gradient(1px 1px at 230px 190px, rgba(255,255,255,0.6), transparent)
          `,
          backgroundSize: '250px 250px',
        }}
      />

      {/* Слой крупных цветных звёзд */}
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          backgroundImage: `
            radial-gradient(2px 2px at 50px 100px, #93c5fd, transparent),
            radial-gradient(2px 2px at 180px 40px, #fef08a, transparent),
            radial-gradient(1.5px 1.5px at 300px 220px, #fff, transparent)
          `,
          backgroundSize: '350px 350px',
        }}
      />

      {/* Нижняя ретро-сетка с 3D-перспективой */}
      <div
        className="pointer-events-none absolute inset-x-0 -bottom-8 h-56 overflow-hidden"
        style={{ perspective: '280px' }}
      >
        <div
          className="absolute inset-x-[-50%] bottom-[-20%] h-[200%] opacity-45"
          style={{
            transform: 'rotateX(68deg)',
            backgroundImage: `
              repeating-linear-gradient(
                to right,
                rgba(56, 189, 248, 0.45) 0px,
                rgba(56, 189, 248, 0.45) 1px,
                transparent 1px,
                transparent 64px
              ),
              repeating-linear-gradient(
                to bottom,
                rgba(56, 189, 248, 0.35) 0px,
                rgba(56, 189, 248, 0.35) 1px,
                transparent 1px,
                transparent 48px
              )
            `,
            // Плавное растворение сетки к горизонту (верхнему краю)
            maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 85%)',
            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 85%)',
          }}
        />
      </div>

      {/* Верхняя панель навигации */}
      <header className="z-10 flex items-center justify-between px-4 py-3.5 sm:px-8 sm:py-5">
        <button
          onClick={() => navigate("/home")}
          className="group flex cursor-pointer items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-slate-200 backdrop-blur-md transition hover:border-sky-400 hover:bg-white/20 hover:text-white sm:gap-3.5 sm:px-4 sm:py-2.5 sm:text-sm"
        >
          {/* Пиксельная стрелка из 5 квадратов */}
          <svg
            width="10"
            height="16"
            viewBox="0 0 3 5"
            className="shrink-0 fill-sky-400 drop-shadow-[0_0_4px_rgba(56,189,248,0.8)] transition-transform group-hover:-translate-x-0.5 sm:h-5 sm:w-3"
          >
            <rect x="2" y="0" width="0.85" height="0.85" />
            <rect x="1" y="1" width="0.85" height="0.85" />
            <rect x="0" y="2" width="0.85" height="0.85" />
            <rect x="1" y="3" width="0.85" height="0.85" />
            <rect x="2" y="4" width="0.85" height="0.85" />
          </svg>

          <span>MedConnect</span>
        </button>

        <span className="rounded-full border border-sky-400/40 bg-sky-400/15 px-3 py-1 text-xs font-bold tracking-widest text-sky-300 sm:px-3.5 sm:py-1.5 sm:text-base">
          MedArcade
        </span>

        {/* Распорка для идеальной центровки на ПК, скрытая на телефонах */}
        <div className="hidden sm:block sm:w-[140px]" />
      </header>

      {/* Основной контент */}
      <main className="flex w-full h-full justify-center items-center">
        <Snake />
      </main>
    </div>
  )
}
