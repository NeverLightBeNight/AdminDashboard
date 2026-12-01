import type { ChangeEvent } from "react";

interface ISearchProps {
  inputFc: (e: ChangeEvent<HTMLInputElement>) => void;
}

const Search = ({ inputFc }: ISearchProps) => (
  <input
    type="search"
    placeholder="Поиск по имени или телефону..."
    className="dashboard__search--input"
    onChange={inputFc}
  />
);

export default Search;