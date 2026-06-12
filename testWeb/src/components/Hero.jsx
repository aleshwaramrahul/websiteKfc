import React from "react";
import swiggy from "../images/swiggy.webp"
import zomato from "../images/zomato.webp"
import kfc from "../images/kfc_png.webp"


const Hero = () =>{
  return(
    <div className="hero">
      <div className="left">
        <span className="title">TASTE THE BEST KFC CHICKEN.</span>
        <p>react js tutorial in telugu, react js beginner project in telugu, react js website in telugu, react components in telugu, react js for beginners in telugu, react navbar in telugu, react hero section in telugu, react jsx tutorial in telugu, react basics in telugu, react js explained in telugu, react js course in telugu, learn react js in telugu, react js step by step in telugu, react js simple project in telugu, react js reusable components in telugu, why react is best in telugu, react front end development in telugu, react js introduction in telugu, react js with vite in telugu, react app setup in telugu, react project tutorial in telugu, react website design in telugu, react js code reuse in telugu, react beginner website in telugu, react web development in telugu, react components explained in telugu, react project for beginners in telugu, react js full tutorial in telugu, react js for absolute beginners in telugu, react js 2025 tutorial in telugu, react simple website in telugu, react single page application in telugu, react js concept in telugu, react import export in telugu, react folder structure in telugu, react hero component in telugu, react js advantages in telugu, react developer guide in telugu, react js explained simply in telugu, react js full course in telugu, react props and components in telugu, react js learning in telugu, react coding tutorial in telugu, react js practice project in telugu, react website creation in telugu, react basics for beginners in telugu, react js in one video in telugu, react tutorial 2025 in telugu, react front end project in telugu, react js easy tutorial in telugu, react for web developers in telugu, react web app in telugu, react quick start in telugu, react js simplified in telugu, react programming in telugu, react js beginners guide in telugu, react website example in telugu, react js explained for beginners in telugu, react website tutorial in telugu, build website using react in telugu
         </p>
         <div className="btns">
          <button className="btn1">ORDER NOW</button>
          <button className="btn2">KFC CHICKEN</button>
         </div>
         <div>
          <span className="social">
            <span className="social-1">Also Availabe On</span>
            <div className="social-icons">
              <img src={swiggy} alt=""></img>
              <img src={zomato} alt=""></img>
            </div>
          </span>
         </div>
      </div>
      <div className="right">
        <img src={kfc} alt=""></img>
      </div>
      
    </div>
  )
}

export default Hero;