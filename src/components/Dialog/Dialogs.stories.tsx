import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { alert, confirm } from './dialogs.tsx';
import { Button } from '../Button/Button.tsx';

/**
 * `alert` and `confirm` replace `window.alert` and `window.confirm`. Same arguments, same answers, but they return
 * a Promise instead of blocking:
 *
 * ```ts
 * import { alert, confirm } from 'design-system';
 *
 * await alert('저장했습니다.');
 * if (await confirm('이 글을 삭제할까요?', { danger: true, okLabel: '삭제' })) remove();
 * ```
 *
 * - **alert** shows the message at the bottom of the window until 확인 is pressed. Alerts not dismissed yet stack up.
 * - **confirm** opens a modal dialog in the center. 확인 → `true`; 취소 or Escape → `false`. 확인 has focus, so Enter
 *   accepts. Calls made while one is open are shown one after another.
 */
const meta = {
  title: 'Components/Alert and Confirm',
  parameters: { layout: 'centered' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

let count = 0;

export const Alert: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <Button onClick={() => alert(`저장했습니다. (${++count})`)}>alert()</Button>
      <Button onClick={() => alert('여러 줄 메시지도\n그대로 보여 줍니다.')}>Multi-line</Button>
      <Button
        onClick={() => {
          alert('첫 번째 알림');
          alert('두 번째 알림');
          alert('세 번째 알림 — 확인하지 않은 알림은 쌓입니다.');
        }}
      >
        Three at once
      </Button>
    </div>
  ),
};

function ConfirmDemo() {
  const [answer, setAnswer] = useState<string>('—');
  const ask = async (danger: boolean) => {
    const ok = danger
      ? await confirm('이 글을 삭제할까요?\n삭제한 글은 되돌릴 수 없습니다.', { danger: true, okLabel: '삭제' })
      : await confirm('작성 중인 내용이 있습니다. 페이지를 떠날까요?');
    setAnswer(String(ok));
  };
  return (
    <div style={{ display: 'grid', gap: 12, justifyItems: 'center' }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button onClick={() => ask(false)}>confirm()</Button>
        <Button variant="danger" onClick={() => ask(true)}>
          Delete
        </Button>
      </div>
      <span>
        Result: <code>{answer}</code>
      </span>
    </div>
  );
}

export const Confirm: Story = {
  render: () => <ConfirmDemo />,
};
