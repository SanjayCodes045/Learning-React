import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8);
  const [noAllowed, setNoAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);


  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if(noAllowed) str += "0123456789";
    if(charAllowed) str += "!@#$";
    for(let i = 1; i<=length; i++){
      let char = Math.floor(Math.random()*str.length+1);
      pass  += str.charAt(char);
    }
    setPassword(pass);
  }, [length, noAllowed, charAllowed, setPassword])

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0, 51);
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect( () => {
    passwordGenerator()
  },[length, noAllowed, charAllowed, passwordGenerator])

  return (
    
    <div class="main">
      <div class="main-containt">
        <div class="password-box">
          <input type="text" id="password" value={password} readonly
          ref={passwordRef}
          />

          <button id="copyBtn"
          onClick={copyPasswordToClipboard}
          >
            Copy
          </button>
        </div>
        <div class="length-control">
          <label for="length">Password Length : {length}</label>

          <div class="length-value">
            <input type="range" id="length" min={4} max={50} value={length}
            onChange={(e) => {setLength(e.target.value)}}
             />
            
          </div>
        </div>
        <div class="check-box">
          <label>
            <input type="checkbox" id="uppercase" checked/>
            Uppercase(A-Z)
          </label>
          <label>
            <input type="checkbox" id="lowercase" checked/>
            Lowercase(a-z)
          </label>
          <label>
            <input type="checkbox" id="numbers"
            defaultChecked={noAllowed}
            onChange={() => {
              setNoAllowed((prev) => !prev);
            }} 
            />
            Numbers(0-9)
          </label>
          <label>
            <input type="checkbox" id="symbols" 
              defaultChecked={charAllowed}
              onChange={() => {
                setCharAllowed((prev) => !prev)
              }}
            />
            Symbols(@!#$)
          </label>
        </div>
        <button id="generatePasswordBtn">Generate Password</button>
      </div>
    </div>
  )
}

export default App
