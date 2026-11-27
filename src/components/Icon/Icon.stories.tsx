import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconDeviceFloppy, IconRss, IconTrash } from '@tabler/icons-react';
import { Icon } from './Icon.tsx';

const meta = {
  title: 'Components/Icon',
  component: Icon,
  tags: ['autodocs'],
  args: { icon: IconDeviceFloppy, size: 'md' },
  argTypes: {
    icon: { control: false },
    size: { control: 'select', options: ['sm', 'md', 'lg', '2em', '5em'] },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const FollowsText: Story = {
  name: 'Follows text size and color',
  render: () => (
    <div style={{ display: 'grid', gap: 8 }}>
      <span style={{ fontSize: 12 }}><Icon icon={IconRss} /> 12px text</span>
      <span style={{ fontSize: 16 }}><Icon icon={IconRss} /> 16px text</span>
      <span style={{ fontSize: 24, color: 'var(--ds-color-danger-text)' }}><Icon icon={IconTrash} /> 24px danger text</span>
    </div>
  ),
};
