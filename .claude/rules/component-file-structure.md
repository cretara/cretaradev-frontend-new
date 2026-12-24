# A component file contains only the component

Applies to every `components/**/*.tsx` file. A React component file holds imports, the component and its default export, and nothing else. This is the Single Responsibility Principle: the component renders; everything else lives next to it in its own file.

Allowed at the top level of a component file:

- `import` statements and the `"use client"` directive
- exactly one component (a function or arrow function whose name starts with an uppercase letter)
- `type <Name>Props = ...` for that component's props
- `export default <Component>`

Not allowed outside the component:

| What | Where it goes |
| --- | --- |
| constants, magic numbers, copy, config objects, content data | `{Component}.constants.ts` |
| helper functions, hooks, derived-data builders, event logic | `{Component}.utils.ts` |
| `interface`, shared `type`, `enum` | `types/*.model.ts` (see `types-in-model-files.md`) |
| classes | `{Component}.utils.ts` |
| a second component | its own `.tsx` file |

Name the sibling files after the component, in its folder: `components/Header/Header.constants.ts`, `components/Header/Header.utils.ts`. Shared helpers used by several components live in `lib/`. Import through the `@/` alias.

```tsx
// Wrong: constant and function beside the component
const LIMIT = 300;
const isFar = (y: number) => y > LIMIT;
const Button = () => <button hidden={isFar(0)} />;

// Right
import { LIMIT } from "@/components/Button/Button.constants";
import { isFar } from "@/components/Button/Button.utils";
const Button = () => <button hidden={isFar(0)} />;
```

Values and functions declared inside the component body are fine when they depend on props or state (handlers, derived render values). Move them out when they do not depend on either.

The `PostToolUse` hook `.claude/hooks/check-component-structure.mjs` enforces this after every edit of a component file. To check by hand:

```bash
node .claude/hooks/check-component-structure.mjs components/Header/index.tsx
```
