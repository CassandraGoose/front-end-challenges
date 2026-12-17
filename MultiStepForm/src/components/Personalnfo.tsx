export default function PersonalInfo({goToNextStep}: {goToNextStep: () => void}) {

  return <div className="text-main p-6 h-full flex flex-col justify-between">
    <div className="flex flex-col gap-y-4">
      <div>
        <h1 className="text-2xl font-bold">Personal info</h1>
        <p className="text-neutral font-sm">Please provide your name, email address, and phone number.</p>
      </div>

      <fieldset className="flex flex-col justify-center items-start">
        <label className="font-bold text-sm pb-2">Name</label>
        <input className="border-1 border-neutral rounded-md p-2 w-full" placeholder="e.g. Stephen King" />
      </fieldset>
      <fieldset className="flex flex-col justify-center items-start">
        <label className="font-bold text-sm pb-2">Email Address</label>
        <input className="border-1 border-neutral rounded-md p-2 w-full" placeholder="e.g. stephenking@lorem.com" />
      </fieldset>
      <fieldset className="flex flex-col justify-center items-start">
        <label className="font-bold text-sm pb-2">Phone Number</label>
        <input className="border-1 border-neutral rounded-md p-2 w-full" placeholder="e.g. +1 234 567 8900" />
      </fieldset>
    </div>

    <button type="button" className="rounded-md bg-main text-white self-end px-4 p-2" onClick={() => goToNextStep()}>Next Step</button>
  </div>
}