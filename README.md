## Node Abstraction

All nodes are built using a reusable `BaseNode` component that
encapsulates layout, handles, and shared styling.

This abstraction allows new node types to be created with minimal
code duplication and ensures consistent styling across the system.

Five additional demo nodes were added to demonstrate the flexibility
and scalability of this approach.

## Styling

Node styling is centralized through shared style objects and a reusable
BaseNode component, ensuring visual consistency and easy future theming.

## Text Node Logic

The Text node dynamically resizes based on user input and detects
template variables defined using double curly braces (e.g. {{input}}).
Each detected variable automatically generates a corresponding input handle.
