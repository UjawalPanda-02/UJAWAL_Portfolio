import React, { useState } from 'react';
import PageIntro from '../components/PageIntro';
import { profile } from '../data/siteData';
import Icon from '../components/Icons';
import SocialLinks from '../components/SocialLinks';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'Internship opportunity', message: '' });
  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const send = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`${form.subject} — ${form.name}`);
    const body = encodeURIComponent(`Hi Ujawal,\n\n${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  return (
    <div className="page-shell chapter chapter--stealth">
      <PageIntro eyebrow="CONTACT" title={<>Have an idea, opportunity <em>or a good challenge?</em></>} description="I’m open to internship opportunities, collaborations, hackathons and thoughtful conversations. Send a note and let’s connect." />
      <section className="contact-layout page-section">
        <div className="contact-info"><p className="eyebrow"><span className="eyebrow-dot"/>LET’S CONNECT</p><h2>Good things begin with <em>a conversation.</em></h2><a className="contact-email" href={`mailto:${profile.email}`}><Icon name="mail" size={20}/>{profile.email}<Icon name="external" size={16}/></a><div className="contact-social"><span>ELSEWHERE ON THE INTERNET</span><SocialLinks /></div><div className="contact-location"><span>BASED IN</span><strong>{profile.location}</strong></div></div>
        <form className="contact-form" onSubmit={send}><div className="form-header"><span>WRITE A MESSAGE</span><span className="form-indicator"><i/> READY TO CONNECT</span></div><label>Your name<input name="name" value={form.name} onChange={update} placeholder="How should I call you?" required /></label><label>Your email<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required /></label><label>What’s this about?<select name="subject" value={form.subject} onChange={update}><option>Internship opportunity</option><option>Project collaboration</option><option>Hackathon / competition</option><option>General conversation</option></select></label><label>Your message<textarea name="message" value={form.message} onChange={update} placeholder="Tell me a little about it..." rows="5" required /></label><button className="button button--lime form-submit" data-magnetic type="submit">Open email draft <Icon name="arrow" size={17}/></button><p className="form-note">This form opens your email app with the message pre-filled. It does not send anything automatically.</p></form>
      </section>
    </div>
  );
}
