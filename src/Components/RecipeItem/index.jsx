import { Link } from "react-router-dom"
import './index.css'

export default function RecipeItem({item, index, animate}){

    return(
       
         
          
           <div className={`flex flex-col w-80 overflow-hidden p-5 bg-white/75 shadow-xl gap-5 border-2 rounded-2xl border-white card ${animate ? "card--enter" : '' }`} style={{animationDelay: `${index*120}ms`}}>
           <div className="h-40 flex justify-center overflow-hidden items-center rounded-xl">
        <img src={item?.image_url} alt="recipe_item" className="block w-full" />
           </div>
           <span className="text-sm text-cyan-700 font-medium">{item?.publisher}</span>
           <h3 className="font-bold text-2xl truncate text-black">{item?.title}</h3>
          
     <Link to={`/recipe-item/${item?.id}`} className="text-sm p-3 mt-5 px-8 rounded-lg uppercase font-medium tracking-wider inline-block shadow-md bg-black text-white hover:bg-slate-700"> SHOW DETAILS
           </Link>
           </div>
     )     
}