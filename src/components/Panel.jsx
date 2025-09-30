import React from 'react'
import './Panel.css'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Panel = () => {

useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);




	gsap.fromTo('.panel', {
    opacity:0,
    x:-100,
    scale:0.5

  },
{
  opacity:1,
  x:10,
  delay:1,
  duration:1,
  stagger:2,
  scale:1,
  scrollTrigger:{
    start:'top center',
    trigger:'.panel',
    scrub:true
    
  }
  

});

gsap.fromTo('.panel2', {
    opacity:0,
    x:100,
    scale:0.5

  },
{
  opacity:1,
  x:-10,
  delay:1,
  duration:1,
  scale:1,
  stagger:2,
  scrollTrigger:{
    strat:"top center",
    trigger:'.panel',
    scrub:true
    
  }
  

});

},[]);



  return (
    <div className='container-p'>
      <div className="panel">
        <div className='paneltxt'>
          <h1>
            Corporate Videos</h1>
          <p>Our end-to-end video production service delivers high-quality corporate videos tailored to your brand’s needs. From concept development and scriptwriting to filming, editing, and post-production, we handle every step with precision and creativity. Whether it’s a promotional video, training content, or an executive message, we ensure a seamless production process that effectively communicates your vision. With professional cinematography, engaging storytelling, and polished visuals, we create compelling corporate videos that captivate your audience and elevate your brand.</p>
          <button className='pb'>Learn More</button>
        </div>
        <div className='panelimg'>
          <img src="https://i.ytimg.com/vi/wwk4ZMJ0m5Y/maxresdefault.jpg" alt="" />
        </div>

      </div>
      <div className="panel2">
        <div className='paneltxt'>
          <h1>

            Infographic Videos</h1>
          <p>Bring your data to life with stunning infographic and animated videos! We create dynamic, engaging visuals that simplify complex ideas, enhance audience retention, and drive real impact. Whether for marketing, corporate presentations, or social media, our animations make information visually compelling and easy to understand. With a perfect blend of motion graphics, storytelling, and design, we transform raw data into powerful visual content that captivates and converts.</p>
          <button className='pb'>Learn More</button>
        </div>
        <div className='panelimg'>
          <img src="https://www.skillshare.com/blog/wp-content/uploads/2021/04/ae7c136e-1.gif" alt="" />
        </div>
      </div>
      <div className=" panel">
        <div className='paneltxt'>
          <h1>

            Advertisements</h1>
          <p>Bring your data to life with stunning infographic and animated videos! We create dynamic, engaging visuals that simplify complex ideas, enhance audience retention, and drive real impact. Whether for marketing, corporate presentations, or social media, our animations make information visually compelling and easy to understand. With a perfect blend of motion graphics, storytelling, and design, we transform raw data into powerful visual content that captivates and converts.</p>
          <button className='pb'>Learn More</button>
        </div>
        <div className='panelimg'>
          <img src="https://pimwp.s3-accelerate.amazonaws.com/2024/10/ABP-Ananda-Celebrate-the-Durags-Campaign-Poster-1-scaled.jpg" alt="" />
        </div>
      </div>

    </div>
  )
}

export default Panel