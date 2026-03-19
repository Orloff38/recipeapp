import { useContext } from "react";
import { GlobalContext } from "../../context";
import RecipeItem from "../../Components/RecipeItem";
export default function Favorites() {
  const { favorites } = useContext(GlobalContext);

  console.log(favorites);
  return (
    <>
      <div className="py-8 container mx-auto flex  flex-wrap justify-center gap-10">
        {favorites?.length > 0 ? (
          favorites.map((item, index) => (
            <RecipeItem
              item={item}
              key={item.id}
              index={index}
              animate={true}
            />
          ))
        ) : (
          <p className="lg:text-4xl text-xl text-center text-black font-extrabold">
            Пусто
          </p>
        )}
      </div>
    </>
  );
}
