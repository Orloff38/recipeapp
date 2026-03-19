import { useContext, useEffect, useState } from "react";
import { GlobalContext } from "../../context";
import { useParams } from "react-router-dom";
import starIcon from '../../assets/star.svg'
import fullstarIcon from '../../assets/star-filled.svg'
export default function Detail() {

  const { setRecipeDatailsData, recipeDetailsData, handleAddToFavorites, favorites} = useContext(GlobalContext);
  const { id } = useParams();
  const [inFavorites, setInFavorites] = useState(false)
  const [error, setError] = useState(null)

    async function getDetails(id) {
      try{
        setError(null)
        const response = await fetch(`https://forkify-api.jonas.io/api/v2/recipes/${id}`)
        if (!response.ok){
          throw new Error ('Произошла ошибка')
        }
        const result = await response.json()
        setRecipeDatailsData(result)
      } catch(e){
        setError(e.message)
      }
    }

   
      useEffect(()=>{
        setInFavorites(Boolean(favorites.find(item=>item.id===id)))
      }, [favorites] )
    
   

    useEffect(()=>{
        getDetails(id);
    }, [])



 
  console.log(recipeDetailsData);
  return <>
  {error ?  <p className="lg:text-4xl text-xl text-center text-black font-extrabold">
          {error}
        </p> :
  <div className="container mx-auto py-10 grid grid-cols-1 lg:grid-cols-2 gap-10 wrapper">
    <div className='row-start-2 lg:row-start-auto'  >
<div className="h96 overflow-hidden rounded-xl group">
    <img src={recipeDetailsData?.data?.recipe?.image_url} alt="" className="w-full h-full object-cover block group-hover:scale-105 duration-300"/>
</div>
    </div>
<div className="flex flex-col gap-3">
<span className="text-sm text-cyan-700 font-medium">{recipeDetailsData?.data?.recipe?.publisher}</span>
  <h3 className="font-bold text-2xl truncate text-black">{recipeDetailsData?.data?.recipe?.title}</h3>
  <div >
<button className="p-3 px-8 rounded-lg tetx-sm uppercase font-medium tracking-wider mt-3 inline-flex gap-3 shadow-md bg-black text-white"
onClick={ ()=>handleAddToFavorites(recipeDetailsData?.data?.recipe)}
>{inFavorites ? 'Remove from favorites' : 'Add to favorites'}<img src={inFavorites ? starIcon : fullstarIcon} alt="" />


</button>
  </div>
  <div>
    <span className="text-2xl font-semibold text-black">Ingredients:</span>
    <ul className="flext flex-col gap-5">
      {recipeDetailsData?.data?.recipe?.ingredients.map(i=><li className="text-2xl font-semibold text-black">{`${i.quantity ? i.quantity : ''} ${i.unit ? i.unit : ''} ${i?.description}`}</li>)}
    </ul>
  </div>
</div>
  </div>}

  </>
  
  
  
}
