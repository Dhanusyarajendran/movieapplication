import React from 'react';
// import Navbars from '../Components/Navbars/Navbars.jsx';
import './App.css'
import toprated from "./assets/toprated.png";
import popularicon from "./assets/popularicon.png";
import latesticon from "./assets/latesticon.png";
import Navbar from './Components/Navbar/Navbar.jsx';
import Movielist from './Components/Movielist/Movielist.jsx';

const Result = ({type, title, emoji}) =>{
  return (
    <>
   <Navbar />
   <Movielist type = "popular" title="Popular" emoji={popularicon}/>
   <Movielist type= "top_rated"  title="Toprated" emoji={toprated}/>
   <Movielist type= "upcoming" title="Upcoming" emoji={latesticon}/>
    </>
  );

}
export default Result;

