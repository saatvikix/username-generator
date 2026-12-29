import { useState, useRef } from "react";
import { generateNumSeq } from "./techniques";
import { maskVowels } from "./techniques";
import { removeVowels } from "./techniques";
import { prefixSuffix } from "./techniques";

import "./Form.css";

function Form() {
  const [username, setUsername] = useState("your-username");
  const [userInput, fetchUserInput] = useState("");
  const [includeNums, toggleNums] = useState(false);
  const [includeUnderscores, toggleUnderscores] = useState(false);
  const [includeHyphens, toggleHyphens] = useState(false);
  const usernameRef = useRef(null);

  const rawStrategy = ["MASK_VOWELS", "REMOVE_VOWELS", "PREFIX_SUFFIX"];

  function updateUsername() {
    let str = "";

    let name = userInput.toLowerCase().split(" ");

    if (!includeHyphens && !includeNums && !includeUnderscores) {
      name = name.join("");
      let strat = rawStrategy[Math.floor(Math.random() * (2 - 0 + 1)) + 0];

      if (strat == "MASK_VOWELS") {
        str = maskVowels(name);
        setUsername(str);
        return;
      } else if (strat == "REMOVE_VOWELS") {
        str = removeVowels(name);
        setUsername(str);
        return;
      } else {
        str = prefixSuffix(name);
        setUsername(str);
        return;
      }
    }

    if (includeUnderscores) {
      name = name.join("_");
    } else if (includeHyphens) {
      name = name.join("-");
    } else {
      name = name.join("");
    }

    str += name;

    if (includeNums) {
      let flag = Math.floor(Math.random() * (1 - 0 + 1)) + 0;

      if (flag == 1) {
        str += generateNumSeq();
      } else {
        str = generateNumSeq() + str;
      }
    }

    if (includeUnderscores) {
      if (Math.floor(Math.random() * (1 - 0 + 1)) + 0) {
        str = "_" + str;
      }

      if (Math.floor(Math.random() * (1 - 0 + 1)) + 0) {
        str += "_";
      }
    }

    setUsername(str);
  }

  return (
    <>
      <form
        action=""
        className="m-auto w-2xl p-3.5 flex flex-col items-center gap-5"
        onSubmit={(event) => {
          event.preventDefault();
          updateUsername();
        }}
      >
        <input
          type="text"
          placeholder="Enter your name"
          onChange={(event) => {
            fetchUserInput(event.target.value);
          }}
          className="w-10/12 border-2 border-white outline-none text-white box-border p-1.5 rounded-xl"
        />

        <div className="options flex w-10/12 gap-2.5 justify-around items-center">
          <div className="toggles text-amber-50 flex gap-1.5">
            <input
              type="checkbox"
              name="includeNumbers"
              id=""
              checked={includeNums}
              onChange={(event) => {
                toggleNums(event.target.checked);
              }}
            />
            <label htmlFor="">numbers</label>

            <input
              type="checkbox"
              name="includeUnderscores"
              id=""
              checked={includeUnderscores}
              onChange={(event) => {
                if (event.target.checked) {
                  toggleHyphens(false);
                }

                toggleUnderscores(event.target.checked);
              }}
            />
            <label htmlFor="">underscores</label>

            <input
              type="checkbox"
              name="includeUnderscores"
              id=""
              checked={includeHyphens}
              onChange={(event) => {
                if (event.target.checked) {
                  toggleUnderscores(false);
                }

                toggleHyphens(event.target.checked);
              }}
            />
            <label htmlFor="">hyphens</label>
          </div>

          <input
            type="submit"
            value="Generate Username"
            className="w-30 h-15 rounded-xl bg-pink-900 text-cyan-50 cursor-pointer hover:scale-105 text-wrap"
          />
        </div>
      </form>

      <h1 className="text-center text-5xl text-purple-300 font-mono m-auto mt-20 p-5">
        " <span id="username" ref={usernameRef}>{username}</span> "
      </h1>
      <button
        className="text-white font-mono bg-purple-900 p-0.5 absolute left-3/5 cursor-pointer"
        onClick={() => {
          navigator.clipboard.writeText(username);

          window
            .getSelection()
            .selectAllChildren(document.getElementById("username"));
          
            alert("copied to clipboard");
        }}
      >
        copy
      </button>
    </>
  );
}

export default Form;
