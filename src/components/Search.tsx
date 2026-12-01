import type { ChangeEvent } from "react";

interface Props {
  inputFc: (e: ChangeEvent<HTMLInputElement>) => void;
}

const Search = ({ inputFc }: Props) => {
  return (
    <input
      type="search"
      placeholder="Поиск по имени или телефону..."
      className="dashboard__search--input"
      onChange={inputFc}
    />
  );
};

export default Search;
