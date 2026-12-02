import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { BsCheck2, BsChevronDown } from "react-icons/bs";
import s from "./Dropdown.module.css";

export interface DropdownOption {
  value: string;
  label: string;
}

interface Props {
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  /** Text of the empty option ("All brands", "Any price"...) */
  placeholder: string;
  id?: string;
  ariaLabel?: string;
  className?: string;
}

/** Custom select: rounded dark list with green highlight, works with mouse and keyboard */
const Dropdown = ({ value, options, onChange, placeholder, id, ariaLabel, className = "" }: Props) => {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);

  const allOptions: DropdownOption[] = [{ value: "", label: placeholder }, ...options];
  const selectedIndex = Math.max(0, allOptions.findIndex((o) => o.value === value));
  const [active, setActive] = useState(selectedIndex);

  // Close on a click outside
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  // Keep the highlighted option visible while moving with the arrows
  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const openList = () => {
    setActive(selectedIndex);
    setOpen(true);
  };

  const choose = (index: number) => {
    onChange(allOptions[index].value);
    setOpen(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) openList();
        else setActive((i) => Math.min(i + 1, allOptions.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!open) openList();
        else setActive((i) => Math.max(i - 1, 0));
        break;
      case "Home":
        if (open) {
          e.preventDefault();
          setActive(0);
        }
        break;
      case "End":
        if (open) {
          e.preventDefault();
          setActive(allOptions.length - 1);
        }
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (open) choose(active);
        else openList();
        break;
      case "Escape":
      case "Tab":
        setOpen(false);
        break;
    }
  };

  return (
    <div ref={rootRef} className={`${s.root} ${open ? s.open : ""} ${className}`}>
      <button
        type="button"
        id={id}
        className={`${s.trigger} ${value ? s.hasValue : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={ariaLabel}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={handleKeyDown}
      >
        <span className={s.value}>{allOptions[selectedIndex].label}</span>
        <BsChevronDown className={s.chevron} aria-hidden="true" />
      </button>

      {open && (
        <ul ref={listRef} id={listId} role="listbox" className={s.list} tabIndex={-1}>
          {allOptions.map((option, index) => {
            const selected = index === selectedIndex;
            return (
              <li
                key={option.value || "all"}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={selected}
                className={`${s.option} ${index === active ? s.active : ""} ${
                  selected ? s.selected : ""
                } ${option.value === "" ? s.placeholder : ""}`}
                onMouseEnter={() => setActive(index)}
                onMouseDown={(e) => e.preventDefault()} // keep focus on the button
                onClick={() => choose(index)}
              >
                {option.label}
                {selected && <BsCheck2 className={s.check} aria-hidden="true" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
