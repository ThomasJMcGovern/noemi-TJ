'use client';

import { useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { ChristmasSticker } from '@/components/christmas-sticker';
import { YearRings } from '@/components/year-rings';
import { beats, easeOut, clamp, type PlaybackState } from '@/lib/wrapped-state';

function StoryImage({src, alt, className = '', preload = false}: {src: string; alt: string; className?: string; preload?: boolean}) {
  const [failed, setFailed] = useState(false);
  return <div className={`story-image ${className}`}>
    {failed ? <span className="image-unavailable" role="img" aria-label={alt}>Image unavailable</span> : <Image src={src} alt={alt} fill sizes="(max-width: 600px) 100vw, 460px" preload={preload} onError={()=>setFailed(true)}/>}
  </div>;
}

function AnakinCard({time, quiet, small = false}: {time: number; quiet: boolean; small?: boolean}) {
  const p = quiet ? 1 : easeOut(time / 900);
  const style = { opacity: p, transform: `perspective(900px) rotateY(${(1-p)*-100}deg) rotateZ(${(1-p)*-7}deg)`, '--foil-x': `${30 + Math.sin(time / 1700)*35}%` } as CSSProperties;
  return <div className={`collectible ${small?'small-card':''}`} style={style}>
    <div className="card-main"><div className="card-portrait"><StoryImage src="/wrapped/anakin.webp" alt="Anakin Skywalker"/></div><div className="card-name">ANAKIN<br/>SKYWALKER</div><div className="card-rule"/><div className="card-caption">NOEMI’S SCREENSAVER</div><div className="card-tagline">A very good sign.</div></div>
    <div className="card-spine"><span>OUR YEAR · 2026</span><span>NOHO DINER</span></div><div className="card-foil" aria-hidden="true"/>
  </div>;
}

export function WrappedScenes({state, quiet}: {state: PlaybackState; quiet: boolean}) {
  const id = beats[state.beatIndex].id;
  const t = state.status === 'idle' ? 3500 : state.elapsedMs;
  const enter = (delay = 0, duration = 650): CSSProperties => {const p=quiet?1:easeOut((t-delay)/duration);return {opacity:.25+.75*p,transform:`translateY(${(1-p)*24}px)`};};
  if (id === 'year') return <section className="wrapped-scene scene-year" aria-label="Our year, wrapped">
    <YearRings elapsedMs={quiet?3500:t} quiet={quiet}/><div className="year-composition"><p className="micro-label" style={enter()}>A CHRISTMAS GIFT FOR YOU</p><h1 className="year-number" style={{...enter(120,1100),backgroundPosition:`${40+t/180}% 50%`}}>2026</h1><h2 className="year-names" style={enter(700)}>NOEMI + TJ</h2><p className="year-subtitle" style={enter(1100)}>OUR YEAR, WRAPPED.</p></div><p className="scene-edition">THE CHRISTMAS EDITION</p>
  </section>;
  if (id === 'dedication') return <section className="wrapped-scene scene-dedication" aria-label="For Noemi"><StoryImage src="/wrapped/north-pole.webp" alt="A red-nosed reindeer beside a North Pole sign and a warmly lit snowy village" preload/><div className="dedication-shade"/><div className="dedication-copy" style={enter()}><p className="micro-label">SPECIAL DELIVERY</p><h1>Noemi,<br/>this one’s<br/>for you.</h1><p>A few moments from our beginning.</p><span>Love, TJ</span></div><ChristmasSticker kind="stamp" className="delivery-stamp"/></section>;
  if (id === 'song') return <section className="wrapped-scene scene-song" aria-label="Outside NoHo Diner"><div className="record-grooves" aria-hidden="true" style={{transform:`translate(-50%,-50%) rotate(${quiet?0:t/100}deg)`}}/><div className="song-copy"><p className="micro-label" style={enter()}>NOHO DINER · JANUARY 22</p><p className="song-lead" style={enter(200)}>We were practicing</p><h1 style={enter(450)}>LOSING<br/>MY<br/>RELIGION.</h1><p className="song-credit" style={enter(1100)}>You singing.<br/>Me on guitar.</p></div></section>;
  if (id === 'pack') {
    const incoming=quiet?1:easeOut(t/700), tear=quiet?1:easeOut((t-2100)/550), outgoing=quiet?1:clamp((t-2800)/750);
    return <section className="wrapped-scene scene-pack" aria-label="The screensaver discovery"><h1 className="pack-heading" style={enter()}>Then I saw your<br/><em>screensaver.</em></h1><div className="pack-stage">
      <div className="pack-reveal" style={{opacity:outgoing,transform:`translateY(${(1-outgoing)*30}px)`}}><AnakinCard time={t-3100} quiet={quiet} small/></div>
      <div className="foil-pack" aria-hidden="true" style={{opacity:1-outgoing,transform:`translateY(${(1-incoming)*250+outgoing*220}px) rotate(${(1-incoming)*12}deg)`}}><div className="pack-tear" style={{transform:`translate(${tear*180}px,${tear*-100}px) rotate(${tear*35}deg)`}}/><div className="pack-contents"><span className="pack-small">A VERY ENCOURAGING DISCOVERY</span><strong>YOUR<br/>TYPE.</strong><ChristmasSticker kind="candy-canes"/><span className="pack-small">NOEMI + TJ · 2026</span></div></div>
    </div><p className="pack-note">Some clues are hard to miss.</p></section>;
  }
  if (id === 'card') return <section className="wrapped-scene scene-card" aria-label="Anakin Skywalker reveal"><p className="card-overline" style={enter()}>YOU ALREADY HAD A TYPE.</p><div className="hero-card"><AnakinCard time={quiet?1500:t+900} quiet={quiet}/></div><div className="card-payoff" style={enter(300)}><p>People said I looked like him.</p><h1>I figured I<br/>had a chance.</h1></div></section>;
  if (id === 'nine') {
    const count=quiet?9:Math.round(9*easeOut((t-400)/2200));
    return <section className="wrapped-scene scene-nine" aria-label="Nine days after we met"><p className="micro-label nine-overline" style={enter()}>THE PLOT MOVED FAST.</p><div className="nine-orbit" aria-hidden="true" style={{transform:`translate(-50%,-50%) rotate(${quiet?-12:-12+t/220}deg)`}}/><div className="number-block"><span className="nine-number" aria-hidden="true">{count}</span><h1>Days after<br/>we met.</h1></div><p className="date-pair">JANUARY 15 — JANUARY 24</p></section>;
  }
  if (id === 'club') return <section className="wrapped-scene scene-club" aria-label="Talking alone at the club"><StoryImage src="/wrapped/heart-road.webp" alt="Pink heart-shaped lights over a California road at dusk"/><div className="club-shade"/><h1 className="club-copy" style={enter()}>We were<br/>talking<br/><em>alone</em><br/>at the club.</h1><p className="micro-label club-footnote">JUST THE TWO OF US.</p></section>;
  if (id === 'moment') {
    const kissed=quiet||t>=2400;
    return <section className={`wrapped-scene scene-moment ${kissed?'moment-kissed':''}`} aria-label="Our first kiss"><div className="moment-copy">{kissed?<><p className="micro-label">ONE QUIET SECOND.</p><h1 style={enter(quiet?0:2400)}>And I<br/>kissed<br/><em>you.</em></h1></>:<h1 style={enter()}>It went<br/><em>quiet</em><br/>for a second.</h1>}</div></section>;
  }
  return <section className="wrapped-scene scene-payoff" aria-label="January 24, 2026"><div className="payoff-ribbon" aria-hidden="true"/><div className="payoff-copy"><p className="micro-label" style={enter()}>OUR FIRST KISS</p><h1 style={enter(100)}>JAN<br/><span>24</span><small>2026</small></h1><h2 style={enter(500)}>From then,<br/>it felt electric.</h2><p style={enter(1000)}>I knew I wanted you<br/>to be my girlfriend.</p></div><ChristmasSticker kind="hearts" className="payoff-hearts"/></section>;
}
