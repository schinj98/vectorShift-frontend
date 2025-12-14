import { BaseNode } from "./baseNode";

export const MergeNode = ({ id }) => {
  return (
    <BaseNode
      title="Merge"
      inputs={[`${id}-a`, `${id}-b`]}
      outputs={[`${id}-merged`]}
    >
      <div>Merges two inputs</div>
    </BaseNode>
  );
};
