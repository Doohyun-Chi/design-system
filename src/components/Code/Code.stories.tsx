import type { Meta, StoryObj } from '@storybook/react-vite';
import hljs from 'highlight.js/lib/common';
import { Code, CodeBlock } from './Code.tsx';
import { Text } from '../Text/Text.tsx';

const tsx = `import { useEffect } from 'react'

/** The theme to show: the signed-in user's own, or the defaults. */
export function useBlogTheme(session: SessionState, onUserPage: boolean): BlogThemeState {
  const email = session.status === 'signedIn' ? session.email : null
  const firstVisit = loaded !== null && isFirstVisit(loaded) // 처음 방문
  useEffect(() => {
    if (firstVisit && !onUserPage) window.location.assign(USER_PATH)
  }, [firstVisit, onUserPage])
  return { theme: loaded === null ? DEFAULT_THEME : themeOf(loaded), firstVisit }
}`;

const css = `.post-article-title {
  margin: 0 0 0.25em;
  font-size: 1.8em; /* h1 */
  color: var(--text-strong);
}`;

const diff = `- padding: 0.2em 0.8em;
+ padding: 0.25em 0.8em;
  border-radius: 3px;`;

const meta = {
  title: 'Components/Code',
  component: CodeBlock,
  subcomponents: { Code },
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  decorators: [(Story) => <div style={{ maxWidth: 720 }}><Story /></div>],
} satisfies Meta<typeof CodeBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Inline: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <Text variant="reading">
        본문은 <Code>react-markdown</Code>으로 그리고, 코드 블록은 <Code>rehype-highlight</Code>가 색을 입힌다.
      </Text>
      <Text variant="heading">
        <Code>useBlogTheme()</Code> 훅 살펴보기
      </Text>
      <Text variant="small">
        Inline code is sized at 0.9em of the text around it, so it fits a heading as well as a hint.
      </Text>
    </div>
  ),
};

export const Standalone: Story = {
  name: 'Code text style (keys, slugs, paths)',
  render: () => (
    <div style={{ display: 'grid', gap: 8 }}>
      <Text variant="code">/post/my-working-places</Text>
      <Text variant="code" tone="secondary">mcp_8f3a9b0e4d1c21e</Text>
    </div>
  ),
};

export const Plain: Story = {
  args: { children: tsx },
};

export const HighlightedTypeScript: Story = {
  name: 'Highlighted: TypeScript',
  args: { language: 'typescript', html: hljs.highlight(tsx, { language: 'typescript' }).value },
};

export const HighlightedCss: Story = {
  name: 'Highlighted: CSS',
  args: { language: 'css', html: hljs.highlight(css, { language: 'css' }).value },
};

export const HighlightedDiff: Story = {
  name: 'Highlighted: diff',
  args: { language: 'diff', html: hljs.highlight(diff, { language: 'diff' }).value },
};
