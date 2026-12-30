import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer.jsx';
import arrBack from '../assets/img/arr-back-white.png';
import arrFrwrd from '../assets/img/arr-back.png';
import photo from '../assets/img/photo.png';
import pensil from '../assets/img/pensil.png';



export default function Profile() {
  const navigate = useNavigate();

  return (
    <>
      <header className="relative rounded-[32px_32px_0_0] bg-mainbg">
        <h1 className="px-[25px] pt-[30px] font-montserrat font-black text-3xl text-white">
          MedConnect
        </h1>
        <div className="flex items-center gap-2 px-[25px]">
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
          <h2 className="font-jakarta font-bold text-white">
            Личный кабинет
          </h2>
        </div>

        <p className="w-[70%] pt-[18px] md:pt-[10px] px-[25px] pb-[20px] font-roboto font-bold text-xl md:text-[19px] text-white">
          Иван Иванович Гордиенко
        </p>

        <div className="absolute right-3 md:right-[15%] top-[90%] md:top-[65%] -translate-y-[50%] flex justify-center items-center w-[40%] md:w-36 h-auto aspect-square rounded-full bg-mainbg shadow-[0_12px_24px_rgba(15,23,42,0.35),inset_0_2px_4px_rgba(255,255,255,0.4)] font-roboto font-black text-5xl text-white">
          ИИ
        </div>
      </header>

      <main className="self-center flex flex-col md:flex-row md:flex-wrap md:gap-2 md:justify-between md:items-center md:w-[95%] pt-[15px] px-[20px] mb-10 overflow-auto">
        <button className="flex flex-col justify-center items-center w-[45%] py-[5px] px-[10px] rounded-[20px] bg-[#E2F3FD] font-roboto font-bold text-xs text-[#0D4764]">
          <img
            src={photo}
            alt="Photo"
            className="w-[35px] h-[35px]"
          />
          Выбрать фото
        </button>

        <div className="md:basis-full" />

        <section className="flex flex-col gap-2 w-full md:w-[48%] pt-[20px] pb-[15px] md:py-[5px]">
          <div className="flex gap-2">
            <p className="py-[5px] w-[80%] md:w-full bg-[#E2F3FD] rounded-[15px] text-center font-roboto font-bold text-sm text-[#6B7F88]">
              сложный_майл@post.ru
            </p>
            <button>
              <img
                src={pensil}
                alt="Pensil"
                className="w-[20px] h-[20px]"
              />
            </button>
          </div>

          <div className="flex gap-2">
            <p className="py-[5px] w-[80%] md:w-full bg-[#E2F3FD] rounded-[15px] text-center font-roboto font-bold text-sm text-[#6B7F88]">
              сложный пароль
            </p>
            <button>
              <img
                src={pensil}
                alt="Pensil"
                className="w-[20px] h-[20px]"
              />
            </button>
          </div>
        </section>

        <button
          type="button"
          onClick={() => navigate("/stats")}
          className="flex justify-end items-center py-[7px] px-[10px] md:px-[25px] mb-[10px] w-[100%] md:w-[45%] rounded-[15px] bg-[#E2F3FD]"
        >
          <div className="flex items-center gap-4 md:gap-6">
            <div className="flex flex-col items-start gap-1">
              <p className="font-roboto font-black text-base md:text-lg leading-none md:leading-none text-[#284759]">
                Мой прогресс
              </p>
              <p className="font-roboto font-bold text-xs md:text-sm leading-tight md:leading-none text-[#6B7F88]">
                Продолжай развиваться!
              </p>
            </div>

            <div className="relative flex justify-center items-center w-[25%] md:w-[15%]">
              <svg className="w-full -rotate-90" viewBox="0 0 150 150">
                <circle
                  cx="75"
                  cy="75"
                  r="65"
                  className="fill-none stroke-[#eef2f6] stroke-[12px]"
                />
                <circle
                  cx="75"
                  cy="75"
                  r="65"
                  strokeLinecap="round"
                  strokeDasharray="408.4"
                  strokeDashoffset="102.1"
                  className="fill-none stroke-[#32d292] stroke-[12px] transition-all duration-500"
                />
              </svg>

              <span className="absolute top-50% w-full font-roboto font-bold text-base md:text-xl text-[#284759] text-center">
                75%
              </span>
            </div>
          </div>

          <img
            src={arrFrwrd}
            alt="Arrow forward"
            className="w-[10px] h-[10px] rotate-180"
          />
        </button>

        <section className="flex justify-between items-center gap-2 p-[7px_10px_7px_15px] w-full rounded-[10px] bg-[#E2F3FD]">
          <p className="font-roboto font-bold text-sm text-[#284759]">
            Мои достижения
          </p>
        </section>

        <section className="flex flex-col items-center w-full gap-2 pt-[25px]">
          <button className="w-[80%] md:w-[45%] py-[5px] rounded-[15px] bg-[#CCE9FA] text-center font-roboto font-bold text-sm text-[#0D4764]">
            Выйти
          </button>
          <button className="w-[80%] md:w-[45%] py-[5px] rounded-[15px] bg-[#FCD2D4] text-center font-roboto font-bold text-sm text-[#8F1D24]">
            Удалить аккаунт
          </button>
        </section>
      </main>

      <Footer />
    </>
  );
}