// import React from "react";

const ContactSection = () => (
  <section id="contact" className="py-24 bg-gray-50">
    <h2 className="text-4xl font-bold mb-10 text-center">Contact</h2>
    <div className="max-w-xl mx-auto text-center space-y-4">
      <p className="text-lg text-gray-700">이메일: your.email@example.com</p>
      <a
        href="https://linkedin.com/in/yourprofile"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 underline"
      >
        LinkedIn 프로필
      </a>
    </div>
  </section>
);

export default ContactSection;