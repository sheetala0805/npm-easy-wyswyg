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
    <div style={{ width: '100%', maxWidth: '800px'}}>
      {/* Toolbar */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', border: '1px solid #ddd', padding: '10px', backgroundColor: '#f9f9f9' }}>
        <button type='button' onClick={() => format('bold')} style={buttonStyle}>B</button>
        <button type='button' onClick={() => format('italic')} style={buttonStyle}>I</button>
        <button type='button' onClick={() => format('underline')} style={buttonStyle}>U</button>
        <button type='button' onClick={insertLink} style={buttonStyle}>🔗</button>
        <button type='button' onClick={() => format('removeFormat')} style={{ ...buttonStyle, color: 'red' }}>✖</button>

        <select onChange={(e) => format('formatBlock', e.target.value)} style={selectStyle}>
          <option value="">Text</option>
          <option value="h1">H1</option>
          <option value="h2">H2</option>
          <option value="h3">H3</option>
          <option value="pre">Code</option>
        </select>

        <select onChange={(e) => format('fontSize', e.target.value)} style={selectStyle}>
          <option value="3">Normal</option>
          <option value="1">XS</option>
          <option value="2">SM</option>
          <option value="4">LG</option>
          <option value="5">XL</option>
          <option value="6">2XL</option>
        </select>

        <input type="color" onChange={(e) => format('foreColor', e.target.value)} title="Text Color" style={colorInputStyle} />

        <button type='button'  onClick={() => format('justifyLeft')} style={buttonStyle}>⬅</button>
        <button type='button' onClick={() => format('justifyCenter')} style={buttonStyle}>⬍</button>
        <button type='button' onClick={() => format('justifyRight')} style={buttonStyle}>➡</button>
      </div>

      {/* Editor */}
      <div
        ref={editorRef}
        contentEditable
        dangerouslySetInnerHTML={{ __html: value }}
        onInput={handleInput}
        style={{ minHeight: '200px', border: '1px solid #ddd', borderTop: '0', padding: '20px', backgroundColor: 'white', borderRadius: '0 0 5px 5px', outline: 'none' }}
      />
    </div>
  );
};

// Inline styles for the buttons and other elements
const buttonStyle = {
  padding: '5px 10px',
  border: '1px solid #ccc',
  backgroundColor: '#f1f1f1',
  borderRadius: '4px',
  cursor: 'pointer',
};

const selectStyle = {
  padding: '5px',
  border: '1px solid #ccc',
  borderRadius: '4px',
};

const colorInputStyle = {
  width: '30px',
  height: '30px',
  border: '1px solid #ccc',
};

export default Editor;
