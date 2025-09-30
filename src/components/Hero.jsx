import React from 'react'
import './Hero.css'
import { useState, useEffect } from 'react'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';

const Hero = () => {



  const sentences = [
    "Crafting Your Visual Narrative",

  ];

  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [sentenceIndex, setSentenceIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentSentence = sentences[sentenceIndex];
    let timeout;

    if (!isDeleting && charIndex <= currentSentence.length) {

      setText(currentSentence.substring(0, charIndex));
      timeout = setTimeout(() => setCharIndex(charIndex + 1), 200); // slower typing
    } else if (isDeleting && charIndex >= 0) {

      setText(currentSentence.substring(0, charIndex));
      timeout = setTimeout(() => setCharIndex(charIndex - 1), 120); // slower deleting
    }


    if (!isDeleting && charIndex === currentSentence.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000); // 2s pause
    }


    if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setSentenceIndex((sentenceIndex + 1) % sentences.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, sentenceIndex, sentences]);

  useGSAP(() => {

    gsap.registerPlugin(SplitText);


    let split = SplitText.create(".txt", {
      type: "chars",
      mask: "lines",


    });
    gsap.from(split.chars, {
      y: 20,
      autoAlpha: 0,
      stagger: 0.1
    })

    gsap.to('.txt', {
      opacity: 1, y: 20, delay: 0.2, stagger: {
        each: 0.2,

      }
    });
  }, []);


  return (


    <div className='content'>
      <h1 className='PG txt'>PG Enterprise</h1>
      <div>
        
        <h2 className='txt'>Bringing Stories to Life </h2>
        <h2><span>{text}</span>
          <span className="cursor">|</span></h2>

        <div class="logos">
          <div class="logos-slide">
            <img src="https://shreeshankar-group.com/images/client/Tata.png" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/ITC_Limited_Logo.svg/1152px-ITC_Limited_Logo.svg.png" />
            <img src="https://www.availproject.org/_next/static/media/avail_logo.9c818c5a.png" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/ABP_logo.svg/1280px-ABP_logo.svg.png" />
            <img src="https://upload.wikimedia.org/wikipedia/en/thumb/3/3c/JSW_Group_logo.svg/1280px-JSW_Group_logo.svg.png" />
            

          </div>
           <div class="logos-slide">
            <img src="https://shreeshankar-group.com/images/client/Tata.png" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/ITC_Limited_Logo.svg/1152px-ITC_Limited_Logo.svg.png" />
            <img src="https://www.availproject.org/_next/static/media/avail_logo.9c818c5a.png" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/ABP_logo.svg/1280px-ABP_logo.svg.png" />
            <img src="https://upload.wikimedia.org/wikipedia/en/thumb/3/3c/JSW_Group_logo.svg/1280px-JSW_Group_logo.svg.png" />
            

          </div>
        </div>


      </div>

      </div>

      )
}

      export default Hero