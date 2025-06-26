import "./SearchResult.scss";

export const SearchResult = ({ result }) => {
  return (
    <div
      className="search-result"
      onClick={() =>
        alert(`You clicked on ${result.UserFirstname} ${result.UserLastname}`)
      }
    >
      <img
        src={result.UserImageURL}
        alt={`${result.UserFirstname} ${result.UserLastname}`}
        className="result-image"
      />
      <p>
        {result.UserFirstname} {result.UserLastname}
      </p>
      <p>Email: {result.UserEmail}</p>
      <p>Level: {result.UserLevel}</p>
      <p>Year: {result.UserYearName}</p>
    </div>
  );
};
