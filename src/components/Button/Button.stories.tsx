import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  IconCalendarCheck,
  IconDeviceFloppy,
  IconLogout,
  IconMenu2,
  IconPencil,
  IconPlus,
  IconTrash,
  IconWorldUpload,
} from '@tabler/icons-react';
import { Button, IconButton, buttonClassName } from './Button.tsx';
import { TextInput } from '../TextInput/TextInput.tsx';
import { Icon } from '../Icon/Icon.tsx';

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: '확인', variant: 'secondary', size: 'md', disabled: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['secondary', 'primary', 'danger', 'ghost', 'link'] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    icon: { control: false },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

const row = { display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' } as const;

export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div style={row}>
      <Button {...args} variant="secondary">취소</Button>
      <Button {...args} variant="primary">확인</Button>
      <Button {...args} variant="danger">삭제</Button>
      <Button {...args} variant="ghost" icon={IconMenu2}>More</Button>
      <Button {...args} variant="link" icon={IconPlus}>새로운 책</Button>
    </div>
  ),
};

export const WithIcon: Story = {
  render: (args) => (
    <div style={row}>
      <Button {...args} icon={IconLogout}>로그아웃</Button>
      <Button {...args} variant="link" icon={IconCalendarCheck}>체크인하기</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={row}>
      <Button {...args} size="sm">sm</Button>
      <Button {...args} size="md">md</Button>
    </div>
  ),
};

export const Disabled: Story = {
  render: (args) => (
    <div style={row}>
      <Button {...args} disabled>secondary</Button>
      <Button {...args} variant="primary" disabled>primary</Button>
      <Button {...args} variant="danger" disabled>danger</Button>
    </div>
  ),
};

export const IconButtons: Story = {
  render: () => (
    <div style={row}>
      <IconButton icon={IconDeviceFloppy} label="저장" />
      <IconButton icon={IconWorldUpload} label="공개" variant="primary" />
      <IconButton icon={IconTrash} label="삭제" variant="danger" />
      <IconButton icon={IconPencil} label="책 수정" variant="ghost" size="sm" />
      <IconButton icon={IconTrash} label="삭제" disabled />
    </div>
  ),
};

export const LinkAsButton: Story = {
  name: 'Anchor styled as a button',
  render: () => (
    <div style={row}>
      <a className={buttonClassName({ variant: 'link' })} href="#">
        <Icon icon={IconPencil} /> 편집하기
      </a>
      <a className={buttonClassName()} href="#">돌아가기</a>
    </div>
  ),
};

export const PostEditorTitleLine: Story = {
  name: 'Example: editor title line',
  render: () => (
    <div style={{ display: 'flex', gap: '1rem', width: 560 }}>
      <TextInput placeholder="제목" aria-label="제목" />
      <IconButton icon={IconDeviceFloppy} label="저장" />
      <IconButton icon={IconWorldUpload} label="공개" variant="primary" />
      <IconButton icon={IconTrash} label="삭제" variant="danger" />
    </div>
  ),
};

export const DialogActions: Story = {
  name: 'Example: dialog actions',
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', width: 420 }}>
      <Button variant="danger" style={{ marginRight: 'auto' }}>삭제</Button>
      <Button>취소</Button>
      <Button variant="primary">확인</Button>
    </div>
  ),
};
