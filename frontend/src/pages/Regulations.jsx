import { useNavigate } from 'react-router-dom';
import regulationsList from "../data/regulations-list.json";
import headImg from "../assets/img/laws-head-img.png";
import arrBack from '../assets/img/arr-back-white.png';
import Footer from "../components/Footer.jsx";


export default function Regulations() {
  const navigate = useNavigate();

  return (
    <>
      <header className="relative rounded-[32px_32px_0_0] bg-mainbg">
        <h1 className="px-[25px] pt-[30px] font-montserrat font-black text-white text-3xl">
          MedConnect
        </h1>

        <div className="flex gap-2 items-center justify-start pt-[5px] px-[25px]">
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

          <p className="font-roboto text-xl text-white">
            Нормативная база
          </p>
        </div>

        <p className="w-[75%] pt-[18px] md:pt-[10px] px-[25px] pb-[20px] md:pb-[35px] font-roboto italic text-[14px] md:text-[19px] text-white">
          Все необходимые нормативные документы в одном месте
        </p>

        <div className="absolute right-0 top-full w-[55%] md:w-[30%] h-[18px] md:h-[20px] rounded-[0_0_15px_15px] bg-[#56D1F6]" />
        <img
          src={headImg}
          alt="Heading image"
          className="absolute bottom-[-20px] right-[5px] md:right-[20px] h-auto lg:h-[140%] w-[50%] md:w-[24%] lg:w-auto"
        />
      </header>

      <main className="flex justify-center mb-[15px] overflow-y-auto">
        <ul className="flex flex-col justify-start items-center gap-3 w-full pt-[30px] mb-[38%]">

          {regulationsList.map((item) => (
            <li
              key={item.id}
              className="flex justify-center w-[90%]"
            >
              <button
                type="button"
                onClick={() => navigate(`/regulations/${item.id}`)}
                className="flex gap-2 items-center justify-start w-full rounded-[25px] p-[8px] bg-[#C9E8FD] transition-all duration-300 hover:-translate-y-1 active:translate-y-0"
              >
                <div className="flex justify-center items-center w-[50px] h-[50px] md:w-[60px] md:h-[60px] rounded-[50%] bg-white p-[5px]">
                  <img
                    src={`${import.meta.env.BASE_URL}${item.img}`}
                    alt=""
                    className="w-[90%]"
                  />
                </div>
                <span className="font-roboto font-bold text-left text-sm text-[#174F69]">
                  {item.title}
                </span>
              </button>
            </li>
          ))}

        </ul>
      </main>

      <Footer />
    </>
  );
}