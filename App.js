import React from "react";
import "./App.css";

export default function App() {
  return (
    <div className="page">
      {/* Header */}
      <header className="header">
        <h1>Sushil Uniform</h1>
        <p>A BRAND OF SUSHIL GENERAL STORE .</p>
      </header>

      {/* Schools */}
      <section className="schools">
        <h2>Schools We Serve</h2>
        <ul>
          <li>D.C.M</li>
          <li>S.V.N</li>
          <li>G.M.P.</li>
          <li>K.P.S</li>
          <li>G.O.V.T.</li>
          <li>MORE COMING</li>
        </ul>
      </section>

      {/* Contact */}
      <section className="contact">
        <h2>Contact Us</h2>
        <p>📞 <a href="tel:+919416188193">+91 94161 88193</a> – Mr. Balli</p>
        <p>📞 <a href="tel:+918950573655">+91 89505 73655</a> – Mr. Bunty</p>
        <p>📞 <a href="tel:+917404447080">+91 74044 47080</a> – Mr. Golu</p>
        <p>📞 <a href="tel:+919996614504">+91 99966 14504</a> – Mr. Chatan</p>
      </section>

      {/* Map */}
      <section className="map">
        <h2>Our Location</h2>
        <iframe
          title="map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.502900911501!2d76.833464!3d30.372295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fffa3f2a7f3e5%3A0x5b6e546b929c6ef!2sMain%20Bazar%2C%20Babyal%2C%20Ambala%20Cantt%2C%20Haryana!5e0!3m2!1sen!2sin!4v1691309344427"
          width="100%"
          height="250"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </section>

      {/* Questions & Additional Contact */}
      <section className="faq">
        <h2>Have Questions? Reach Out!</h2>
        <p>If you have any queries about our products, services, or anything else, feel free to contact us:</p>
        <p>Email: <a href="mailto:info@sushiluniform.com">info@sushiluniform.com</a></p>
        <p>WhatsApp: <a href="https://wa.me/919416188193" target="_blank" rel="noopener noreferrer">+91 94161 88193</a></p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Sushil Uniform | All Rights Reserved</p>
      </footer>
    </div>
  );
}
