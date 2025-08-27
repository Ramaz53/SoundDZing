import React from 'react'
import "./Blogs.css";
import {bgElement2, thumbnail1, thumbnail2} from "../../assets"
const Blogs = () => {
  return (
 <section id="blog" className="pink">
  <div className="wrapper">
    <h2 className="light">Latest Posts</h2>
  <div className="content-container">
    <div className="post">
      <div className="tag">DAW</div>
      <a href="#">
        <img src= {bgElement2} alt="" />
      </a>
      <a href="#">
        <h3 className="post-title">
          How To Use Drum Machine in Logic Pro X
        </h3>
      </a>
          </div>

          <div className="post">
      <div className="tag">Mixing</div>
      <a href="#">
        <img src= {thumbnail1} alt="" />
      </a>
      <a href="#">
        <h3 className="post-title">
        How to Mix Guitars Effectively
        </h3>
      </a>
          </div>

          <div className="post">
      <div className="tag">Vox</div>
      <a href="#">
        <img src= {thumbnail2} alt="" />
      </a>
      <a href="#">
        <h3 className="post-title">
          The Real Power of Harmonies in Music Production
        </h3>
      </a>
          </div>
  </div>
  <div className="btn-container">
    <a href="#" className="all-posts-btn">
      All Posts
    </a>
  </div>
  </div>
 </section>
  )
}

export default Blogs