import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconArticle, IconBookOff, IconCalendarCheck, IconPencil, IconPencilPlus } from '@tabler/icons-react';
import { Card } from './Card.tsx';
import { Button, IconButton, buttonClassName } from '../Button/Button.tsx';
import { Icon } from '../Icon/Icon.tsx';

/** A placeholder picture drawn inline, so the stories need no network. */
const picture = (w: number, h: number, bg: string, label: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
      `<rect width="100%" height="100%" fill="${bg}"/>` +
      `<text x="50%" y="50%" fill="#fff" font-family="sans-serif" font-size="${w / 8}" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`,
  )}`;

const bookCover = picture(140, 200, '#8a4b1f', 'BOOK');
const postThumb = picture(320, 200, '#5b5560', 'POST');

const insight =
  '좋은 개발자는 코드를 짜는 사람이 아니라 문제를 푸는 사람이다. 책을 읽으며 지금 하고 있는 일이 정말 사용자의 문제를 풀고 있는지 다시 돌아보게 되었다. ' +
  '특히 측정하지 않은 개선은 개선이 아니라는 말이 오래 남는다. 다음 분기에는 작은 실험부터 숫자로 확인해 보려고 한다.';

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  decorators: [(Story) => <div style={{ maxWidth: 560 }}><Story /></div>],
  args: {
    image: { src: postThumb, alt: '' },
    mediaWidth: '10em',
    title: '개발자로 오래 살아남는 법',
    href: '#',
    meta: '2026-11-27',
    children: '컨텐츠 영역은 폭은 스크롤이 나오지 않도록 하고, 컨텐츠가 화면 높이를 초과하는 경우에만 스크롤을 표시한다.',
  },
  argTypes: {
    image: { control: false },
    media: { control: false },
    actions: { control: false },
    titleAddon: { control: false },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Post: Story = {};

export const Book: Story = {
  args: {
    image: { src: bookCover, alt: '' },
    mediaWidth: '7em',
    mediaRatio: '7 / 10',
    title: '함께 자라기 — 애자일로 가는 길',
    external: true,
    titleAddon: <IconButton icon={IconPencil} label="책 수정" variant="ghost" size="sm" />,
    meta: <i>김창준 · 2026-10-02 등록</i>,
    lines: 3,
    children: insight,
    actions: (
      <>
        <a className={buttonClassName({ variant: 'link' })} href="#">
          <Icon icon={IconArticle} /> 리뷰 보기
        </a>
        <Button variant="link" icon={IconCalendarCheck}>체크인 수정</Button>
      </>
    ),
  },
};

export const NoPicture: Story = {
  name: 'Book without a picture',
  args: {
    image: undefined,
    media: <Icon icon={IconBookOff} stroke={1} label="썸네일 없음" />,
    mediaWidth: '7em',
    mediaRatio: '7 / 10',
    title: '아직 표지가 없는 책',
    meta: <i>2026-11-27 등록</i>,
    children: undefined,
    actions: <Button variant="link" icon={IconPencilPlus}>리뷰 적기</Button>,
  },
};

/** A tall picture, like a phone screenshot, is cropped to the content's height instead of hanging below it. */
export const TallPicture: Story = {
  name: 'Tall picture stays inside the card',
  args: {
    image: { src: picture(140, 560, '#34303a', 'TALL'), alt: '' },
    mediaWidth: '8em',
    meta: '초안 · 2026-09-27',
    lines: 3,
    children: insight,
  },
};

/** Titles are cut off after one line by default; the full title shows on hover. `titleLines` changes the limit. */
export const LongTitle: Story = {
  name: 'Long title on one line',
  args: {
    title: 'ADR에서 배포까지 - Claude Code와 좋아요 기능 만들기, 그리고 그 다음 이야기',
    lines: 3,
    children: insight,
  },
};

/** `leading` puts a quiet marker, such as a rank, before the card. Use an `ol` so the order is announced. */
export const Ranked: Story = {
  name: 'Ranked list (leading)',
  render: (args) => (
    <ol style={{ display: 'grid', gap: '2em', margin: 0, padding: 0, listStyle: 'none' }}>
      {['개발자로 오래 살아남는 법', '배포 후에도 이전 화면이 보이는 이유', 'ADR에서 배포까지'].map((title, i) => (
        <li key={title}>
          <Card
            {...args}
            leading={<span aria-hidden="true">{i + 1}</span>}
            image={{ src: picture(320, 200, ['#8a4b1f', '#0a7a2f', '#5b5560'][i], 'POST'), alt: '' }}
            mediaWidth="6em"
            title={title}
            meta="김창준 · 2026-11-27 · ♥ 12"
            lines={3}
          />
        </li>
      ))}
    </ol>
  ),
};

/** A compact row for narrow screens: rank, title and likes, a small picture on the right, no body. */
export const CompactRow: Story = {
  name: 'Compact row (leading + picture at the end)',
  render: (args) => (
    <ol style={{ display: 'grid', gap: '1em', margin: 0, padding: 0, listStyle: 'none', maxWidth: 360 }}>
      {['개발자로 오래 살아남는 법', '배포 후에도 이전 화면이 보이는 이유 — 길면 두 줄까지', 'ADR에서 배포까지'].map((title, i) => (
        <li key={title}>
          <Card
            {...args}
            leading={<span aria-hidden="true">{i + 1}</span>}
            image={{ src: picture(100, 100, ['#8a4b1f', '#0a7a2f', '#5b5560'][i], ''), alt: '' }}
            mediaPosition="end"
            mediaWidth="4.5em"
            mediaRatio="1 / 1"
            title={title}
            titleLines={2}
            meta="♥ 12"
            lines={undefined}
            children={undefined}
          />
        </li>
      ))}
    </ol>
  ),
};

export const TextOnly: Story = {
  name: 'Without a picture column',
  args: { image: undefined },
};

export const Clamped: Story = {
  name: 'Body cut off after 2 lines',
  args: { lines: 2, children: insight },
};

export const List: Story = {
  name: 'Example: a list of books',
  render: (args) => (
    <ul style={{ display: 'grid', gap: '2em', margin: 0, padding: 0, listStyle: 'none' }}>
      {['함께 자라기', '실용주의 프로그래머', '클린 아키텍처'].map((title, i) => (
        <li key={title}>
          <Card
            {...args}
            image={{ src: picture(140, 200, ['#8a4b1f', '#0a7a2f', '#5b5560'][i], 'BOOK'), alt: '' }}
            mediaWidth="7em"
            mediaRatio="7 / 10"
            title={title}
            lines={2}
            children={insight}
          />
        </li>
      ))}
    </ul>
  ),
};
