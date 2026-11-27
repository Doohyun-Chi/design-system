import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconCheck, IconCopy, IconSearch } from '@tabler/icons-react';
import { Field, FieldRow } from './Field.tsx';
import { TextInput } from '../TextInput/TextInput.tsx';
import { TextArea } from '../TextArea/TextArea.tsx';
import { Select } from '../Select/Select.tsx';
import { Checkbox } from '../Checkbox/Checkbox.tsx';
import { Button, IconButton } from '../Button/Button.tsx';

const meta = {
  title: 'Components/Inputs',
  component: TextInput,
  subcomponents: { Field, FieldRow, TextArea, Select, Checkbox },
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { placeholder: 'Search', size: 'md', disabled: false, readOnly: false, mono: false },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md'] } },
  decorators: [(Story) => <div style={{ maxWidth: 480 }}><Story /></div>],
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { args: { 'aria-label': 'Playground' } };

export const States: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <TextInput aria-label="default" placeholder="기본" />
      <TextInput aria-label="filled" defaultValue="입력된 값" />
      <TextInput aria-label="read only" readOnly mono defaultValue="mcp_8f3a…c21e" />
      <TextInput aria-label="invalid" aria-invalid defaultValue="잘못된 값" />
      <TextInput aria-label="disabled" disabled defaultValue="비활성" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <TextInput size="sm" type="search" placeholder="Search" aria-label="Search" style={{ width: '10em' }} />
      <TextInput size="md" placeholder="md" aria-label="md" />
    </div>
  ),
};

export const Fields: Story = {
  name: 'Field: label, hint, error',
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <Field label="닉네임" hint="블로그에서 사용할 닉네임입니다.">
        <TextInput maxLength={30} defaultValue="chidoo" />
      </Field>
      <Field label="Slug" error="이미 사용 중인 slug입니다.">
        <TextInput mono defaultValue="about" />
      </Field>
      <Field label="개인 설명 페이지" hint="/post/about">
        <FieldRow>
          <TextInput aria-label="개인 설명 페이지 표시 문구" placeholder="표시 문구" defaultValue="나의 꿈" />
          <TextInput aria-label="개인 설명 페이지 slug" placeholder="slug" mono defaultValue="about" />
        </FieldRow>
      </Field>
      <Field label="MCP 조회키">
        <FieldRow>
          <TextInput readOnly mono defaultValue="mcp_8f3a9b0e4d1c21e" />
          <IconButton icon={IconCopy} label="복사" />
          <Button>Revoke</Button>
        </FieldRow>
      </Field>
    </div>
  ),
};

export const TextAreas: Story = {
  render: () => (
    <Field label="인사이트" hint="최대 2000자">
      <TextArea rows={5} placeholder="책에 대한 생각을 자유롭게 적어 주세요." />
    </Field>
  ),
};

export const Selects: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <Select aria-label="연도" defaultValue="All" style={{ width: 'auto' }}>
        {['All', '2026', '2025', '2024'].map((y) => <option key={y}>{y}</option>)}
      </Select>
      <Field label="카테고리">
        <Select defaultValue="">
          <option value="" disabled>선택하세요</option>
          <option>개발</option>
          <option>독서</option>
        </Select>
      </Field>
    </div>
  ),
};

export const Checkboxes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
      <TextInput type="date" aria-label="읽기 시작한 날짜" defaultValue="2026-11-01" />
      <TextInput type="date" aria-label="완료일" defaultValue="2026-11-27" />
      <Checkbox label="완료" defaultChecked />
      <Checkbox label="비활성" disabled />
    </div>
  ),
};

export const SearchBar: Story = {
  name: 'Example: search input with icon button',
  render: () => (
    <form style={{ display: 'flex', gap: '0.5rem' }} onSubmit={(e) => e.preventDefault()}>
      <TextInput type="search" placeholder="Search" aria-label="Search" />
      <IconButton icon={IconSearch} label="검색" type="submit" />
      <IconButton icon={IconCheck} label="완료" variant="primary" />
    </form>
  ),
};
