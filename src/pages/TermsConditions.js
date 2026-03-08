import React, { useEffect } from 'react';
import './Legal.css';

export default function TermsConditions() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="legal-page">
      <div className="legal-container">
        <h1>Terms & Conditions</h1>
        <p className="last-updated">Last Updated: March 4, 2026</p>

        <section className="legal-section">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and using the TrendyBuyz website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, you are not authorized to use this service.
          </p>
        </section>

        <section className="legal-section">
          <h2>2. Use License</h2>
          <p>
            Permission is granted to temporarily download one copy of the materials (information or software) from TrendyBuyz for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
          </p>
          <ul>
            <li>Modify or copy the materials</li>
            <li>Use the materials for any commercial purpose or for any public display</li>
            <li>Attempt to decompile or reverse engineer any software contained on TrendyBuyz</li>
            <li>Remove any copyright or other proprietary notations from the materials</li>
            <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>3. Disclaimer</h2>
          <p>
            The materials on TrendyBuyz are provided on an "as is" basis. TrendyBuyz makes no other warranties, expressed or implied, including, without limitation, implied warranties of merchantability and fitness for a particular purpose. Further, TrendyBuyz does not warrant the accuracy, completeness, or usefulness of any information. TrendyBuyz shall not be liable for any damages caused by the use of or inability to use the materials on its website.
          </p>
        </section>

        <section className="legal-section">
          <h2>4. Limitations</h2>
          <p>
            In no event shall TrendyBuyz or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on TrendyBuyz.
          </p>
        </section>

        <section className="legal-section">
          <h2>5. Accuracy of Materials</h2>
          <p>
            The materials appearing on TrendyBuyz could include technical, typographical, or photographic errors. TrendyBuyz does not warrant that any of the materials on its website are accurate, complete, or current. TrendyBuyz may make changes to the materials contained on its website at any time without notice.
          </p>
        </section>

        <section className="legal-section">
          <h2>6. Links</h2>
          <p>
            TrendyBuyz has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by TrendyBuyz of the site. Use of any such linked website is at the user's own risk.
          </p>
        </section>

        <section className="legal-section">
          <h2>7. Modifications</h2>
          <p>
            TrendyBuyz may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms and conditions.
          </p>
        </section>

        <section className="legal-section">
          <h2>8. Governing Law</h2>
          <p>
            These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in that Location.
          </p>
        </section>

        <section className="legal-section">
          <h2>9. Contact Information</h2>
          <p>
            If you have any questions about these Terms & Conditions, please contact us at:
          </p>
          <p>
            Email: <a href="mailto:legal@trendybuyz.com">legal@trendybuyz.com</a>
          </p>
        </section>
      </div>
    </main>
  );
}
