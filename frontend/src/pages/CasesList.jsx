import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import arrBack from '../assets/img/arr-back.png';
import taskboard from '../assets/img/cases/taskboard.png';
import taskboardMini from '../assets/img/cases/taskboard-mini.png';
import people from '../assets/img/cases/people.png';

import Footer from '../components/Footer.jsx';
import casesList from '../data/cases-list.json';


const badgeConfig = {
  all: {
    title: 'Все',
  },
  new: {
    title: 'Новое',
    style: 'bg-[#E1F8DE] text-[#5BC080]'
  },
  pop: {
    title: 'Популярное',
    style: 'bg-[#FDECCE] text-[#EDB06C]'
  }
};

const getAutoBadge = (item) => {
  const itemDate = new Date(item.createdAt);
  const currentDate = new Date();

  const diffTime = Math.abs(currentDate - itemDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays <= 14) { return 'new'; }
  if (item.passedCount >= 500) { return 'pop'; }

  return null
};


export default function CasesList() {
  const [ searchQuery, setSearchQuery ] = useState('');
  const [ searchCategory, setSearchCategory ] = useState('all');
  const navigate = useNavigate();


  const filteredList = casesList.filter((item) => {
    const itemBadge = getAutoBadge(item) || 'all';
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = searchCategory === 'all' || itemBadge === searchCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <header>
        <h1 className="px-[25px] pt-[30px] font-montserrat font-black text-3xl">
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
          <h2 className="font-jakarta font-bold text-[#0D4764]">
            Ситуационные задачи
          </h2>
        </div>
      </header>

      <div className="self-center flex justify-center items-center gap-2 md:gap-6 w-[85%] md:w-[65%] px-[10px] py-[12px] mt-[10px] rounded-[15px] bg-[#EAF4FD]">
        <img
          src={taskboardMini}
          alt=""
          className="w-[35px] h-[35px]"
        />
        <span className="md:w-[70%] font-roboto font-bold text-[11px] md:text-[14px] leading-tight text-[#265A75]">
          Разбирайте клинические ситуации, принимайте решения и учитесь на реальных примерах из практики
        </span>
      </div>

      <section className="self-center flex flex-col justify-center items-center gap-2 w-[85%] mt-[10px]">
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Поиск по названию..."
          className="w-full md:w-[80%] px-[15px] py-[5px] border-[1px] border-solid border-[#B2CFD2] rounded-[15px] font-roboto text-sm text-[#0D4461] outline-none focus:border-[2px] focus:border-[#A9B6BC] transition-all duration-300"
        />

        <nav className="w-full">
          <ul className="flex items-center justify-center gap-2 w-full">

            {Object.keys(badgeConfig).map((key) => (
              <li key={key}>
                <button
                  type="button"
                  onClick={() => setSearchCategory(key)}
                  className={`px-[10px] py-[6px] border-[1px] border-solid rounded-[12px] font-roboto font-bold text-xs leading-none transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${
                    searchCategory === key
                      ? "border-[#A9B6BC] bg-[#00B8F1] text-white"
                      : "border-[#A9B6BC] bg-white text-[#0D4461]"
                  }`}
                >
                  {badgeConfig[key].title}
                </button>
              </li>
            ))}

          </ul>
        </nav>
      </section>

      <main className="flex justify-center mb-[15px] overflow-y-auto">
        {filteredList.length === 0 ? (
          <div className="w-[85%] text-center pt-[8%] font-roboto font-bold italic text-xl text-[#b5bcc3]">
            По Вашему запросу ничего не найдено.
          </div>
        ) : (
          <ul className="flex flex-wrap justify-center items-start gap-4 w-full mt-[20px]">

            {filteredList.map((item) => {
              const badgeId = getAutoBadge(item);
              const badgeSettings = badgeConfig[badgeId];

              return (
                <li
                  key={item.id}
                  className="flex justify-center w-[88%] md:w-[30%]"
                >
                  <button
                    type="button"
                    onClick={() => navigate(`/cases/${item.id}`)}
                    className="relative flex gap-2 p-[5px] w-full border-[1px] border-[#92A8B3] rounded-[20px] transition-all duration-300 hover:-translate-y-1 active:translate-y-0"
                  >
                    <img
                      src={`${import.meta.env.BASE_URL}${item.img}`}
                      alt=""
                      className="w-[45px] h-[45px]"
                    />
                    <ul className="flex flex-col gap-[5px]">
                      <li className="w-[75%] text-left font-roboto font-black text-sm leading-tight text-[#0D4461]">
                        {item.title}
                      </li>
                      <li className="text-left font-roboto text-sm leading-tight text-[#92A8B3]">
                        {item.profile} ● {item.topic}
                      </li>
                      <li className="flex items-center gap-1">
                        <img
                          src={people}
                          alt=""
                          className="w-[20px] h-[20px]"
                        />
                        <span className="font-roboto text-sm leading-tight text-[#92A8B3]">
                          {item.passedCount} прошли
                        </span>
                      </li>
                    </ul>

                    {badgeSettings && !badgeSettings.isFilterOnly && (
                      <span className={`absolute top-[5px] right-[8px] px-[8px] py-[5px] rounded-[10px] font-roboto font-bold text-sm leading-none ${badgeSettings.style}`}>
                        {badgeId}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}

          </ul>
        )}
      </main>

      <Footer />
    </>
  );
}