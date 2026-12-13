import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

import arrBack from '../assets/img/arr-back.png';
import correctImg from '../assets/img/cases/correct-answer.png';
import wrongImg from '../assets/img/cases/wrong-answer.png';

import casesList from '../data/cases-list.json';



export default function Algorithm() {
  const navigate = useNavigate();
  const { caseId } = useParams();

  const currentCase = casesList.find(item => item.id === caseId);

  const [caseData, setCaseData] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswerId, setSelectedAnswerId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [step, setStep] = useState('question');


  useEffect(() => {
    setLoading(true);
    setError(null);
    setCurrentQuestionIndex(0);

    fetch(`${import.meta.env.BASE_URL}cases/${caseId}.json`)
      .then((response) => {
        if (!response.ok) throw new Error('Ситуационная задача не найдена');
        return response.json();
      })
      .then((data) => {
        setCaseData(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [caseId]);


  if (loading) return <div className="p-6">Загрузка ситуационной задачи...</div>;
  if (error) return <div className="p-6 text-red-500">Ошибка: {error || 'Ситуационная задача не найдена в базе данных'}</div>;
  if (!caseData || caseData.length === 0) return <div className="p-6">В этой ситуационной задаче пока нет вопросов.</div>;

  const totalQuestions = caseData.length;
  const currentQuestionNumber = currentQuestionIndex + 1;
  const progressPercent = Math.round((currentQuestionNumber / totalQuestions) * 100);

  const handleCheckAnswer = () => {
    if (!selectedAnswerId) {
      alert("Выберите вариант ответа!");
      return;
    }

    setStep('result');
  };

  const handleNextQuestion = () => {
    setSelectedAnswerId(null);
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setStep('question');
    } else {
      navigate('/cases');
  }
};


  const currentQuestion = caseData[currentQuestionIndex];
  const selectedAnswerObj = currentQuestion.answers.find((a) => a.id === selectedAnswerId);
  const isAnswerCorrect = Boolean(selectedAnswerObj?.isCorrect);


  let caseBg = 'bg-[#D8EFFF]';
  if (currentCase.profile === "Диспансеризация") {caseBg = 'bg-[#F8F2FC]'}


  function formatText(text) {
    if (!text) return null;

    return text.split('\n').map((line, index) => {
      const match = line.match(/^([^:–]+[:–])(.*)$/);
      if (match) {
        return (
          <span key={index} className="block mb-1.5 lg:mb-0.5">
            <strong className="font-bold">{match[1]}</strong>
            {match[2]}
          </span>
        );
      }

      return (
        <span key={index} className="block mb-1.5 lg:mb-0.5">
          {line}
        </span>
      );
    });
  }


  return (
    <>
      <header className="flex justify-between items-center gap-1 px-[25px] pt-[15px] md:pt-[25px]">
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
        <h2 className="w-[80%] text-center font-roboto font-bold text-base leading-tight text-[#0D4764]">
          Ситуационная задача
        </h2>
        <div className="w-[15px]" />
      </header>

      <div className="self-center h-0 w-[90%] my-[15px] border border-mainbg" />

      <section className="self-center flex flex-col justify-between items-center gap-1 lg:gap-2 w-[90%]">
        <div className="flex justify-between font-roboto w-full text-xs lg:text-sm">
          <span className="font-bold">
            Вопрос {currentQuestionNumber} из {totalQuestions}
          </span>
          <span className="text-[#A5B2B8]">
            {progressPercent}%
          </span>
        </div>

        <div className="w-full h-[5px] rounded-[32px] bg-[#c8e3fa]">
          <div
            className="h-[5px] rounded-[32px] bg-mainbg"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </section>

      <main className={`self-center flex flex-col gap-3 mt-[15px] w-[90%] h-[80%] lg:w-[85%] lg:h-[70%] py-[15px] lg:pt-[15px] px-[15px] rounded-[15px] ${caseBg}`}>
        <section className="flex gap-2">
          <img
            src={`${import.meta.env.BASE_URL}${currentCase.img}`}
            alt={`картинка ${currentCase.id}`}
            className="w-[50px] h-[50px]"
          />
          <ul className="flex flex-col gap-1">
            <li className="font-roboto text-xs text-[#8AA2AC]">
              {currentCase.profile} ● {currentCase.topic}
            </li>
            <li className="font-roboto font-black text-xs text-[#0D4764]">
              {currentCase.title}
            </li>
          </ul>
        </section>

        {step === 'question' && (
          <section className="flex flex-col lg:flex-row lg:items-center gap-1 lg:gap-4 items-center w-full bg-white p-[10px] rounded-[25px] overflow-y-auto">
            <div className="flex flex-col gap-1 lg:h-full lg:w-[60%]">
              <p className="font-roboto font-black text-sm text-[#0D4764]">
                Описание ситуации
              </p>
              <p className="font-roboto text-xs text-[#0D4764]">
                {formatText(caseData[currentQuestionIndex].text)}
              </p>
              <p className="font-roboto text-sm text-[#0D4764]">
                <b>Вопрос:</b> {caseData[currentQuestionIndex].question}
              </p>
              <p className="font-roboto text-xs text-[#8AA2AC]">
                Выберите правильный ответ
              </p>
            </div>

            <div className="flex flex-col gap-2 lg:w-[40%] lg:h-full">
              {caseData[currentQuestionIndex].answers.map((answer) => (
                <label
                  key={answer.id}
                  className="relative flex items-center gap-2 w-[90%] p-[10px_5px_10px_10px] border-[1px] border-[#E4E4E4] has-[:checked]:border-mainbg rounded-[12px] bg-[#FAFAFA] font-roboto font-[700] text-xs leading-tight text-[#0D4764] cursor-pointer transition-all duration-200 ease-in-out"
                >
                  <input
                    type="radio"
                    name={`question-${currentQuestionIndex}`}
                    checked={ selectedAnswerId === answer.id }
                    onChange={() => setSelectedAnswerId(answer.id)}
                    className="sr-only peer"
                  />
                  <div className="shrink-0 w-[15px] h-[15px] rounded-full border-[2px] border-[#B3C1CB] peer-checked:border-[4px] peer-checked:border-mainbg transition-all duration-200 ease-in-out" />
                  {answer.text}
                </label>
              ))}

              <button
                type="button"
                onClick={() => handleCheckAnswer()}
                className="self-center w-[80%] mt-[5px] p-[5px] rounded-[20px] bg-[#00B9F2] font-roboto font-[500] text-sm lg:text-base text-white transition-all duration-300 hover:-translate-y-1 active:translate-y-0"
              >
                Ответить
              </button>
            </div>
          </section>
        )}

        {step === 'result' && (
          <section className="flex flex-col lg:flex-row gap-3 w-full bg-white p-[15px] rounded-[25px] overflow-y-auto">
            <div className="flex flex-col gap-2 lg:w-[55%]">
              <div className="flex items-center gap-2">
                <img
                  src={isAnswerCorrect ? correctImg : wrongImg}
                  alt={isAnswerCorrect ? 'Правильно' : 'Неправильно'}
                  className="w-6 h-6"
                />
                <ul className="font-roboto text-xs text-[#0D4764]">
                  <li className="font-bold text-sm">
                    {isAnswerCorrect ? 'Правильный ответ' : 'Неверный ответ'}
                  </li>
                  <li>{selectedAnswerObj?.text}</li>
                </ul>
              </div>

              {/* Комментарий */}
              {currentQuestion.comment && (
                <p className="font-roboto text-xs text-[#0D4764]">
                  {formatText(currentQuestion.comment)}
                </p>
              )}
            </div>

            <div className="flex flex-col justify-between gap-3 lg:w-[45%]">
              {/* Блок "Что важно запомнить" */}
              {currentQuestion.remember_list?.length > 0 && (
                <div className={`p-3 rounded-[15px] ${
                  isAnswerCorrect ? 'bg-[#E8F8F0]' : 'bg-[#FDECEC]'
                }`}>
                  <span className="font-roboto font-bold text-xs text-[#0D4764] block mb-2">
                    Что важно запомнить
                  </span>
                  <ul className="flex flex-col gap-1.5">
                    {currentQuestion.remember_list.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 font-roboto text-xs text-[#0D4764]">
                        <img
                          src={isAnswerCorrect ? correctImg : wrongImg}
                          alt=""
                          className="w-4 h-4 mt-0.5 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <button
                type="button"
                onClick={handleNextQuestion}
                className="self-center w-[80%] mt-auto p-[8px] rounded-[20px] bg-[#00B9F2] font-roboto font-[500] text-sm lg:text-base text-white transition-all duration-300 hover:-translate-y-1 active:translate-y-0"
              >
                {currentQuestionIndex < totalQuestions - 1 ? 'Следующий вопрос' : 'Завершить задачу'}
              </button>
            </div>
          </section>
        )}
      </main>
    </>
  );
}