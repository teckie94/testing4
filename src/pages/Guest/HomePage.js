import React, { useEffect, useState } from 'react';
import api from '../../api';

const HomePage = () => {
  const [reviews, setReviews] = useState([]);
  const [enquiry, setEnquiry] = useState({ name: '', email: '', message: '' });
  const [enquiryStatus, setEnquiryStatus] = useState(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await api.get('/public/reviews');
        setReviews(res.data.reviews || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchReviews();
  }, []);

  const handleChange = (e) => {
    setEnquiry({ ...enquiry, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnquiryStatus(null);
    try {
      await api.post('/public/enquiry', enquiry);
      setEnquiryStatus('Thank you! We will get back to you soon.');
      setEnquiry({ name: '', email: '', message: '' });
    } catch (err) {
      console.error(err);
      setEnquiryStatus('Something went wrong. Please try again later.');
    }
  };

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <h1>Automated Facial Recognition Attendance for Modern Campuses</h1>
          <p>
            OneAttendance helps schools automate attendance with secure facial recognition,
            real-time dashboards, and powerful reporting for administrators, lecturers, and students.
          </p>
          <div className="hero-actions">
            <a href="#pricing" className="btn-primary">View Pricing Plans</a>
            <a href="#contact" className="btn-secondary">Request a Demo</a>
          </div>
        </div>
        <div className="hero-panel">
          <h2>Key Highlights</h2>
          <ul>
            <li>Fast, secure check-in with facial recognition.</li>
            <li>Real-time attendance tracking and alerts.</li>
            <li>Analytics dashboard for attendance trends.</li>
            <li>Appeal workflow to handle exceptions fairly.</li>
          </ul>
        </div>
      </section>

      <section id="features" className="section">
        <h2>Features</h2>
        <div className="grid-3">
          <div className="card">
            <h3>Facial Recognition Attendance</h3>
            <p>Students can check in/out using secure facial recognition, with fallback options when cameras fail.</p>
          </div>
          <div className="card">
            <h3>Lecturer &amp; Admin Dashboards</h3>
            <p>Monitor attendance in real time, manage appeals, announcements, and replacement lecturers.</p>
          </div>
          <div className="card">
            <h3>Student Self-Service Portal</h3>
            <p>Students can view their timetable, attendance history, announcements, and submit appeals.</p>
          </div>
        </div>
      </section>

      <section id="pricing" className="section section-alt">
        <h2>Pricing Plans</h2>
        <div className="grid-3">
          <div className="card">
            <h3>Starter</h3>
            <p>Perfect for small institutions piloting automated attendance.</p>
            <ul>
              <li>Up to 500 active students</li>
              <li>Basic analytics</li>
              <li>Email support</li>
            </ul>
          </div>
          <div className="card card-highlight">
            <h3>Professional</h3>
            <p>Best for campuses that require full-featured attendance with facial recognition.</p>
            <ul>
              <li>Up to 5,000 active students</li>
              <li>Advanced analytics dashboard</li>
              <li>Priority support</li>
            </ul>
          </div>
          <div className="card">
            <h3>Enterprise</h3>
            <p>For large universities with custom integration requirements.</p>
            <ul>
              <li>Unlimited students</li>
              <li>Custom SLAs &amp; onboarding</li>
              <li>Dedicated success manager</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="reviews" className="section">
        <h2>Ratings &amp; Reviews</h2>
        <div className="reviews">
          {reviews.length === 0 && <p>No reviews yet. Be the first to deploy OneAttendance!</p>}
          {reviews.map((r) => (
            <article key={r.id} className="card review-card">
              <h3>{r.reviewer_name}</h3>
              <p className="rating">Rating: {r.rating}/5</p>
              <p>{r.comment}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="section section-alt">
        <h2>FAQ</h2>
        <div className="faq">
          <details>
            <summary>Is facial recognition mandatory for all students?</summary>
            <p>No. OneAttendance supports alternative check-in options such as manual check-in via button.</p>
          </details>
          <details>
            <summary>Which browsers and devices are supported?</summary>
            <p>Any modern browser with camera support for facial recognition. Fallback options are available when cameras fail.</p>
          </details>
          <details>
            <summary>Can we integrate with our existing student information system?</summary>
            <p>Yes. Our APIs make it easy to sync users, classes, and modules from your existing systems.</p>
          </details>
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact &amp; Enquiry</h2>
        <p>Have questions that the FAQ does not answer? Send us an enquiry and our team will reach out.</p>
        <form className="form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" value={enquiry.name} onChange={handleChange} required />
          </label>
          <label>
            Email
            <input name="email" type="email" value={enquiry.email} onChange={handleChange} required />
          </label>
          <label>
            Message
            <textarea name="message" rows="4" value={enquiry.message} onChange={handleChange} required />
          </label>
          <button type="submit" className="btn-primary">Submit Enquiry</button>
          {enquiryStatus && <p className="status">{enquiryStatus}</p>}
        </form>
      </section>
    </main>
  );
};

export default HomePage;
