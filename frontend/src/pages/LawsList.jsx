import { useParams, useNavigate } from 'react-router-dom';
import regulationsList from "../data/regulations-list.json";
import arrBack from '../assets/img/arr-back-white.png';
import headImg from "../assets/img/laws-head-img.png";
import Footer from "../components/Footer.jsx";


export default function LawsList() {
  const navigate = useNavigate();
  const { regId } = useParams();

  const currentRegulation = regulationsList.find(reg => reg.id === regId);
  const lawsList = currentRegulation.laws;

  return (
    <>
      <header className="relative rounded-[32px_32px_0_0] bg-mainbg">
        <h1 className="px-[25px] pt-[30px] font-montserrat font-black text-3xl text-white">
          MedConnect
        </h1>
        <div className="flex items-center gap-2 px-[25px] pt-[5px] pb-[20px]">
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
          <h2 className="font-roboto text-xl text-white">
            {currentRegulation.title}
          </h2>
        </div>

      </header>

      <main className="flex justify-center mb-[15px] overflow-y-auto">
        <ul className="flex flex-col justify-start items-center gap-3 w-full pt-[30px]">

          {lawsList.map((item) => (
            <li
              key={item.id}
              className="flex justify-center w-[90%]"
            >
              <a
                href={`${import.meta.env.BASE_URL}${item.path}`}
                download
                className="flex gap-2 items-center justify-start w-full rounded-[25px] p-[8px] bg-[#C9E8FD] transition-all cursor-pointer duration-300 hover:-translate-y-1 active:translate-y-0"
              >
                <div className="flex justify-center items-center w-[50px] h-[50px] md:w-[60px] md:h-[60px] rounded-[50%] bg-white p-[5px]">
                  <img
                    src={`${import.meta.env.BASE_URL}${currentRegulation.img}`}
                    alt=""
                    className="w-[90%]"
                  />
                </div>
                <span className="font-roboto font-bold text-left text-sm text-[#174F69]">
                  {item.title}
                </span>
              </a>
            </li>
          ))}

        </ul>
      </main>

      <Footer />
    </>
  );
}