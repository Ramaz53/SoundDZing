import React, { useState } from 'react'
import "./Topics.css";
import { img, img1, img2, img3, img4, bgElement2, group} from "../../../assets";
const Topics = () => {

    const[currentImage, setCurrentImage]= useState(false)
  return (
<section id="topics" className="black">
    <div className="wrapper">
        <h2>What will you learn?</h2>
        <div className="content-container">
            <ul className="topics-list">
                <li onMouseEnter={ ()=> setCurrentImage(img)}>What are frequencies?</li>
                 <li onMouseEnter={ ()=> setCurrentImage(img1)}>Using DAW</li>
                  <li onMouseEnter={ ()=> setCurrentImage(img2)}>Vocals Processing</li>
                   <li onMouseEnter={ ()=> setCurrentImage(img3)}>Mixing</li>
                    <li onMouseEnter={ ()=> setCurrentImage(img4)}>Mixing Console</li>
                     <li onMouseEnter={ ()=> setCurrentImage(bgElement2)}>Mastering</li>
            </ul>
            <div className="topic-image">
               <img src={currentImage} alt="" />
            </div>
        </div>
        <img src={group} className="bg-element-1" alt="" />
    </div>
</section>
  )
}

export default Topics