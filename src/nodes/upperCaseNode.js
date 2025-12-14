import { BaseNode } from "./baseNode";

export const UppercaseNode = ({ id }) => {
  return (
    <BaseNode
      title="Uppercase"
      inputs={[`${id}-text`]}
      outputs={[`${id}-result`]}
    >
      <div>Converts text to UPPERCASE</div>
    </BaseNode>
  );
};
