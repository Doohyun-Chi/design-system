import { useEffect, useId, useRef, useSyncExternalStore } from 'react';
import { createRoot } from 'react-dom/client';
import { Button } from '../Button/Button.tsx';
import './dialogs.css';

/**
 * Replacements for `window.alert` and `window.confirm` that match the design system.
 *
 * They take the same arguments and give the same answers as the standard functions, but return a Promise instead
 * of blocking the page: `await alert(msg)` and `if (await confirm(msg))`. The UI mounts itself into
 * `document.body` on first use, so they can be called from anywhere, including outside React.
 */

export interface AlertOptions {
  /** Text of the button that dismisses the alert. Defaults to `확인`. */
  okLabel?: string;
}

export interface ConfirmOptions {
  /** Defaults to `확인`. */
  okLabel?: string;
  /** Defaults to `취소`. */
  cancelLabel?: string;
  /** Show OK as a destructive action, e.g. for deleting. */
  danger?: boolean;
}

interface AlertItem extends Required<AlertOptions> {
  id: number;
  message: string;
  resolve: () => void;
}

interface ConfirmItem extends Required<ConfirmOptions> {
  id: number;
  message: string;
  resolve: (ok: boolean) => void;
}

interface State {
  alerts: readonly AlertItem[];
  confirms: readonly ConfirmItem[];
}

let state: State = { alerts: [], confirms: [] };
let nextId = 1;
const listeners = new Set<() => void>();

function setState(next: State) {
  state = next;
  listeners.forEach((l) => l());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const getState = () => state;

/** Like the standard functions: a missing message is empty, anything else is converted to a string. */
const toMessage = (message: unknown) => (message === undefined ? '' : String(message));

const hasDom = () => typeof document !== 'undefined';

let mounted = false;
function ensureHost() {
  if (mounted) return;
  mounted = true;
  const el = document.createElement('div');
  el.className = 'ds-dialog-host';
  document.body.appendChild(el);
  createRoot(el).render(<DialogHost />);
}

/**
 * Show a message at the bottom of the window until the user dismisses it. Alerts that are not dismissed yet stack
 * up, the newest at the bottom. Resolves when this alert is dismissed.
 */
export function alert(message?: unknown, options: AlertOptions = {}): Promise<void> {
  if (!hasDom()) return Promise.resolve();
  ensureHost();
  return new Promise((resolve) => {
    const item: AlertItem = { id: nextId++, message: toMessage(message), okLabel: options.okLabel ?? '확인', resolve };
    setState({ ...state, alerts: [...state.alerts, item] });
  });
}

/**
 * Ask a question in a modal dialog in the center of the window. Resolves `true` for OK and `false` for Cancel or
 * Escape, like the standard `confirm`. OK has focus, so Enter accepts. Several calls are shown one after another.
 */
export function confirm(message?: unknown, options: ConfirmOptions = {}): Promise<boolean> {
  if (!hasDom()) return Promise.resolve(false);
  ensureHost();
  return new Promise((resolve) => {
    const item: ConfirmItem = {
      id: nextId++,
      message: toMessage(message),
      okLabel: options.okLabel ?? '확인',
      cancelLabel: options.cancelLabel ?? '취소',
      danger: options.danger ?? false,
      resolve,
    };
    setState({ ...state, confirms: [...state.confirms, item] });
  });
}

function dismissAlert(item: AlertItem) {
  setState({ ...state, alerts: state.alerts.filter((a) => a !== item) });
  item.resolve();
}

function settleConfirm(item: ConfirmItem, ok: boolean) {
  setState({ ...state, confirms: state.confirms.filter((c) => c !== item) });
  item.resolve(ok);
}

function DialogHost() {
  const { alerts, confirms } = useSyncExternalStore(subscribe, getState, getState);
  const current = confirms[0];
  return (
    <>
      {alerts.length > 0 && (
        <div className="ds-alerts">
          {alerts.map((item) => (
            <AlertNotice key={item.id} item={item} />
          ))}
        </div>
      )}
      {current && <ConfirmDialog key={current.id} item={current} />}
    </>
  );
}

function AlertNotice({ item }: { item: AlertItem }) {
  return (
    <div className="ds-alert">
      <p className="ds-alert__message" role="alert">
        {item.message}
      </p>
      <Button size="sm" onClick={() => dismissAlert(item)}>
        {item.okLabel}
      </Button>
    </div>
  );
}

function ConfirmDialog({ item }: { item: ConfirmItem }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const ok = useRef<HTMLButtonElement>(null);
  const messageId = useId();

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    // showModal makes the rest of the page inert and traps focus, like the native dialog.
    if (!el.open) el.showModal();
    ok.current?.focus();
    return () => {
      if (el.open) el.close();
    };
  }, []);

  // close() first, so the browser returns focus to where it was before the dialog opened.
  const answer = (result: boolean) => {
    dialog.current?.close();
    settleConfirm(item, result);
  };

  return (
    <dialog
      ref={dialog}
      className="ds-confirm"
      aria-labelledby={messageId}
      onCancel={(e) => {
        // Escape: answer Cancel instead of just closing.
        e.preventDefault();
        answer(false);
      }}
    >
      <p id={messageId} className="ds-confirm__message">
        {item.message}
      </p>
      <div className="ds-confirm__actions">
        <Button onClick={() => answer(false)}>{item.cancelLabel}</Button>
        <Button ref={ok} variant={item.danger ? 'danger' : 'primary'} onClick={() => answer(true)}>
          {item.okLabel}
        </Button>
      </div>
    </dialog>
  );
}
