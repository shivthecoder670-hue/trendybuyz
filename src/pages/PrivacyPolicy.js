import React, { useEffect } from 'react';
import './Legal.css';

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="legal-page">
      <div className="legal-container">
        <h1>Privacy Policy</h1>
        <p className="last-updated">Last Updated: March 4, 2026</p>

        <section className="legal-section">
          <h2>1. Introduction</h2>
          <p>
            TrendyBuyz ("we", "our", or "us") operates the TrendyBuyz website. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.
          </p>
        </section>

        <section className="legal-section">
          <h2>2. Information Collection and Use</h2>
          <p>
            We collect several different types of information for various purposes to provide and improve our Service to you.
          </p>
          <h3>Types of Data Collected:</h3>
          <ul>
            <li>Personal Data: Email address, name, and browsing history</li>
            <li>Usage Data: Information about how you access and use our Service</li>
            <li>Cookie Data: Information stored on your device to improve user experience</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>3. Use of Data</h2>
          <p>TrendyBuyz uses the collected data for various purposes:</p>
          <ul>
            <li>To provide and maintain our Service</li>
            <li>To notify you about changes to our Service</li>
            <li>To allow you to participate in interactive features of our Service</li>
            <li>To provide customer support</li>
            <li>To gather analysis or valuable information to improve our Service</li>
            <li>To monitor the usage of our Service</li>
            <li>To detect, prevent and address technical and security issues</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>4. Security of Data</h2>
          <p>
            The security of your data is important to us but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal data, we cannot guarantee its absolute security.
          </p>
        </section>

        <section className="legal-section">
          <h2>5. Cookies</h2>
          <p>
            We use cookies to enhance your experience while using our Service. A cookie is a small file of letters and numbers that is stored on your browser or the hard drive of your computer. You have the option to either accept or refuse these cookies.
          </p>
        </section>

        <section className="legal-section">
          <h2>6. Third-Party Links</h2>
          <p>
            Our Service contains links to third-party websites operated by retailers. TrendyBuyz is not responsible for the content, accuracy, or practices of these external sites. Please review their privacy policies before providing any personal information.
          </p>
        </section>

        <section className="legal-section">
          <h2>7. Changes to This Privacy Policy</h2>
          <p>
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date at the top of this page.
          </p>
        </section>

        <section className="legal-section">
          <h2>8. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us at:</p>
          <p>
            Email: <a href="mailto:privacy@trendybuyz.com">privacy@trendybuyz.com</a>
          </p>
        </section>
      </div>
    </main>
  );
}
