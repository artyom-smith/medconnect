import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer.jsx';
import arrBack from '../assets/img/arr-back.png';
import mailLogo from '../assets/img/contacts/email-logo.png';
import maxLogo from '../assets/img/contacts/max-logo.png';


export default function About() {
  const navigate = useNavigate();

  return (
    <>
      <header className="pb-[10px]">
        <h1 className="px-[25px] pt-[30px] font-montserrat font-black text-3xl">
          MedConnect
        </h1>
        <div className="flex items-center gap-2 px-[25px] ">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-[15px] h-[15px]"
          >
            <img
              src={arrBack}
              alt="Arrow back"
            />
          </button>
          <h2 className="font-jakarta font-bold text-[#0D4764]">
            О приложении
          </h2>
        </div>
      </header>

      <main className="self-center flex flex-col gap-4 md:grid md:grid-cols-2 px-[20px] md:px-[40px] pt-4 max-w-4xl mb-6 overflow-auto">
        <section className="p-4 rounded-[15px] bg-[#E2F3FD] flex flex-col gap-3">
          <h2 className="font-roboto font-black text-base text-[#284759]">
            Давайте развивать проект вместе!
          </h2>
          <p className="font-roboto text-xs leading-relaxed text-[#6B7F88]">
            Нашли неточность в тестах или алгоритмах ухода? Есть идеи, как сделать интерфейс удобнее? Поделитесь впечатлениями — это займет пару минут и поможет сделать MedConnect лучше.
          </p>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSfMV4U2t7CGIaolBZZheXHpjQX7merqHRPLcQDkZM6HjyADRw/viewform?usp=publish-editor"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 rounded-[12px] bg-[#2998D6] text-center font-roboto font-bold text-sm text-white shadow-md shadow-[#2998D6]/30 transition-all duration-300 hover:-translate-y-1 active:translate-y-0"
          >
            Заполнить форму обратной связи
          </a>
        </section>

        <section className="p-4 rounded-[15px] bg-[#E2F3FD] flex flex-col gap-3">
          <h3 className="font-roboto font-black text-sm text-[#284759]">
            Связь с разработчиками
          </h3>
          <p className="font-roboto text-xs leading-relaxed text-[#6B7F88]">
            Вы можете напрямую написать создателям портала <strong className="text-[#284759]">MedConnect</strong> и задать свои вопросы.
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href="https://max.ru/u/f9LHodD0cOLaf7CYo2Mqz5Bxm4tMpIxB19OE7MSzQ63rbbngfZ7t8Tzbw8k"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col justify-center items-center gap-1 py-[5px] px-2 rounded-[12px] bg-white border border-[#BFE3F9] shadow-sm transition-all duration-300 hover:-translate-y-1 active:translate-y-0"
            >
              <img
                src={maxLogo}
                alt="Max"
                className="w-[35px] h-[35px] object-contain"
              />
              <span className="text-center font-roboto font-bold text-[10px] text-[#0D4764]">
                Написать в MAX
              </span>
            </a>
            <a
              href="mailto:zhigalovapoly@gmail.com?subject=MedConnect+app+question"
              className="flex flex-col justify-center items-center gap-1 py-[5px] px-2 rounded-[12px] bg-white border border-[#BFE3F9] shadow-sm transition-all duration-300 hover:-translate-y-1 active:translate-y-0"
            >
              <img
                src={mailLogo}
                alt="E-mail"
                className="w-[35px] h-[35px] object-contain"
              />
              <span className="text-center font-roboto font-bold text-[10px] text-[#0D4764]">
                Написать на почту
              </span>
            </a>
          </div>
        </section>

        <section className="p-4 rounded-[15px] bg-[#E2F3FD] flex flex-col gap-2 text-xs font-roboto">
          <div className="flex justify-between items-center border-b border-[#CBE6F8] pb-2">
            <span className="font-bold text-[#284759]">Версия приложения</span>
            <span className="px-2 py-0.5 rounded-full bg-white font-bold text-[#2998D6]">v1.0 Release</span>
          </div>
          <div className="flex justify-between items-center pt-1">
            <span className="text-[#6B7F88]">Дизайн</span>
            <span className="font-bold text-[#284759]">Полина Жигалова</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[#6B7F88]">Разработка</span>
            <span className="font-bold text-[#284759]">Артём Кузнецов</span>
          </div>
          <p className="text-[11px] text-[#6B7F88] pt-2 border-t border-[#CBE6F8]">
            © 2026 MedConnect. Все права защищены.
          </p>
        </section>

        <section className="p-3.5 rounded-[15px] bg-[#F4F8FB] border border-[#E2F3FD] font-roboto text-[11px] leading-snug text-[#6B7F88]">
          <strong className="text-[#284759]">Образовательный характер:</strong> Материалы платформы предназначены исключительно для обучения и самоконтроля. Информация не является медицинской рекомендацией и не заменяет консультацию специалиста.
        </section>
      </main>

      <Footer />
    </>
  );
}