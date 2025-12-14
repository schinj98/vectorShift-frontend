import { BaseNode } from "./baseNode";

export const DelayNode = ({ id }) => {
  return (
    <BaseNode
      title="Delay"
      inputs={[`${id}-input`]}
      outputs={[`${id}-output`]}
    >
      <div>Delays input by time</div>
    </BaseNode>
  );
};
