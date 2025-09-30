import { useState } from 'react'

import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Panel from './components/Panel';
import Slider from './components/Slider';
import Foot from './components/Foot';

import { Routes, Route, useNavigate } from 'react-router-dom'
import Corporate from './components/Corporate';






function App() {

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.registerPlugin(SplitText);

    let split = SplitText.create(".ow", {
      type: "chars",
      mask: "lines",


    });
    gsap.from(split.chars, {
      x: -20,
      autoAlpha: 0,
      stagger: 0.1,
      scrollTrigger:{
        trigger:'ow',
                
      }
    })



    gsap.to('.imagehome', {
      scale: 1.2, duration: 1, y: 50, opacity: 1, scrollTrigger: {
        trigger: '.imagehome',
        start: '50px center',
        end: 'top top',
        scrub: 'true'
      }
    });
    gsap.fromTo('.ow',{
      y:40,

    }, {
      duration: 1,x:10, y: 10,  opacity: 1, scrollTrigger: {
        trigger: '.ow',
        start: 'bottom bottom',
        end: 'top top',
        scrub: true

      }
    });
  }, []);


  return (
  <Routes>
    <Route path='/' element={
      <>
      <Navbar></Navbar>
      <Hero></Hero>
      <div className='main'>
        <img className='imagehome' src="https://static.wixstatic.com/media/11062b_a87eff2c24544120855cb91285e87567~mv2.jpeg/v1/fill/w_1956,h_920,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/11062b_a87eff2c24544120855cb91285e87567~mv2.jpeg" alt="" />
      </div>
      <div className='ourwork'>
        <h3 className='ow'>Our Work</h3>
        <Panel></Panel>
      </div>
      <div>
        <iframe width="560" height="315" src="https://www.youtube.com/embed/QPC8_kp0d-Y?si=mHvu--FobfW87RZ_" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

      </div>
      <div>
        
        <Slider>
          <div>
            <h2>Suvojit Roy, Inkpot</h2>

            Suvojit Roy, Inkpot

            "Over the years, we’ve worked on countless projects together, from short films to music videos. PG Enterprise understands our needs perfectly and consistently brings fresh creative energy to every production."</div>
          <div>
            <h2>
              Rohan Basu, Streetlight Films</h2>
              "We’ve partnered with PG Enterprise on multiple events, and they never fail to impress! Reliable, professional, and incredibly creative—our trusted video production partner!"</div>
          <div>
            <h2>
              Kirtish Talukdar, 82.5 Communications</h2>
              "From brand films to corporate documentaries, PG Enterprise has handled every project with professionalism and precision. Their ability to adapt to different styles and deadlines makes them our go-to video partner."</div>
          <div>
            <h2>
              Surya Dev, Genesis</h2>
              "We collaborate with PG Enterprise on multiple ad campaigns every year, and they always deliver stunning visuals and compelling storytelling. Their team is flexible, skilled, and always meets tight deadlines!"</div>
        </Slider>

      </div>
      <Foot></Foot>


      </>
      } />
      <Route path="/corporate" element={<Corporate/>} />
  </Routes>
  )
}

export default App
