import { useState } from "react";

function CharCount() {
  const [text, setText] = useState("");

  return (
    <>
      <input
        type="text"
        onChange={(e) => setText(e.target.value)}
      />

      <h3>Count: {text.length}</h3>

      {text.length < 3 && (
        <p>Enter more characters</p>
      )}
    </>
  );
}
export default CharCount;