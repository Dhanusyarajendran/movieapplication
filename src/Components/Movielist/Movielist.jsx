import React, { useEffect, useState } from "react";
import popularicon from '../../assets/popularicon.png';
import '../../Components/Movielist/Movielist.css';
import Moviecard  from "../Moviecard/Moviecard.jsx";
import Filterreusable  from "../Filterreusable/Filterreusable.jsx";




const Movielist = ({type, title, emoji}) =>{

  const [movies, setMovies]=useState([]);

  const [storeMovies, setStoreMovies] = useState([]);/*used for store the movies*/ 
  const [minFilter, setMinFilter]=useState(0);
  const [sort, setSort] = useState({
   by : "default",
   order : "asc",
});

useEffect(() =>{
  if(sort.by !== "default"){
    const storeAnswer = storeMovies.sort((a, b) =>{
       if(sort.by === "release_date"){
      return sort.order === "asc" ? new Date (a[sort.by]) - new Date (b[sort.by]): new Date (b[sort.by]) - new Date (a[sort.by])
       }
       else{
        return sort.order === "asc" ? a[sort.by]-b[sort.by] : b[sort.by]-a[sort.by]
       }
      }
    ); 

    setStoreMovies([...storeAnswer])
   
  }
}, [sort])



  // fetching method 1 :  
  // useEffect(() =>{
  //   fetch("https://api.themoviedb.org/3/movie/popular?api_key=fb048c370b24f0ce45b6084dccaa4a3e")
  //   .then(res => res.json()).then((data) => console.log(data));
  // }, [])


 // fetching method 2 : 
  useEffect(() =>{
      MovieFetch();
  }, [])

  const MovieFetch = async () =>{
    const response = await fetch(`https://api.themoviedb.org/3/movie/${type}?api_key=fb048c370b24f0ce45b6084dccaa4a3e`)
    const data = await response.json();
    setMovies(data.results);
    setStoreMovies(data.results);
  } 



  const handleFilter = rate =>{ 

     if(rate === minFilter)
     {
       setMinFilter(0);
       setStoreMovies(movies);
     }

     else{
         setMinFilter(rate)
         const filtered= movies.filter((movie) => movie.vote_average >=rate)
          setStoreMovies(filtered);
     }
      
  };


const handleSort = (e) => {
  const { name, value } = e.target;
  setSort(prev => ({ ...prev, [name]: value }));
};

console.log(sort);



    return(
  <div>
  <section className="movie_list" id={type}>
    <header className="movielist_header" >
      <h2>{title}<img src={emoji} width={30} alt={`${emoji} icon`}/></h2>
    </header>




    <div className="movie_list_filter">
     
     <ul className="movie_filter">
      <Filterreusable minFilter={minFilter} 
      handleFilter={handleFilter}
      ratings = {[8,7,7.5]}/>
     </ul>


     <select name="by" className="movie_sorting" onChange={handleSort} value={sort.by}>
      <option value ="default" >SortBy</option>
      <option value="release_date">Date</option>
      <option value = "vote_average">Rating</option>
     </select>


     <select name="order" className="movie_sorting" onChange={handleSort} value={sort.order}>
      <option value="asc" >Ascending</option>
      <option value="desc">Decending</option>
     </select>

   
      
    </div>
    
  
   </section>

   <div className="Movie_cards">
    
    {storeMovies.map (movie => <Moviecard key={movie.id} movie={movie}/>)}
   </div>
  
   </div>

    );
}
export default Movielist;