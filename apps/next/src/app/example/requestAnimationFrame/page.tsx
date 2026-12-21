'use client';

import { useRef } from 'react';
import './style.modules.css';

let requestWidth = 10;
let intervalWidth = 10;

export default function AnimateExample() {
  const requestRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<HTMLDivElement>(null);

  function requestRender() {
    if (requestRef.current) {
      requestRef.current.style.width = `${requestWidth}px`;
      requestWidth += 10;
      const id = requestAnimationFrame(requestRender);
      if (requestWidth > window.innerWidth) cancelAnimationFrame(id);
    }
  }

  function intervalRender() {
    const id = setInterval(() => {
      if (!intervalRef.current) return;
      intervalRef.current.style.width = `${intervalWidth}px`;
      intervalWidth += 10;

      if (intervalWidth > window.innerWidth) clearInterval(id);
    }, 1000 / 60);
  }

  function onClick() {
    requestWidth = 10;
    intervalWidth = 10;
    requestRender();
    intervalRender();
  }

  return (
    <>
      <h2>setInterval vs rAF 애니메이션 부드러움 차이</h2>
      <div className="ex interval" ref={intervalRef} />
      <span>setInterval</span>
      <hr />
      <div className="ex request" ref={requestRef} />
      <span>requestAnimationFrame</span>
      <br />
      <button className="btn-start" onClick={onClick}>
        테스트 시작
      </button>
    </>
  );
}
