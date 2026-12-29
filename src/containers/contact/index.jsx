import React, { useRef } from "react";
import PageHeader from "../../components/pageheader";
import { IoIosBookmarks } from "react-icons/io";
import { Animate } from "react-simple-animate";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaGithub } from "react-icons/fa";
import emailjs from "emailjs-com";
import "./styles.css";

const contactInfo = [
  { icon: <FaEnvelope size={18} />, label: "Email", value: "sachinkumar98504@gmail.com", href: "mailto:sachinkumar98504@gmail.com" },
  { icon: <FaPhoneAlt size={18} />, label: "Phone", value: "+91 6203841331", href: "tel:+916203841331" },
  { icon: <FaMapMarkerAlt size={18} />, label: "Location", value: "Bengaluru, India" },
  { icon: <FaGithub size={18} />, label: "GitHub", value: "Sachink34566", href: "https://github.com/Sachink34566" },
];

const Contact = () => {
  const formRef = useRef();

const sendEmail = (e) => {
  e.preventDefault();

  emailjs
    .sendForm(
      "service_qjpiqgw",
      "template_p7sopck",
      formRef.current,
      "QGamQT3n-wO0Ulrtx"
    )
    .then(
      () => {
        alert("Message sent successfully!");

        // Reset the form completely
        formRef.current.reset();

        // Also reset floating-label CSS classes
        const inputs = formRef.current.querySelectorAll("input, textarea");
        inputs.forEach((input) => {
          input.classList.remove("filled");
          input.classList.remove("active");
          input.classList.remove("focus");
        });
      },
      () => {
        alert("Failed to send message. Try again.");
      }
    );
};


  return (
    <section id="contact" className="contact">
      <PageHeader headerText="My Contact" icon={<IoIosBookmarks size={32} />} />

      <div className="contact_content">
        <Animate play duration={1} start={{ opacity: 0, transform: "translateX(-60px)" }} end={{ opacity: 1, transform: "translateX(0px)" }}>
          <div className="contact_content_info">
            <h3 className="contact_content_header">Let's Talk</h3>
            <p className="contact_content_subtext">
              Have a project in mind or just want to say hi? Fill out the form and I'll get back to you as soon as possible.
            </p>
            <ul className="contact_content_info_list">
              {contactInfo.map((item, i) => (
                <li key={i}>
                  <span className="contact_content_info_icon">{item.icon}</span>
                  <div>
                    <span className="contact_content_info_label">{item.label}</span>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                        {item.value}
                      </a>
                    ) : (
                      <span className="contact_content_info_value">{item.value}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Animate>

        <Animate play duration={1} start={{ opacity: 0, transform: "translateX(60px)" }} end={{ opacity: 1, transform: "translateX(0px)" }}>
          <form ref={formRef} onSubmit={sendEmail} className="contact_content_form">

            <div className="contact_content_form_controls">

              <div className="names">
                <input required name="user_name" className="inputname" type="text" />
                <label className="labelname">Name</label>
              </div>

              <div className="emails">
                <input
                  required
                  name="user_email"
                  className="inputemail"
                  type="email"
                />
                <label className="labelemail">Email</label>
              </div>

              <div className="descripations">
                <textarea
                  required
                  name="message"
                  rows="5"
                  className="inputdescripations"
                />
                <label className="labeldescripations">Description</label>
              </div>

            </div>

            <button type="submit" className="btn-primary">Submit</button>
          </form>
        </Animate>
      </div>
    </section>
  );
};

export default Contact;
