import React, { useEffect, useState } from "react";
import '../../Components/Darklight/Darklight.css';

const Darklights = ()=>{
   const [darkmode, SetDarkmode]= useState(false);

//    useEffect(()=> {
//     if(darkmode)
//     {
//         document.body.style.setProperty("background-color", "orange", "important");
//         document.body.style.setProperty("color", "green", "important");

//     }
//     else 
//     {
//        document.body.style.setProperty("background-color", "orange", "important");
// document.body.style.setProperty("color", "green", "important");

//     }
//    }, [darkmode])


// useEffect(() => {
//   if (darkmode) {
//     document.body.classList.add("dark-mode");
//     document.body.classList.remove("light-mode");
//   } else {
//     document.body.classList.add("light-mode");
//     document.body.classList.remove("dark-mode");
//   }
// }, [darkmode]);



useEffect(() => {
  if (darkmode) {
    document.body.classList.add("light-mode");
    document.body.classList.remove("dark-mode");
  } else {
    document.body.classList.add("dark-mode");
    document.body.classList.remove("light-mode");
  }
}, [darkmode]);



   const handleChange = () =>{
      SetDarkmode(!darkmode)
   }


    return(

        <div className="dark_light">
            <input type = "checkbox" className="darklight_mode_input" id="darklight_mode_toggle" checked ={darkmode} onChange={handleChange}></input>

           <label className="darklight_mode_label" htmlFor="darklight_mode_toggle"></label>


        </div>
    );

}
export default Darklights;

