import { useId } from 'react';
import css from './SearchBox.module.css';

export default function SearchBox({ value, onChange }) {
  const searchId = useId();

  return (
    <div className={css.search}>
      <label htmlFor={searchId}>Find contacts by name</label>
      <input
        type="search"
        id={searchId}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search contacts"
        autoComplete="off"
      />
    </div>
  );
}
