import { createContext, useEffect, useState } from "react";

export const GlobalContext = createContext(null);

export default function GlobalState({ children }) {
  const [searchParams, setSearchParams] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const [recipeDetailsData, setRecipeDatailsData] = useState(null);
  const [first, setFirst] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
const [favorites, setFavorites] = useState(
  () => JSON.parse(localStorage.getItem("favorite_dishes")) || [],
);


  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setError(null);
      setIsLoading(true);
      const response = await fetch(
        `https://forkify-api.jonas.io/api/v2/recipes?search=${searchParams}`,
      );
      if (!response.ok) {
        throw new Error("Error");
      }
      const result = await response.json();
      setData(result);
    } catch (e) {
      console.log(e);
      setError(e.message);
    } finally {
      setIsLoading(false);
      setFirst(false);
      setCurrentPage(0);
    }
  }

  function handleAddToFavorites(getCurrentItem) {
    let copyFav = [...favorites];
    const index = copyFav.findIndex((i) => i.id === getCurrentItem.id);
    if (index === -1) {
      copyFav = [...copyFav, getCurrentItem];
    } else {
      copyFav.splice(index, 1);
    }
    setFavorites(copyFav);
  }

  useEffect(() => {
    localStorage.setItem("favorite_dishes", JSON.stringify(favorites));
  }, [favorites]);

  return (
    <GlobalContext.Provider
      value={{
        searchParams,
        setSearchParams,
        handleSubmit,
        data,
        error,
        isLoading,
        setRecipeDatailsData,
        recipeDetailsData,
        first,
        currentPage,
        setCurrentPage,
        handleAddToFavorites,
        favorites,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}
