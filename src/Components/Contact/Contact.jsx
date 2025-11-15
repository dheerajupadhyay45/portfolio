import React, { useState } from 'react';
import './Contact.css';
import theme_pattern from '../../assets/theme_pattern.svg';
import mail_icon from '../../assets/mail_icon.svg';
import location_icon from '../../assets/location_icon.svg';
import call_icon from '../../assets/call_icon.svg';
import instagram_icon from '../../assets/instagram.jpeg';
import github_icon from '../../assets/github.jpeg';
import facebook_icon from '../../assets/facebook.jpeg';
import linkedin_icon from '../../assets/linkedIn.png';

const Contact = () => {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const onSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setSuccess(false);
        
        const formData = new FormData(event.target);
        formData.append("access_key", "1b8aba8a-8bba-4b4c-ae06-11c72e287a89");
        
        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);
        
        try {
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: json
            }).then((res) => res.json());
            
            if (res.success) {
                setSuccess(true);
            }
        } catch (error) {
            console.error("Form submission error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div id="contact" className="contact">
            <div className="contact-title">
                <h1>Get in touch</h1>
                <img src={theme_pattern} alt="Theme Pattern" />
            </div>
            <div className="contact-section">
                <div className="contact-left">
                    <h1>Let's talk</h1>
                    <p>
                        I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Whether you are a startup looking to create innovative solutions, a company aiming to expand your team, or a fellow developer wanting to collaborate, feel free to reach out. Let's connect and explore how we can work together to achieve great results!
                    </p>
                    <div className="contact-details">
                        <div className="contact-detail">
                            <img src={mail_icon} alt="Mail Icon" /><p>nanditsharma063@gmail.com</p>
                        </div>
                        <div className="contact-detail">
                            <img src={call_icon} alt="Call Icon" /><p>(+91)-8171923047, 9627359607</p>
                        </div>
                        <div className="contact-detail">
                            <img src={location_icon} alt="Location Icon" /><p>Rampur, Uttar Pradesh, India</p>
                        </div>
                    </div>
                </div>
                <form onSubmit={onSubmit} className="contact-right">
                    <label htmlFor="name">Your Name</label>
                    <input type="text" placeholder="Enter your name" name="name" id="name" required />
                    <label htmlFor="email">Your Email</label>
                    <input type="email" placeholder="Enter your email" name="email" id="email" required />
                    <label htmlFor="message">Write your message</label>
                    <textarea name="message" rows="8" placeholder="Enter your message" id="message" required></textarea>
                    <button type="submit" className="contact-submit" disabled={loading}>
                        {loading ? "Submitting..." : "Submit"}
                    </button>
                    {success && <p>Thank you for contacting me <br /> I will get back to you soon.</p>}
                </form>
            </div>
            <div className="contact-social">
                <div className="social-icons">
                    <a href="https://www.facebook.com/nandit.sharma.399" target="_blank" rel="noopener noreferrer"><img src={facebook_icon} alt="Facebook" /></a>
                </div>
                <div className="social-icons">
                    <a href="https://www.linkedin.com/in/nandit-sharma-9a0174203/" target="_blank" rel="noopener noreferrer"><img src={linkedin_icon} alt="LinkedIn" /></a>
                </div>
                <div className="social-icons">
                    <a href="https://www.instagram.com/nanditsharma063?igsh=OHZjenBvbTZ4aTN4" target="_blank" rel="noopener noreferrer"><img src={instagram_icon} alt="Instagram" /></a>
                </div>
                <div className="social-icons">
                    <a href="https://github.com/nandit9893" target="_blank" rel="noopener noreferrer"><img src={github_icon} alt="GitHub" /></a>
                </div>
            </div>
        </div>
    );
}

export default Contact;
