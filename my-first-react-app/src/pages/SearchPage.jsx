import { useSearchParams } from "react-router-dom";

function SearchPage(){
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get('q');
    const page = searchParams.get('page') || 1;

    const handleSearch = (term) => {
        searchParams({q: term, page: 1});
    };

    return (
        <div>
            <input 
                value={query || ''} 
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="search..."
            />
            <p>Searching for: {query || 'Nothing' }</p>
            <p>Page: {page}</p>
            <button onClick={() => setSearchParams({q: query, page: Number(page+1)})}>Next Page</button>
        </div>
    )
}