import img404 from '../../assets/404_img.png'
import './index.css'

export default function ErrorPage(){
    return <div className='error_container'>
    <div>

    <h1>ERROR 404</h1>
    <h2>The page is not found</h2>
    </div>
    <img src={img404} alt="" />
    </div>
}
