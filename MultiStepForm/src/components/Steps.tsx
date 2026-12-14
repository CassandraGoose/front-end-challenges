export default function Steps({currentStep}: {currentStep: string}) {
  const stepData = [
    { step: 1, details: "Your Info" },
    { step: 2, details: "Select Plan" },
    { step: 3, details: "Add-ons" },
    { step: 4, details: "Summary" },
  ];

  return (
    <nav className="bg-[url('/public/bg-sidebar-desktop.svg')] bg-no-repeate bg-cover bg-center flex flex-col items-around justify-start p-6 rounded-xl h-full w-2/5">
      <ul className="gap-y-8 flex flex-col justify-start">
        {stepData.map((step) => (
          <>
            <li key={step.step} className="flex justify-start items-center gap-x-4">
              {parseInt(currentStep) === step.step ? 
              <div className="size-10 shrink-0 rounded-full bg-accent flex justify-center items-center font-bold text-main">
                {step.step}
              </div> : <div className="size-10 shrink-0 rounded-full border-1 border-accent flex justify-center items-center font-bold">
                {step.step}
              </div>}
              <div>
                <p className="text-xs font-light">Step {step.step}</p>
                <p className="uppercase bold">{step.details}</p>
              </div>
            </li>
          </>
        ))}
      </ul>
    </nav>
  );
}
