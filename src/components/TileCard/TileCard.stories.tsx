import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconPhotoOff } from '@tabler/icons-react';
import { TileCard } from './TileCard.tsx';
import { CardGrid } from '../CardGrid/CardGrid.tsx';
import { Avatar } from '../Avatar/Avatar.tsx';
import { Icon } from '../Icon/Icon.tsx';

/** A placeholder picture drawn inline, so the stories need no network. */
const picture = (bg: string, label: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="382" height="200" viewBox="0 0 382 200">` +
      `<rect width="100%" height="100%" fill="${bg}"/>` +
      `<text x="50%" y="50%" fill="#fff" font-family="sans-serif" font-size="32" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`,
  )}`;

const avatar = (bg: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><rect width="48" height="48" fill="${bg}"/><circle cx="24" cy="19" r="9" fill="#fff" opacity=".85"/><circle cx="24" cy="48" r="17" fill="#fff" opacity=".85"/></svg>`,
  )}`;

/** The author on the left. The likes are TileCard's own props. */
const Footer = ({ name, color }: { name: string; color: string }) => (
  <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5em', color: 'inherit', textDecoration: 'none' }}>
    <Avatar src={avatar(color)} name={name} />
    <span>
      by <b style={{ color: 'var(--ds-color-text-primary)' }}>{name}</b>
    </span>
  </a>
);

const meta = {
  title: 'Components/TileCard',
  component: TileCard,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: {
    image: { src: picture('#8a4b1f', 'POST'), alt: '' },
    title: '개발자로 오래 살아남는 법',
    href: '#',
    children: '좋은 개발자는 코드를 짜는 사람이 아니라 문제를 푸는 사람이다. 지금 하고 있는 일이 정말 사용자의 문제를 풀고 있는지 다시 돌아보게 되었다. 측정하지 않은 개선은 개선이 아니다.',
    meta: '2026년 11월 27일 · 3개의 댓글',
    footer: <Footer name="chidoo" color="#5b5560" />,
    likes: 43,
  },
  argTypes: {
    image: { control: false },
    media: { control: false },
    footer: { control: false },
  },
} satisfies Meta<typeof TileCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Single cards are shown at a typical grid column width. */
const single: Story['decorators'] = [(Story) => <div style={{ width: 320, padding: '1rem 0' }}><Story /></div>];

export const Default: Story = { decorators: single };

export const ShortBody: Story = {
  decorators: single,
  name: 'Short body keeps its space',
  args: { title: '아무도 대신 치러줄 수 없는 시험', children: '그 정도면 됐어' },
};

export const NoPicture: Story = {
  decorators: single,
  name: 'Without a picture',
  args: { image: undefined, lines: 6 },
};

export const FallbackIcon: Story = {
  decorators: single,
  name: 'Fallback icon',
  args: { image: undefined, media: <Icon icon={IconPhotoOff} stroke={1} label="썸네일 없음" /> },
};

export const NoFooter: Story = {
  decorators: single,
  name: 'Without a footer',
  args: { footer: undefined },
};

/** The app owns `likes` and `liked`; here a click toggles them. A guest would be sent to the login page instead. */
export const Likeable: Story = {
  decorators: single,
  name: 'Like button',
  render: (args) => {
    const [liked, setLiked] = useState(false);
    return <TileCard {...args} liked={liked} likes={(args.likes ?? 0) + (liked ? 1 : 0)} onLike={() => setLiked(!liked)} />;
  },
};

const posts = [
  ['Velog, 나만의 프로필 카드 생성기', 'hello? no vello card~', '#8a4b1f', 43],
  ['2년차 주니어 프론트엔드 개발자의 눈물나는 이직 회고', '최근에 이직하고 나서 수습에 통과해 회사와 정식으로 일을 시작하게 되었습니다. 제 소중한 이직 이야기를 회고로 남겨보려고 글을 씁니다. 길게 쓰면 세 줄에서 잘립니다.', '#34303a', 17],
  ['아무도 대신 치러줄 수 없는 시험', '그 정도면 됐어', '#a39c92', 16],
  ['배포 후에도 이전 화면이 보이는 이유', '배포했는데 그대로? HTTP 캐시 이해하기', '#0a7a2f', 13],
  ['(번역) 멀티스레드 자바스크립트', '지난 몇 주 동안 멀티스레드 자바스크립트 생각을 멈출 수 없었습니다. 그래서 직접 만들었습니다. 사실 세 번이나 만들었는데, 지금 실제로 쓸 수 있는 건 마지막 것입니다.', '#121014', 6],
  ['놀고있는 내 GPU, 팀원에게 안전하게 빌려주기', '내 GPU를 계산기처럼 수학 능력만 빌려줄 수 있는 프레임워크', '#5b5560', 11],
] as const;

export const Grid: Story = {
  name: 'Example: a grid of posts',
  parameters: { layout: 'fullscreen' },
  render: (args) => (
    <div style={{ maxWidth: 1056, margin: '0 auto', padding: '2rem 1rem' }}>
      <CardGrid as="ul">
        {posts.map(([title, body, color, likes], i) => (
          <li key={title}>
            <TileCard
              {...args}
              image={i === 2 ? undefined : { src: picture(color, 'POST'), alt: '' }}
              title={title}
              meta={`${i + 3}일 전 · ${i * 2 + 1}개의 댓글`}
              footer={<Footer name={['0verfl0w767', 'osohyun', '유월', '김유현', 'TapK', '차승준'][i]} color={color} />}
              likes={likes}
            >
              {body}
            </TileCard>
          </li>
        ))}
      </CardGrid>
    </div>
  ),
};
