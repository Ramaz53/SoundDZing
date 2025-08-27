import React from 'react'
import "./Termination.css";
import{rectangle, rectangle1, rectangle2} from "../../assets"
const Termination = () => {
  return (
  <section id="testimonials" className="dark-gray">
    <div className="wrapper">
      <h2>What our students say?</h2>
      <div className="content-container">
        <div className="testimonial">
          <img src={rectangle} alt="" />
          <div className="reviewer-details">
            <div className="name">Peter Adams</div>
            <div className="company-name">Google</div>
            <div className="review">
              This is great course.I got to learn a lot.
            </div>
          </div>
        </div>

         <div className="testimonial">
          <img src={rectangle1} alt="" />
          <div className="reviewer-details">
            <div className="name">Robert Fox</div>
            <div className="company-name">Instagram</div>
            <div className="review">
              I got to learn a lot about Music 
               Production with this course. Thanks ;)
            </div>
          </div>
        </div>

         <div className="testimonial">
          <img src={rectangle2} alt="" />
          <div className="reviewer-details">
            <div className="name">Emily Smith</div>
            <div className="company-name">Apple</div>
            <div className="review">
          Awesome! Great job!!
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  )
}

export default Termination