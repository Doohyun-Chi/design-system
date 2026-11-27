import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../cx.ts';
import './Code.css';

export interface CodeProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}

/** Inline code inside running text, e.g. a function name in a sentence. */
export function Code({ className, ...rest }: CodeProps) {
  return <code className={cx('ds-code', className)} {...rest} />;
}

export interface CodeBlockProps extends Omit<HTMLAttributes<HTMLPreElement>, 'children'> {
  /** Plain source text. Ignored when `html` is given. */
  children?: string;
  /**
   * Already-highlighted HTML with highlight.js classes (`hljs-keyword`, …), e.g. from
   * `hljs.highlight(code, { language }).value`. It is inserted as-is: pass only trusted output.
   */
  html?: string;
  /** Sets `language-{name}` on the <code>, as markdown renderers do. */
  language?: string;
}

/**
 * A block of code in D2Coding. Long lines scroll sideways. Brings its own syntax colors for
 * highlight.js output, which follow the light / dark theme.
 */
export function CodeBlock({ children, html, language, className, ...rest }: CodeBlockProps) {
  const codeClass = language ? `hljs language-${language}` : undefined;
  return (
    <pre className={cx('ds-code-block', className)} {...rest}>
      {html !== undefined ? (
        <code className={codeClass} dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <code className={codeClass}>{children}</code>
      )}
    </pre>
  );
}
