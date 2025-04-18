// src/Editor.jsx
import React, { useRef } from "react";
import "./editor.css";

const Editor = ({ value = "", onChange }) => {
  const ref = useRef(null);

  const handleInput = () => {
    onChange?.(ref.current.innerHTML);
  };

  const format = (command) => {
    document.execCommand(command);
    ref.current.focus();
  };

  return (
    <div>
      <button onClick={() => format("bold")}><b>B</b></button>
      <button onClick={() => format("italic")}><i>I</i></button>
      <button onClick={() => format("underline")}><u>U</u></button>
      <div
        contentEditable
        ref={ref}
        onInput={handleInput}
        dangerouslySetInnerHTML={{ __html: value }}
        style={{ border: "1px solid #ccc", padding: "10px", minHeight: "150px" }}
      />
    </div>
  );
};

export default Editor;
