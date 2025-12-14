// inputNode.js

import { useState } from 'react';
import { BaseNode } from './baseNode';
import { labelStyle, inputStyle } from './nodeStyle';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace('customInput-', 'input_')
  );
  const [inputType, setInputType] = useState(
    data?.inputType || 'Text'
  );

  return (
    <BaseNode title="Input" outputs={[`${id}-value`]}>
      <label style={labelStyle}>Name</label>
      <input
        style={inputStyle}
        value={currName}
        onChange={(e) => setCurrName(e.target.value)}
      />

      <label style={labelStyle}>Type</label>
      <select
        style={inputStyle}
        value={inputType}
        onChange={(e) => setInputType(e.target.value)}
      >
        <option value="Text">Text</option>
        <option value="File">File</option>
      </select>
    </BaseNode>
  );
};
