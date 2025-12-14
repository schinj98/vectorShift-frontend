import { Handle, Position } from 'reactflow';
import {
  nodeContainer,
  nodeHeader,
  nodeBody,
} from './nodeStyle';

export const BaseNode = ({
  title,
  inputs = [],
  outputs = [],
  children,
}) => {
  return (
    <div style={nodeContainer}>
      <div style={nodeHeader}>{title}</div>

      {inputs.map((id, index) => (
        <Handle
          key={id}
          type="target"
          position={Position.Left}
          id={id}
          style={{ top: 45 + index * 18 }}
        />
      ))}

      {outputs.map((id, index) => (
        <Handle
          key={id}
          type="source"
          position={Position.Right}
          id={id}
          style={{ top: 45 + index * 18 }}
        />
      ))}

      <div style={nodeBody}>{children}</div>
    </div>
  );
};
