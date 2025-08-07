// src/components/Bloglist.js
import React from 'react';
//import './Bloglist.css';

const Bloglist = () => {
  const blogData = [
    {
      id: 1,
      title: "Subheading",
      content: "Body text for whatever you’d like to add more to the subheading.",
      image: "/images/blog1.jpg",
    },
    {
      id: 2,
      title: "Subheading",
      content: "Body text for whatever you’d like to expand on the main point.",
      image: "/images/blog2.jpg",
    },
    {
      id: 3,
      title: "Subheading",
      content: "Body text for whatever you’d like to share more.",
      image: "/images/blog3.jpg",
    },
  ];

  return (
    <div className="container my-5">
      {/*  Top Hero Image */}
      <div className="hero-image mb-5">
        <img
          src="/images/landing.jpg"
          alt="Landing Visual"
          className="img-fluid rounded"
        />
      </div>

      {/*  Recent Posts */}
      <h2 className="mb-4">Recent Post</h2>
      <div className="row">
        {blogData.map((blog) => (
          <div key={blog.id} className="col-md-4 mb-4">
            <div className="card h-100">
              <img src={blog.image} className="card-img-top" alt={blog.title} />
              <div className="card-body">
                <h5 className="card-title">{blog.title}</h5>
                <p className="card-text">{blog.content}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/*  Top Trending Section */}
      <h2 className="mt-5 mb-4">Top Trending</h2>
      <div className="row align-items-center">
        <div className="col-md-6">
          <h5>Subheading</h5>
          <p>Body text for whatever you’d like to expand on the main point.</p>
          <h5>Subheading</h5>
          <p>Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes.</p>
          <h5>Subheading</h5>
          <p>Body text for whatever you’d like to add more to the main point. It provides details, explanations, and context.</p>
        </div>
        <div className="col-md-6">
          <img
            src="/images/trending.jpg"
            alt="Trending Visual"
            className="img-fluid rounded shadow-sm"
          />
        </div>
      </div>
    </div>
  );
};

export default Bloglist;
