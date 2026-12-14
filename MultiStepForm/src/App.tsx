import { useState } from "react";
import "./App.css";
import Steps from "./components/Steps";

function App() {
  const [step, setStep] = useState(() => new URLSearchParams(window.location.search).get("q") ?? "1");
  
  return (
    <main className="bg-color-bg w-full h-screen flex justify-center items-center">
      <form className="rounded-xl flex justify-start items-center bg-white w-2/3 p-6 h-4/5">
        <Steps currentStep={step} />
      </form>
    </main>
  );
}

export default App;
