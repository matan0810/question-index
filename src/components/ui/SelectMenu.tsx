import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { usePopover } from '../../hooks/usePopover';
import { nextIndex } from '../../utils/listKeys';
import Icon from './Icon';

export interface MenuOption {
  value: string;
  label: string;
}

interface Props {
  /** What is chosen: names the button with the value, and the list. */
  label: string;
  value: string;
  options: readonly MenuOption[];
  choose: (value: string) => void;
  /** The button's look: a chip in the header, a field in a panel. */
  className: string;
  /** Shown before the value: an icon, and a word naming the choice. */
  prefix?: ReactNode;
  /** "end" opens toward the screen's middle from a button at the row's end; "stretch" is as
   * wide as its button. */
  align: 'end' | 'stretch';
}

// A choice from a short list, in the site's own look rather than the browser's: a button and
// a list under it. Arrows move along the list, Enter or a tap chooses, Escape or a tap
// elsewhere closes.
export default function SelectMenu(props: Props) {
  const { label, value, options, choose } = props;
  const { open, setOpen, root, button } = usePopover<HTMLDivElement>();
  const list = useRef<HTMLUListElement>(null);
  const id = useId();
  const current = options.find((o) => o.value === value) ?? options[0];

  // A button that wrapped to the start of its row (a long name, a phone) would push the list
  // off the screen: it then opens from the button's other side, before it is painted.
  const [flip, setFlip] = useState(false);
  useLayoutEffect(() => {
    const el = list.current;
    if (!open || !el || props.align !== 'end') return;
    const { left, right } = el.getBoundingClientRect();
    setFlip(left < 0 || right > document.documentElement.clientWidth);
    return () => setFlip(false);
  }, [open, props.align]);

  // The list opens on the choice it holds, so arrows start from there.
  useEffect(() => {
    if (open) list.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus();
  }, [open]);

  const pick = (v: string) => {
    choose(v);
    setOpen(false);
    button.current?.focus();
  };
  const onKey = (e: KeyboardEvent<HTMLUListElement>) => {
    const items = [...(list.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? [])];
    const at = items.findIndex((el) => el === document.activeElement);
    const to = nextIndex(e.key, at, items.length);
    if (to !== null) {
      e.preventDefault();
      items[to]?.focus();
    } else if (e.key === 'Tab') setOpen(false);
  };

  return (
    <div className="select-menu" ref={root}>
      <button
        ref={button}
        type="button"
        className={props.className}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`${label}: ${current?.label ?? ''}`}
        onClick={() => setOpen(!open)}
      >
        {props.prefix}
        <b>{current?.label}</b>
        <Icon name="chevronDown" size={13} className="select-menu-caret" />
      </button>
      {open && (
        <ul
          ref={list}
          id={id}
          role="listbox"
          aria-label={label}
          className={`select-menu-list is-${flip ? 'start' : props.align}`}
          onKeyDown={onKey}
        >
          {options.map((o) => (
            <li
              key={o.value}
              role="option"
              aria-selected={o.value === value}
              tabIndex={-1}
              onClick={() => pick(o.value)}
              onKeyDown={(e) => {
                if (e.key !== 'Enter' && e.key !== ' ') return;
                e.preventDefault();
                pick(o.value);
              }}
            >
              <span>{o.label}</span>
              {o.value === value && <Icon name="check" size={15} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
