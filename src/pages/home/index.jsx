import { useContext, useEffect, useState } from "react";
import { GlobalContext } from "../../context";
import RecipeItem from "../../Components/RecipeItem";
import "./index.css";
export default function Home() {
  const [animate, setAnimate] = useState(false);
  const { data, error, isLoading, first, currentPage, setCurrentPage } =
    useContext(GlobalContext);
  const [pagesCount, setPagesCount] = useState(0);

  const [currentSetOfData, setCurrentSetOfData] = useState([]);
  const PAGE_SIZE = 12;

  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, []);

  function handleClick(page) {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  console.log("curPage: ", currentPage);
  useEffect(() => {
    if (data?.data?.recipes.length > 0) {
      console.log("data:   ", data);
      setPagesCount(Math.ceil(data.data.recipes.length / PAGE_SIZE));
      setCurrentSetOfData(
        data.data.recipes.slice(
          currentPage * PAGE_SIZE,
          currentPage * PAGE_SIZE + PAGE_SIZE,
        ),
      );
    } else {
      setCurrentSetOfData([]);
      setPagesCount(0);
    }
  }, [data, currentPage]);

  console.log(currentPage);
  console.log("page:", pagesCount);

  return (
    <>
      {isLoading ? (
        <div>Loading</div>
      ) : error ? (
        <p className="lg:text-4xl text-xl text-center text-black font-extrabold">
          {error}
        </p>
      ) : (
        <div className="wrapper-recipe">
          {currentSetOfData?.length > 1 ? (
            <p className="page_data">
              Найдено {data.data.recipes.length} элементов. Страница{" "}
              {currentPage + 1}: {currentPage * PAGE_SIZE + 1}-
              {currentPage + 1 == pagesCount
                ? data.data.recipes.length
                : currentPage * PAGE_SIZE + PAGE_SIZE}
            </p>
          ) : null}
          <div className="py-8 container mx-auto flex  flex-wrap justify-center gap-10">
            {currentSetOfData?.length > 0 ? (
              currentSetOfData.map((item, index) => (
                <RecipeItem
                  item={item}
                  key={item.id}
                  index={index}
                  animate={animate}
                />
              ))
            ) : first ? (
              <p className="lg:text-4xl text-xl text-center text-black font-extrabold">
                Введите первый запрос
              </p>
            ) : (
              <p className="lg:text-4xl text-xl text-center text-black font-extrabold">
                Ничего не найдено
              </p>
            )}
          </div>
          <div className="pagination_container">
            {pagesCount > 1
              ? Array.from({ length: pagesCount }).map((_, index) => (
                  <button
                    className={`inline-flex items-center border justify-center border-none align-middle select-none font-sans font-medium text-center transition-all duration-300 ease-in disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed data-[shape=pill]:rounded-full data-[width=full]:w-full focus:shadow-none text-sm rounded-md py-2 px-4 shadow-sm hover:shadow-md bg-black  hover:bg-slate-700 hover:border-slate-700 text-white ${index == currentPage ? "isActive" : null}`}
                    onClick={() => handleClick(index)}
                  >
                    {index + 1}
                  </button>
                ))
              : null}
          </div>
        </div>
      )}
    </>
  );
}
