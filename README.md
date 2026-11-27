# design-system

Shared UI for simple-blog: design tokens (as CSS custom properties), web fonts (Pretendard, D2Coding),
a light/dark theme, and basic React components — `Text`, `Icon`, `Button`, `IconButton`, `Field`,
`TextInput`, `TextArea`, `Select`, `Checkbox`, `Code`, `CodeBlock`.

**Storybook:** https://doohyun-chi.github.io/design-system/ (deployed from `main` by `.github/workflows/storybook.yml`)

## Install

From GitHub, pinned to a tag. npm builds the package on install (`prepare`), so no registry is needed:

```sh
npm install github:Doohyun-Chi/design-system#v0.1.0
```

Peer dependencies: `react`, `react-dom` (19) and `@tabler/icons-react` (3).

## Use

Import the stylesheet once, at the app's entry point, then the components:

```tsx
import 'design-system/styles.css';
import { IconDeviceFloppy } from '@tabler/icons-react';
import { Button, Field, IconButton, TextInput } from 'design-system';

<Field label="닉네임" hint="블로그에서 사용할 닉네임">
  <TextInput value={nickname} onChange={(e) => setNickname(e.target.value)} />
</Field>
<IconButton icon={IconDeviceFloppy} label="저장" />
<Button variant="primary">확인</Button>
```

`styles.css` holds the fonts, the tokens, a small global baseline (box-sizing, body font and colors, focus ring)
and the component styles. Tokens are plain CSS variables (`--ds-color-text-primary`, `--ds-space-4`, …), so any
CSS can use them.

**Theme:** light by default; dark with `data-theme="dark"` on an ancestor, or automatically from the OS unless
`data-theme="light"` is set. An app whose own CSS is not on tokens yet should set `<html data-theme="light">`.

## Develop

```sh
npm install            # also builds dist/ via prepare
npm run storybook      # docs and components at http://localhost:6006
npm run build          # dist/: index.js, index.d.ts, styles.css
```

Token values live in `src/tokens/*.ts`; `src/styles/tokens.css` is generated from them — don't edit it.

To try local changes in an app without tagging, run `npm link` here and `npm link design-system` in the app.

## Release

Bump `version` in `package.json`, commit, tag `vX.Y.Z`, push the tag, and update the tag in the app's dependency.
