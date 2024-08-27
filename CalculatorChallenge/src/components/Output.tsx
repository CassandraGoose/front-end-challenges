export default function Output({ result }: { result: number}) {
  return (
    <div className="bg-very-dark-desaturated-blue-screen rounded-md p-2 px-4 lg:py-0 flex justify-end items-center w-full">
      <p>{result}</p>
    </div>
  );
}
