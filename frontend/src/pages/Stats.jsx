import { useNavigate } from 'react-router-dom';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import Footer from '../components/Footer.jsx';

import arrBack from '../assets/img/arr-back.png';
import algorithms from '../assets/img/stats/algorithms.png';
import tests from '../assets/img/stats/tests.png';
import cases from '../assets/img/stats/cases.png';
import quiz from '../assets/img/stats/quiz.png';



export default function Stats() {
  const navigate = useNavigate();

  const stats = [
    { id: 'algo', text: 'Алгоритмов просмотрено', img: algorithms, stat: '32', percent: 80 },
    { id: 'cases', text: 'Клинических ситуаций решено', img: cases, stat: '24', percent: 60 },
    { id: 'tests', text: 'Тестов пройдено', img: tests, stat: '175', percent: 50 },
    { id: 'quiz', text: 'Точность в квизах', img: quiz, stat: '18', percent: 10 }
  ]

  const mockData = [
    { day: 'Пн', score: 45 },
    { day: 'Вт', score: 55 },
    { day: 'Ср', score: 50 },
    { day: 'Чт', score: 68 },
    { day: 'Пт', score: 60 }
  ];

  const fakeTests = [
    { id: '1', title: 'Тест. Асептика и антисептика', date: '15.05.2026', score: '85%' },
    { id: '2', title: 'Ежедневный квиз', date: '14.05.2026', score: '90%' }
  ]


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
            Прогресс
          </h2>
        </div>
      </header>

      <main className="flex flex-col lg:flex-row lg:flex-wrap justify-start lg:justify-center items-center gap-2 lg:gap-y-4 w-full mb-[15px] pt-[20px] overflow-y-auto">
        <section className="flex lg:flex-col justify-center items-center gap-3 md:gap-6 w-[90%] lg:w-[39%]">
          <div className="relative flex justify-center items-center w-[50%] md:w-[35%]">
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

            <span className="absolute top-50% w-full font-roboto font-bold text-xl md:text-2xl text-center">
              75%
            </span>
          </div>

          <ul className="flex flex-col gap-2">
            <li className="font-roboto font-bold text-base md:text-xl">
              Общий прогресс
            </li>
            <li className="font-roboto text-xs md:text-sm text-[#92A8B3]">
              Вы проделали отличную работу!
            </li>
            <li className="py-[5px] rounded-[32px] bg-[#d3edfc] font-roboto font-bold text-center text-xs md:text-sm text-[#1993d7]">
              ↑ +12% за неделю
            </li>
          </ul>
        </section>


        <section className="flex flex-col items-center gap-3 w-[90%] lg:w-[60%]">
          <span className="w-full text-left font-roboto font-bold text-base text-mainbg">
            Ваша активность
          </span>

          <ul className="flex flex-wrap gap-x-1 gap-y-2 lg:gap-3 justify-between lg:justify-center items-start w-full">

            {stats.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap gap-2 items-center w-[49%] lg:w-[45%] p-[10px] md:px-[15px] rounded-[18px] shadow-[0_0px_0px_rgba(13,71,100,0.5)] bg-[#e8f5fd]"
              >
                <div className="flex justify-center items-center w-[40px] h-[40px] md:w-[50px] md:h-[50px] rounded-full bg-mainbg">
                  <img
                    src={item.img}
                    alt=""
                    className="w-[60%] h-[60%]"
                  />
                </div>

                <ul className="flex flex-col gap-[2px] w-[40%] md:w-fit lg:w-[70%]">
                  <li className="font-roboto font-bold text-base md:text-xl leading-none text-[#0D4764]">
                    {item.stat}
                  </li>
                  <li className="font-roboto text-[10px] md:text-sm leading-none text-[#0D4764]">
                    {item.text}
                  </li>
                </ul>

                <div className="flex items-center w-full gap-1">
                  <div className="w-[90%] h-[5px] rounded-[32px] bg-[#c8e3fa]">
                    <div
                      className={`w-[${item.percent}%] h-[5px] rounded-[32px] bg-mainbg`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>

                  <span className="font-roboto text-[8px] leading-none text-mainbg">{item.percent}%</span>
                </div>
              </li>
            ))}

          </ul>
        </section>


        <section className="flex flex-col gap-2 py-[10px] w-[90%] rounded-[18px] bg-[#e8f5fd]">
          <h3 className="px-[25px] font-roboto font-bold text-xs md:text-sm text-[#0D4764]">
            Динамика успеваемости
          </h3>

          <div className="flex justify-center items-center w-full h-[120px]">
            <ResponsiveContainer
              width="90%"
              height="100%"
            >
              <AreaChart
                data={mockData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >

                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    {/* Сверху более насыщенный голубой, снизу прозрачный */}
                    <stop offset="5%" stopColor="#00A5C4" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#00A5C4" stopOpacity={0.01} />
                  </linearGradient>
                </defs>

                {/* Тонкая сетка фона */}
                <CartesianGrid
                  vertical={true}
                  horizontal={false}
                  stroke="#cedbe1"
                />

    
            {/* Подписи дней недели по оси X */}
                <XAxis
                  dataKey="day"
                  axisLine={true}
                  tickLine={false}
                  tick={{ fill: '#0D4764', fontSize: 10 }}
                  dy={1}
                />

        
        {/* Проценты по оси Y */}
                <YAxis
                  domain={[0, 100]}
                  ticks={[0, 25, 50, 75, 100]}
                  axisLine={true}
                  tickLine={false}
                  tick={{ fill: '#0D4764', fontSize: 10 }}
                  tickFormatter={(value) => `${value}%`}
                  dx={-10}
                />

                {/* Подсказка при наведении на точку */}
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '10px', border: 'none', fontSize: '12px' }}
                />

                {/* Линия графика */}
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#00A5C4"
                  strokeWidth={2}
                  fillOpacity={0.5}
                  fill="url(#chartGradient)"
                  dot={{ fill: '#ffffff', stroke: '#00A5C4', strokeWidth: 2, r: 5 }}
                  activeDot={{ fill: '#00A5C4', stroke: '#ffffff', strokeWidth: 2, r: 7 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>


        <section className="relative flex flex-col gap-1 justify-center py-[10px] w-[90%] rounded-[15px] border-solid border-[1px] mb-[15px] lg:mb-[25px]">
          <button
            type="button"
            className="absolute top-0 right-0 w-full h-full md:w-fit md:h-fit"
          >
            <span className="absolute top-[3px] md:top-[5px] right-[10px] w-[100px] font-roboto font-bold text-[9px] lg:text-xs text-mainbg">
              Смотреть все
            </span>
          </button>

          <h3 className="font-roboto font-bold text-[10px] md:text-sm px-[10px] leading-none">
            Последние результаты
          </h3>

          <ul className="self-center flex flex-col justify-center gap-1 w-[90%]">
            {fakeTests.map((item) => (
              <li
                key={item.id}
                className="flex justify-between w-full font-roboto text-[10px] md:text-sm leading-none"
              >
                <span>
                  {item.title}
                </span>
                <div className="flex gap-2">
                  <span className="text-[#cedbe1]">
                    {item.date}
                  </span>
                  <span className="text-[#00d06d]">
                    {item.score}
                  </span>
                </div>
              </li>
            ))}
          </ul>

        </section>
      </main>

      <Footer />
    </>
  );
}