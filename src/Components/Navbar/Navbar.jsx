import React from "react";
import movielogo from '../../assets/movielogo.png';
import '../../Components/Navbar/Navbar.css';
import toprated from '../../assets/toprated.png';
import popularicon from '../../assets/popularicon.png';
import latesticon from '../../assets/latesticon.png';
import Darklight from '../../Components/Darklight/Darklight.jsx';



const Navbar = () =>{
    return(
        <>
<div className="header">
        <nav className="navbar-nav">
            <div className="navbar-logo">
                <img src={movielogo} width={"20%"} alt="movie-logo"></img>
            </div>

            
            <div className="navbar-links">
                <Darklight />
                 <a href='#popular'><span>Popular</span><img src={popularicon} width={36} alt="popular-icon"/></a>
                  <a href='#top_rated'><span>Top Rated</span><img src={toprated} width={42} alt="toprated-icon"/> </a>
                  <a href='#upcoming'><span>Up Comming</span><img src={latesticon} width={55} alt="latest-icon"/></a>
            </div>

        </nav>

    
        </div>
         <div className="border_underline">
      
        </div>
        
        </>
    );
}

export default Navbar;