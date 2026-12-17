import { useEffect, useState } from "react";
import "./App.css";
import Steps from "./components/Steps";
import PersonalInfo from "./components/Personalnfo";

function App() {
  const [step, setStep] = useState(() => new URLSearchParams(window.location.search).get("step") ?? "1");

  function setNextStep() {
    const nextStep = String((parseInt(step) + 1));
    const url = new URL(window.location.href);
    url.searchParams.set('step', nextStep)
    window.history.pushState(null, "", url);
    setStep(nextStep);
  }

  const stepForms = {
    1: <PersonalInfo goToNextStep={setNextStep}/>,
  }
  
  useEffect(() => {
    function onPopState() {
      setStep(new URLSearchParams(window.location.search).get("step") ?? "1");
    }

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate",onPopState);
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("step", step);
    window.history.replaceState(null, "", url);
  }, []);

  return (
    <main className="bg-color-bg w-full h-screen flex justify-center items-center">
      <form className="rounded-xl flex justify-start items-center bg-white w-2/3 p-6 h-4/5">
        <Steps currentStep={step} />
        {stepForms[step]}
      </form>
    </main>
  );
}

export default App;
