import React from 'react'
import '../Filterreusable/Filterreusable.css';

function Filterreusable({minFilter, handleFilter, ratings}) {
  return (
    <div className='movie_filter'>    
    
    {
        ratings.map(rate =>
            <li className ={minFilter === rate? "movie_filter_item active":"movie_filter_item"} 
            key={rate}
            onClick={()=>handleFilter(rate)}>{rate}+ star</li>
         )
    }

     {/* <li className={minFilter===8 ?"movie_filter_item active":"movie_filter_item"} onClick={()=>handleFilter(8)}>8+ star</li>
    <li className={minFilter===7.5 ? "movie_filter_item active":"movie_filter_item"} onClick={()=> handleFilter(7.5)}>7.5+ star</li>
      <li className={minFilter ===7 ?"movie_filter_item active" :"movie_filter_item"} onClick={()=> handleFilter(7)}>7+ star</li> */} 
    </div>
  )
}

export default Filterreusable  