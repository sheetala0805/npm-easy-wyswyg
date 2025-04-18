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
      <div className="flex items-center gap-2 p-2 border-b bg-gray-200 rounded-t-lg">
        <button
          onClick={() => format('bold')}
          className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
        >
          <b>B</b>
        </button>
        <button
          onClick={() => format('italic')}
          className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
        >
          <i>I</i>
        </button>
        <button
          onClick={() => format('underline')}
          className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
        >
          <u>U</u>
        </button>
        <button
          onClick={insertLink}
          className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
        >
          🔗
        </button>
        <button
          onClick={() => format('removeFormat')}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
        >
          ✖
        </button>

        <select
          onChange={(e) => format('formatBlock', e.target.value)}
          className="px-2 py-1 bg-gray-300 rounded"
        >
          <option value="">Text</option>
          <option value="h1">H1</option>
          <option value="h2">H2</option>
          <option value="h3">H3</option>
          <option value="pre">Code</option>
        </select>

        <select
          onChange={(e) => format('fontSize', e.target.value)}
          className="px-2 py-1 bg-gray-300 rounded"
        >
          <option value="3">Normal</option>
          <option value="1">XS</option>
          <option value="2">SM</option>
          <option value="4">LG</option>
          <option value="5">XL</option>
          <option value="6">2XL</option>
        </select>

        <input
          type="color"
          onChange={(e) => format('foreColor', e.target.value)}
          title="Text Color"
          className="w-8 h-8 p-0 border-none rounded"
        />

        <button
          onClick={() => format('justifyLeft')}
          className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
        >
          ⬅
        </button>
        <button
          onClick={() => format('justifyCenter')}
          className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
        >
          ⬍
        </button>
        <button
          onClick={() => format('justifyRight')}
          className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
        >
          ➡
        </button>
      </div>

      {/* Editor */}
      <div
        ref={editorRef}
        contentEditable
        dangerouslySetInnerHTML={{ __html: value }}
        onInput={handleInput}
        className="min-h-[200px] border rounded-b-lg p-4 bg-white focus:outline-none"
      />
    </div>
  );
};

export default Editor;
