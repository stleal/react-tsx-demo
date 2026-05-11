import { useState } from 'react';

function HelloWorld() {
  const [count, setCount] = useState(0)
  const [oneWayMessage, setOneWayMessage] = useState("Initial value");
  const [twoWayText, setTwoWayText] = useState('');
  const defaultMessage = "The input text box is empty";
  const [result, setResult] = useState(0);
  const [xInput, setXInput] = useState<number>();
  const [yInput, setYInput] = useState<number>();
  return (
    <div id="wrapper">
      <h1>Welcome to React with TypeScript!</h1>
      <p>This is a simple React application using TypeScript.</p>
      <button onClick={ () => setCount((count) => count + 1) }>
        Count is: {count}
      </button>

      <div style={{ marginTop: '20px' }}>
        <h2>One-Way Binding</h2>
        <p>Message: {oneWayMessage}</p>
        <button onClick={() => setOneWayMessage("Updated value")}>
          Update Message
        </button>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h2>Two-Way Binding</h2>
        <input
          type="text"
          value={twoWayText}
          onChange={(e) => setTwoWayText(e.target.value)}
          placeholder="Type here"
        />
        <p>Input value: {twoWayText || defaultMessage }</p>
      </div>

      <div>
        <h2>Add, Subtract, Multiply, and Divide</h2>
        <label>X </label><input type="number" id="x" value={xInput ?? 0} onChange={(e) => setXInput(Number(e.target.value))}/><br/>
        <label>Y </label><input type="number" id="y" value={yInput ?? 0} onChange={(e) => setYInput(Number(e.target.value))}/><br/>
        <button onClick={() => setResult((xInput ?? 0) + (yInput ?? 0))}>Add</button>
        <button onClick={() => setResult((xInput ?? 0) - (yInput ?? 0))}>Subtract</button>
        <button onClick={() => setResult((xInput ?? 0) * (yInput ?? 0))}>Multiply</button>
        <button onClick={() => setResult((xInput ?? 0) / (yInput ?? 0))}>Divide</button>
        <p>Result: { result }</p>
      </div>
    </div>
  );
}

export default HelloWorld;