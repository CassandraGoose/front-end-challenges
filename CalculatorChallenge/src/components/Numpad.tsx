import { useState, useEffect, Dispatch } from "react";

const numpadItems = [
  7,
  8,
  9,
  "DEL",
  4,
  5,
  6,
  "+",
  1,
  2,
  3,
  "-",
  ".",
  0,
  "/",
  "x",
];

const operators = ["+", "-", "/", "x"];

export default function Numpad({
  setResult,
}: {
  setResult: Dispatch<React.SetStateAction<string>>;
}) {
  const [inputs, setInputs] = useState<(string | number)[]>([]);
  const [currentNumber, setCurrentNumber] = useState<string>("");

  function handleNumpadClick(item: string | number) {
    if (typeof item === "number") {
      setCurrentNumber(currentNumber + item);
    } else if (operators.includes(item)) {
      setInputs([...inputs, currentNumber, item]);
      setCurrentNumber("");
    } else if (item === "DEL") {
      // delete the last character
    } else if (item === "=") {
      const result = calculate();
      setInputs([result]);
    }
  }

  useEffect(() => {
    setResult(inputs.join("") + currentNumber);
  }, [currentNumber, inputs, setResult]);

  function calculate() {
    // i'm not going to worry about operator precedence here - just going to calculate from left to right
    const calculationStack: (string | number)[] = [];

    const updatedInputs = [...inputs];
    console.log('in', inputs);
    for (let i = 0; i < inputs.length; i++) {
      const currentItem = inputs[i] as string;
      if (operators.includes(currentItem)) {
        const numHolder = [...updatedInputs][i+1];
        updatedInputs[i] = numHolder;
        updatedInputs[i+1] = currentItem;
      }
    }
    console.log('up in', updatedInputs)
    setInputs(updatedInputs);


    for (let i = 0; i < inputs.length; i++) {
      const currentItem = inputs[i];
      console.log(currentItem);
      if (operators.includes(currentItem as string)) {
        const secondNumber = calculationStack.pop();
        const firstNumber = calculationStack.pop();
        console.log("firstNumber", firstNumber);
        console.log("secondNumber", secondNumber);
        if (currentItem === "+") {
          calculationStack.push(Number(firstNumber) + Number(secondNumber));
        } else if (currentItem === "-") {
          calculationStack.push(Number(firstNumber) - Number(secondNumber));
        } else if (currentItem === "x") {
          calculationStack.push(Number(firstNumber) * Number(secondNumber));
        } else if (currentItem === "/") {
          calculationStack.push(Number(firstNumber) / Number(secondNumber));
        }
      } else {
        calculationStack.push(currentItem);
      }
    }
    const result = inputs.pop();
    if (result === undefined) return "ERR";
    return result;
  }

  function clearCalculation() {
    setInputs([]);
    setResult("0");
  }

  return (
    <div className="bg-very-dark-desaturated-blue-keypad p-4 rounded-lg w-full grid grid-cols-4 grid-rows-5 gap-2 text-very-dark-grayish-blue-text lg:text-base">
      {numpadItems.map((item) => {
        return (
          <button
            key={item}
            className="z-0 relative w-full h-full"
            onClick={() => handleNumpadClick(item)}
          >
            <p
              className={`absolute -top-[4px] ${
                item === "DEL"
                  ? "bg-desaturated-dark-blue-keys text-ssm text-white font-medium"
                  : "bg-light-grayish-orange-keys"
              } aspect-square lg:aspect-video h-full w-full flex justify-center items-center rounded-sm`}
            >
              {item}
            </p>
            <div
              className={`aspect-square lg:aspect-video ${
                item === "DEL"
                  ? "bg-desaturated-dark-blue-keys-shadow"
                  : "bg-grayish-orange-keys"
              } rounded-sm h-full`}
            ></div>
          </button>
        );
      })}
      <div className="relative col-start-1 col-end-3">
        <button
          className="absolute -top-[4px] w-full h-full bg-desaturated-dark-blue-keys text-white text-ssm font-medium rounded-sm flex justify-center items-center"
          onClick={() => clearCalculation()}
        >
          RESET
        </button>
        <div className="bg-desaturated-dark-blue-keys-shadow rounded-sm h-full w-full"></div>
      </div>

      <div className="relative col-start-3 col-end-5">
        <button
          className="absolute -top-[4px] h-full w-full bg-red-keys text-white font-medium text-ssm rounded-sm flex justify-center items-center"
          onClick={() => handleNumpadClick("=")}
        >
          =
        </button>
        <div className="bg-dark-red-keys rounded-sm h-full w-full"></div>
      </div>
    </div>
  );
}
