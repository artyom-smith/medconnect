import { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute.jsx";
import MainLayout from "./MainLayout.jsx";

import Welcome from "./pages/Welcome.jsx";
import Auth from "./pages/Auth.jsx";
import Stats from "./pages/Stats.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Profile from "./pages/Profile.jsx";
import Lobby from "./games/Lobby.jsx";

import Modules from "./pages/Modules.jsx";
import AlgorithmsList from "./pages/AlgorithmsList.jsx";
import Algorithm from "./pages/Algorithm.jsx";

import SelfControl from "./pages/SelfControl.jsx";
import TestsList from "./pages/TestsList.jsx";
import Test from "./pages/Test.jsx";

import Regulations from "./pages/Regulations.jsx";
import LawsList from "./pages/LawsList.jsx";

import CasesList from "./pages/CasesList.jsx";
import Case from "./pages/Case.jsx";



export default function MyApp() {
  const [user, setUser] = useState(null);
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem("access_token"));
  const navigate = useNavigate();

  const handleStart = () => {
    if (isAuth) {
      navigate("/home");
    } else {
      navigate("/auth");
    }
  };


  return (
    <Routes>
      <Route path="/" element={
        <div className="flex flex-col justify-between md:justify-center md:gap-20 items-center h-screen bg-mainbg py-[50px]">
          <Welcome onStart={handleStart} />
        </div>
      } />;

      <Route path="/auth" element={
        <div className="flex flex-col justify-center h-screen box-border bg-[#00B8F1] pt-[60px] px-[30px] pb-[30px]">
          <div className="flex flex-col gap-[15%] md:gap-[30%] h-[100%] box-border rounded-[32px] px-[30px] py-[15%] md:pt-8 shadow-[1.5px_5px_15px_rgba(0,58,107,1.5)] bg-white">
            <Auth onLoginSuccess={(userData) => {
              setUser(userData);
              setIsAuth(true);
              setTimeout(() => {
                navigate("/home");
              }, 0);
            }} />
          </div>
        </div>
        } />

      <Route element={<ProtectedRoute isAuth={isAuth}/>}>
        <Route element={<MainLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="/settings" element={<About />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/arcade" element={<Lobby />} />
          <Route path="/modules" element={<Modules />} />
          <Route path="/modules/:mdkId" element={<AlgorithmsList />} />
          <Route path="/modules/:mdkId/:algoId" element={<Algorithm />} />
          <Route path="/self-control" element={<SelfControl />} />
          <Route path="/self-control/:mdkId" element={<TestsList />} />
          <Route path="/self-control/:mdkId/:testId" element={<Test />} />
          <Route path="/regulations" element={<Regulations />} />
          <Route path="/regulations/:regId" element={<LawsList />} />
          <Route path="/cases" element={<CasesList />} />
          <Route path="/cases/:caseId" element={<Case />} />
        </Route>
      </Route>
    </Routes>
  );
}