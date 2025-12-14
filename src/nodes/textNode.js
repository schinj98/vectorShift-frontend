//  textNode.js

import { useState, useEffect } from 'react';
import { BaseNode } from './baseNode';
import { labelStyle, inputStyle } from './nodeStyle';

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const [inputs, setInputs] = useState([]);

  useEffect(() => {
    const regex = /{{\s*([a-zA-Z_$][\w$]*)\s*}}/g;
    const matches = [...text.matchAll(regex)];
    const variables = [...new Set(matches.map(m => m[1]))];

    const inputHandles = variables.map(v => `${id}-${v}`);

    setInputs(inputHandles);
  }, [text, id]);

  const handleChange = (e) => {
    setText(e.target.value);
  };

  return (
    <BaseNode
      title="Text"
      inputs={inputs}
      outputs={[`${id}-output`]}
    >
      <label style={labelStyle}>Text</label>
      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Hello {{name}}"
        style={{
          ...inputStyle,
          resize: 'none',
          minHeight: 40,
          height: Math.max(40, text.split('\n').length * 20),
        }}
      />
    </BaseNode>
  );
};
