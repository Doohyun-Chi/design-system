import type { Meta, StoryObj } from '@storybook/react-vite';
import { textStyles, type TextStyle } from '../../tokens/typography.ts';
import { Text } from './Text.tsx';

const meta = {
  title: 'Components/Text',
  component: Text,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { variant: 'body', children: '영원한 개발자를 향해 — Dreaming for the Future' },
  argTypes: {
    variant: { control: 'select', options: Object.keys(textStyles) },
    tone: {
      control: 'select',
      options: ['inherit', 'primary', 'body', 'secondary', 'tertiary', 'accent', 'danger', 'success'],
    },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllStyles: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {(Object.keys(textStyles) as TextStyle[]).map((variant) => (
        <div key={variant} style={{ display: 'grid', gridTemplateColumns: '7rem 1fr', alignItems: 'baseline', gap: 16 }}>
          <code style={{ fontSize: 12 }}>{variant}</code>
          <Text variant={variant}>영원한 개발자를 향해 — Dreaming for the Future</Text>
        </div>
      ))}
    </div>
  ),
};

export const Tones: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 4 }}>
      {(['primary', 'body', 'secondary', 'tertiary', 'accent', 'danger', 'success'] as const).map((tone) => (
        <Text key={tone} tone={tone}>
          {tone} — 본문은 읽기에 편한 색을 적용한다.
        </Text>
      ))}
    </div>
  ),
};

export const PostHeader: Story = {
  name: 'Example: post header',
  render: () => (
    <div style={{ maxWidth: 560 }}>
      <Text variant="title">개발자로 오래 살아남는 법</Text>
      <Text variant="small" style={{ marginTop: 4 }}>2026-11-27</Text>
      <Text variant="reading" style={{ marginTop: 24 }}>
        컨텐츠 영역은 폭은 스크롤이 나오지 않도록 하고, 컨텐츠가 컨텐츠 화면 높이를 초과하는 경우에만 스크롤을 표시한다.
        한국어는 단어 단위로만 줄을 바꾸고, https://example.com/a/very/long/url/that/does/not/fit/on/one/line 처럼
        한 줄보다 긴 단어만 중간에서 끊는다.
      </Text>
    </div>
  ),
};

export const Truncate: Story = {
  args: {
    truncate: true,
    style: { width: 240 },
    children: '제목이 화면을 넘치게 되면 말줄임 방식으로 표시해 줄 바꿈이 발생하지 않도록 한다.',
  },
};
