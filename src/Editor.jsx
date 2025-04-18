import React, { useRef } from 'react';

const Editor = ({ value = '', onChange }) => {
  const editorRef = useRef();

  const handleInput = () => {
    const html = editorRef.current.innerHTML;
    onChange && onChange(html);
  };

  return (
    <div
      ref={editorRef}
      contentEditable
      dangerouslySetInnerHTML={{ __html: value }}
      onInput={handleInput}
      style={{
        minHeight: '150px',
        border: '1px solid #ccc',
        padding: '10px',
        borderRadius: '5px'
      }}
    />
  );
};

export default Editor;
