import React, { useRef } from 'react';

const Editor = ({ value = '', onChange }) => {
  const editorRef = useRef();

  const handleInput = () => {
    const html = editorRef.current.innerHTML;
    onChange && onChange(html);
  };

  const format = (command, value = null) => {
    document.execCommand(command, false, value);
    handleInput();
  };

  const insertLink = () => {
    const url = prompt('Enter a URL');
    if (url) format('createLink', url);
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Toolbar */}
      <div className="toolbar">
        <button onClick={() => format('bold')} className="btn">B</button>
        <button onClick={() => format('italic')} className="btn italic">I</button>
        <button onClick={() => format('underline')} className="btn underline">U</button>
        <button onClick={insertLink} className="btn">🔗</button>
        <button onClick={() => format('removeFormat')} className="btn text-red-500">✖</button>

        <select onChange={(e) => format('formatBlock', e.target.value)} className="dropdown">
          <option value="">Text</option>
          <option value="h1">H1</option>
          <option value="h2">H2</option>
          <option value="h3">H3</option>
          <option value="pre">Code</option>
        </select>

        <select onChange={(e) => format('fontSize', e.target.value)} className="dropdown">
          <option value="3">Normal</option>
          <option value="1">XS</option>
          <option value="2">SM</option>
          <option value="4">LG</option>
          <option value="5">XL</option>
          <option value="6">2XL</option>
        </select>

        <input type="color" onChange={(e) => format('foreColor', e.target.value)} title="Text Color" className="color-input" />

        <button onClick={() => format('justifyLeft')} className="btn">⬅</button>
        <button onClick={() => format('justifyCenter')} className="btn">⬍</button>
        <button onClick={() => format('justifyRight')} className="btn">➡</button>
      </div>

      {/* Editor */}
      <div
        ref={editorRef}
        contentEditable
        dangerouslySetInnerHTML={{ __html: value }}
        onInput={handleInput}
        className="editor"
      />
    </div>
  );
};

export default Editor;
