# Types live in model files

Applies to every `.ts` and `.tsx` file in `components/`, `lib/` and `app/`. A file that renders or runs logic does not also declare data shapes (Single Responsibility Principle).

- Put every `interface`, `type` and `enum` in `types/<name>.model.ts` and import it with `import type`.
- The one exception: a component's own `type <Name>Props`, in its `.tsx` file.
- `.utils.ts` and `.constants.ts` files declare no types, exported or not.
- Older files in `types/` without the `.model` suffix keep their names; new files use it.

```ts
// Wrong: components/Skills/GlobeStage.utils.ts
export type GlobeMotion = { paused: boolean };

// Right: types/globe.model.ts
export interface GlobeMotion {
  paused: boolean;
}
```

The `PostToolUse` hook `.claude/hooks/check-component-structure.mjs` enforces this after every edit. To check everything by hand:

```bash
node .claude/hooks/check-component-structure.mjs $(git ls-files -co --exclude-standard components lib app)
```
