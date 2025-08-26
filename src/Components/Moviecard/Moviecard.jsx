import React from 'react'
import TheMummy from '../../assets/TheMummy.png';
import toprated from '../../assets/toprated.png'
import '../../Components/Moviecard/Moviecard.css'


function Moviecard({movie}) {
  return (
    <div className='Moviecard' style={{ backgroundColor: "transparent" }} >
      <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt='Movie_image' width={230} height={350} />

      <div className='Movie_poster'>
         <h3 style={{ backgroundColor: "transparent", margin:"0px" }} >{movie.original_title}</h3>

         <div className="Movie_date_rate" style={{ backgroundColor: "transparent",}}>
       <div className='Movie_date' style={{ backgroundColor: "transparent",}} >
            <p style={{ backgroundColor: "transparent" ,margin:"0px"}}>{movie.release_date}</p>
            </div>
            <div className='Movie_rate' style={{ backgroundColor: "transparent", margin:"0px" }} >
            <p style={{ backgroundColor: "transparent", margin:"0px" }}>{movie.vote_average}<img src={toprated} width={40} style={{ backgroundColor: "transparent" }} /></p>
            </div>
    
    </div>
      <div className='Movie_Description' style={{ backgroundColor: "transparent" }}>
       <p style={{ backgroundColor: "transparent", margin:"0px" }}>{movie.overview.slice (0, 100) + "..."}</p>
      </div>


      </div>

      
    </div>

  )
}

export default Moviecard