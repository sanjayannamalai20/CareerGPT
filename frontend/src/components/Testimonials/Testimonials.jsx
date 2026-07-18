import "./Testimonials.css";

import {
  FaStar,
  FaUserCircle,
} from "react-icons/fa";

function Testimonials() {

  const testimonials = [

    {
      name: "John Mathew",
      role: "Software Engineer",
      review:
        "CareerGPT completely transformed my resume. Within two weeks I received interview calls from three companies.",
    },

    {
      name: "Priya Sharma",
      role: "Frontend Developer",
      review:
        "The AI Interview Assistant helped me prepare confidently. I landed my dream job at a product-based company.",
    },

    {
      name: "Rahul Verma",
      role: "Java Developer",
      review:
        "The Career Roadmap feature clearly showed what skills I needed. It saved me months of confusion.",
    }

  ];

  return (

    <section className="testimonials">

      <h2>What Our Users Say</h2>

      <p className="testimonial-subtitle">
        Trusted by thousands of professionals worldwide.
      </p>

      <div className="testimonial-container">

        {testimonials.map((user,index)=>(

          <div className="testimonial-card" key={index}>

            <div className="profile">

              <FaUserCircle className="profile-icon"/>

              <div>

                <h3>{user.name}</h3>

                <span>{user.role}</span>

              </div>

            </div>

            <div className="stars">

              <FaStar/>
              <FaStar/>
              <FaStar/>
              <FaStar/>
              <FaStar/>

            </div>

            <p>{user.review}</p>

          </div>

        ))}

      </div>

    </section>

  );

}

export default Testimonials;