import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import '../styles/Contact.css';

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState('');

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    // Replace these with your actual EmailJS keys
    // Service ID: Provided by you
    const SERVICE_ID = 'service_h0qi21a';
    
    // Template ID: Provided by you
    const TEMPLATE_ID = 'template_kn5jqpr';
    
    // Public Key: Provided by you
    const PUBLIC_KEY = 'OUQuCTlkT_A8yGiTd';

    // Validation check removed as keys are now populated

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then((result) => {
          console.log(result.text);
          setStatus('success');
          form.current.reset();
      }, (error) => {
          console.log(error.text);
          setStatus('error');
      });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-container">
          <div className="contact-info">
            <h3>Let's Connect</h3>
            <p>I'm currently looking for internships and opportunities to collaborate on web development and DevOps projects.</p>
            
            <div className="info-item">
              <span className="icon">📧</span>
              <a href="mailto:madhumitharamkumarr@gmail.com">madhumitharamkumarr@gmail.com</a>
            </div>
            
            <div className="info-item">
              <span className="icon">📱</span>
              <a href="tel:9092858320">9092858320</a>
            </div>
            
            <div className="social-links">
              <a href="https://www.linkedin.com/in/madhumitha-ramkumar" target="_blank" rel="noopener noreferrer" className="social-btn linkedin">LinkedIn</a>
              <a href="https://github.com/Madhumitharamkumarr" target="_blank" rel="noopener noreferrer" className="social-btn github">GitHub</a>
            </div>
          </div>
          
          <div className="contact-form-wrapper">
            <form ref={form} onSubmit={sendEmail} className="contact-form">
              <div className="form-group">
                <input type="text" name="user_name" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="email" name="user_email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <input type="text" name="subject" placeholder="Subject" required />
              </div>
              <div className="form-group">
                <textarea name="message" placeholder="Your Message" rows="5" required></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
              
              {status === 'success' && <p className="status-msg success">Message sent successfully!</p>}
              {status === 'error' && <p className="status-msg error">Failed to send message. Please try again.</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
