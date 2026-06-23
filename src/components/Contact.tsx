"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./Contact.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const BUDGETS = [
  "Under ₹50k",
  "₹50k - ₹1L",
  "₹1L - ₹3L",
  "Over ₹3L"
];

const SERVICES_OPTIONS = [
  "Web Dev",
  "Automations",
  "CRM Integration",
  "UI/UX Design"
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  
  // Stateful form data
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [budget, setBudget] = useState("₹50k - ₹1L");
  const [selectedServices, setSelectedServices] = useState<string[]>(["Web Dev"]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useGSAP(() => {
    // Fade in left column elements
    gsap.fromTo(
      `.${styles.leftColumn} > *`,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: `.${styles.leftColumn}`,
          start: "top 85%",
          toggleActions: "play none none none",
        }
      }
    );

    // Fade in form column on right
    gsap.fromTo(
      `.${styles.rightColumn}`,
      { opacity: 0, x: 30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: `.${styles.rightColumn}`,
          start: "top 80%",
          toggleActions: "play none none none",
        }
      }
    );
  }, { scope: sectionRef });

  const handleServiceToggle = (service: string) => {
    if (selectedServices.includes(service)) {
      setSelectedServices(selectedServices.filter((s) => s !== service));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && message) {
      setSubmitted(true);
      // Reset form fields
      setName("");
      setEmail("");
      setCompany("");
      setBudget("₹50k - ₹1L");
      setSelectedServices(["Web Dev"]);
      setMessage("");
    }
  };

  return (
    <section id="contact" ref={sectionRef} className={styles.contactSection} aria-labelledby="contact-title">
      <div className={styles.container}>
        {/* Left Info Column */}
        <div className={styles.leftColumn}>
          <div>
            <span className={styles.subheading}>Get In Touch</span>
            <h2 id="contact-title" className={styles.heading}>
              Let's build <span className={styles.headingHighlight}>something</span>.
            </h2>
          </div>
          
          <p className={styles.subtext}>
            Tell us about your project, budget, and business goals, and we will get back to you with a direct plan within 24 hours.
          </p>

          <div className={styles.detailsBlock}>
            <div className={styles.detailItem}>
              <div className={styles.iconWrapper} aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div className={styles.detailInfo}>
                <span className={styles.detailLabel}>Email Us</span>
                <a href="mailto:hello@toji.dev" className={`${styles.detailValue} ${styles.emailLink}`}>
                  hello@toji.dev
                </a>
              </div>
            </div>

            <div className={styles.detailItem}>
              <div className={styles.iconWrapper} aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div className={styles.detailInfo}>
                <span className={styles.detailLabel}>Location</span>
                <span className={styles.detailValue}>Hyderabad, India / Remote</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Column */}
        <div className={styles.rightColumn}>
          {submitted ? (
            <div className={styles.successMessage} role="alert">
              <h3 className={styles.successTitle}>Message Received!</h3>
              <p>Thank you for reaching out. We have logged your request and our developers will email you back within 24 hours.</p>
              <button 
                onClick={() => setSubmitted(false)}
                className={styles.submitBtn} 
                style={{ marginTop: "16px" }}
                suppressHydrationWarning
              >
                Send another message
              </button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              
              {/* Name field */}
              <div className={styles.formGroup}>
                <label htmlFor="form-name" className={styles.label}>Your Name</label>
                <input 
                  type="text" 
                  id="form-name"
                  required
                  placeholder="e.g. John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={styles.underlinedInput}
                  suppressHydrationWarning
                />
              </div>

              {/* Email field */}
              <div className={styles.formGroup}>
                <label htmlFor="form-email" className={styles.label}>Your Email</label>
                <input 
                  type="email" 
                  id="form-email"
                  required
                  placeholder="e.g. john@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={styles.underlinedInput}
                  suppressHydrationWarning
                />
              </div>

              {/* Company Name field */}
              <div className={styles.formGroup}>
                <label htmlFor="form-company" className={styles.label}>Company / Agency Name</label>
                <input 
                  type="text" 
                  id="form-company"
                  placeholder="e.g. Acme Corp (optional)"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className={styles.underlinedInput}
                  suppressHydrationWarning
                />
              </div>

              {/* Budget selector pills */}
              <div className={styles.formGroup}>
                <span className={styles.label}>Project Budget</span>
                <div className={styles.pillGroup} role="radiogroup" aria-label="Project Budget Selector">
                  {BUDGETS.map((val) => (
                    <button
                      key={val}
                      type="button"
                      role="radio"
                      aria-checked={budget === val}
                      onClick={() => setBudget(val)}
                      className={`${styles.selectablePill} ${budget === val ? styles.selectablePillActive : ""}`}
                      suppressHydrationWarning
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>

              {/* Services Needed selector pills */}
              <div className={styles.formGroup}>
                <span className={styles.label}>Services Required</span>
                <div className={styles.pillGroup} role="group" aria-label="Services Required Selectors">
                  {SERVICES_OPTIONS.map((val) => {
                    const isActive = selectedServices.includes(val);
                    return (
                      <button
                        key={val}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => handleServiceToggle(val)}
                        className={`${styles.selectablePill} ${isActive ? styles.selectablePillActive : ""}`}
                        suppressHydrationWarning
                      >
                        {val}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Message details */}
              <div className={styles.formGroup}>
                <label htmlFor="form-message" className={styles.label}>Project Details</label>
                <textarea 
                  id="form-message"
                  required
                  placeholder="Describe your website, dashboard, or automation goals..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={styles.textarea}
                  suppressHydrationWarning
                />
              </div>

              <button type="submit" className={styles.submitBtn} suppressHydrationWarning>
                Submit Project Request
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
