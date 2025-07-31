import "./SearchResultsList.scss";
import { SearchResult } from "./SearchResult";

export const SearchResultsList = ({ results, fetchProposals }) => {
  return (
    <div className="results-list">
      {results.map((result, id) => {
        return <SearchResult result={result} key={id} onSuccess={fetchProposals}/>;
      
      })}
    </div>
  );
};
