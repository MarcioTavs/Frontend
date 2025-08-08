import React from 'react';
import './Contact.css';
import mail from '../assets/mail.png';
import call from '../assets/call.png';
import address from '../assets/address.png';

const Contact = () => {
  return (
    <section id="contact">
      <h2 className='contact--comp__title title'>OnTrack</h2>
      <p className='contact--comp__subtitle'>Your Business, Our Priority</p>
      <div className='contact--comp__lists'>
       
        <div className='contact--comp__list'>
          <img src={mail} alt='Email' className='contact--comp__list-img' />
          <h2 className='contact--comp__list-title title'>Email</h2>
          <p className='contact--comp__list-para'>info@ontrack.com</p>
        </div>

        
        <div className='contact--comp__list'>
          <img src={address} alt='Address' className='contact--comp__list-img' />
          <h2 className='contact--comp__list-title title'>Find</h2>
          <p className='contact--comp__list-para'>Lisboa,Pombal do Marques, 4032</p>
        </div>

       
        <div className='contact--comp__list'>
          <img src={call} alt='Call' className='contact--comp__list-img' />
          <h2 className='contact--comp__list-title title'>Call</h2>
          <p className='contact--comp__list-para'>(06 52) 422 800</p>
        </div>
      </div>
      <h2 className='contact--comp__copyright'>Copyright &copy; 2025 OnTrack</h2>
    </section>
  );
};

export default Contact;