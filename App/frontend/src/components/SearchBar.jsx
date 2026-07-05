function SearchBar({
  search,
  setSearch,
}) {


  return (

    <div>


      <label>
        Search
      </label>



      <input

        className="theme-input"

        type="text"

        placeholder="Search by company or role..."

        value={search}

        onChange={(event) =>
          setSearch(event.target.value)
        }

      />


    </div>

  );

}


export default SearchBar;