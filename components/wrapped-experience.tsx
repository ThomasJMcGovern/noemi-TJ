'use client';

import { useEffect, useReducer, useRef, useState } from 'react';
import Link from 'next/link';
import { Pause, Play, Volume2, VolumeX, MoreHorizontal, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuCheckboxItem, DropdownMenuSeparator, DropdownMenuItem, DropdownMenuLabel } from '@/components/ui/dropdown-menu';
import { ChristmasSticker } from '@/components/christmas-sticker';
import { WrappedScenes } from '@/components/wrapped-scenes';
import { beats, chapters, initialState, transition, chapterProgress, shouldTick } from '@/lib/wrapped-state';
import { memories } from '@/lib/memories';

function MemorySheet({name,onOpenChange}: {name: keyof typeof memories;onOpenChange:(open:boolean)=>void}) {
  const memory=memories[name];
  return <Sheet onOpenChange={onOpenChange}><SheetTrigger asChild><Button variant="ghost" className="memory-trigger">Read the memory</Button></SheetTrigger><SheetContent className="memory-sheet"><SheetHeader><SheetDescription>{memory.date}</SheetDescription><SheetTitle>{memory.title}</SheetTitle></SheetHeader><div className="memory-prose">{memory.paragraphs.map(p=><p key={p}>{p}</p>)}<div className="memory-signoff"><p className="signoff">Love, TJ</p><ChristmasSticker kind="cocoa"/></div></div></SheetContent></Sheet>;
}

export function WrappedExperience() {
  const [state,dispatch]=useReducer(transition,undefined,initialState);
  const [quiet,setQuiet]=useState(false),[sound,setSound]=useState(false),[hidden,setHidden]=useState(false),[sheetOpen,setSheetOpen]=useState(false),[menuOpen,setMenuOpen]=useState(false),[audioMessage,setAudioMessage]=useState('');
  const audio=useRef<AudioContext|null>(null), touch=useRef<{x:number;y:number}|null>(null),swiped=useRef(false);
  const stage=useRef<HTMLDivElement>(null), previousBeat=useRef(0), sounds=useRef<OscillatorNode[]>([]);
  const beat=beats[state.beatIndex], overlayOpen=sheetOpen||menuOpen;
  const playing=shouldTick(state,hidden,overlayOpen);
  function silence(){ sounds.current.forEach(o=>{try{o.stop();}catch{}});sounds.current=[]; }
  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');setQuiet(media.matches);
    const onMedia=()=>setQuiet(media.matches);media.addEventListener('change',onMedia);
    const onVisibility=()=>setHidden(document.hidden);onVisibility();document.addEventListener('visibilitychange',onVisibility);
    const chapter=chapters.find(c=>c.id===new URLSearchParams(location.search).get('chapter'));
    if(chapter)dispatch({type:'SEEK',index:chapter.start});
    return()=>{media.removeEventListener('change',onMedia);document.removeEventListener('visibilitychange',onVisibility);silence();void audio.current?.close();};
  },[]);
  useEffect(()=>{
    if(!playing)return;
    let frame=0,last=performance.now();
    function advance(now:number){const delta=now-last;last=now;dispatch({type:'TICK',deltaMs:Math.min(delta,250)});frame=requestAnimationFrame(advance);}
    frame=requestAnimationFrame(advance);return()=>cancelAnimationFrame(frame);
  },[playing]);
  useEffect(()=>{
    if(!playing||!sound){silence();return;}
    if(previousBeat.current===state.beatIndex)return;
    previousBeat.current=state.beatIndex;
    const context=audio.current;
    if(!context||context.state!=='running')return;
    const oscillator=context.createOscillator(),gain=context.createGain(),now=context.currentTime;
    oscillator.frequency.value=[523.25,659.25,783.99][chapters.findIndex(c=>c.id===beat.chapter)];
    gain.gain.setValueAtTime(.025,now);gain.gain.exponentialRampToValueAtTime(.001,now+.4);
    oscillator.connect(gain);gain.connect(context.destination);oscillator.start();oscillator.stop(now+.45);sounds.current.push(oscillator);
    oscillator.onended=()=>{oscillator.disconnect();gain.disconnect();sounds.current=sounds.current.filter(o=>o!==oscillator);};
  },[state.beatIndex,playing,sound,beat.chapter]);
  function toggle(){dispatch({type:state.status==='playing'?'PAUSE':'PLAY'});}
  function navigate(index:number){silence();dispatch({type:'SEEK',index});}
  useEffect(()=>{
    function key(e:KeyboardEvent){if(overlayOpen||(e.target as HTMLElement).closest('input,textarea,select,[role="menu"]'))return;
      if(e.key==='ArrowRight'){e.preventDefault();navigate(state.beatIndex+1);}else if(e.key==='ArrowLeft'){e.preventDefault();navigate(state.beatIndex-1);}else if(e.code==='Space'&&!(e.target as HTMLElement).closest('button,a')){e.preventDefault();dispatch({type:state.status==='playing'?'PAUSE':'PLAY'});}}
    window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);
  },[overlayOpen,state.beatIndex,state.status]);
  async function toggleSound(){if(sound){setSound(false);silence();return;}try{if(!audio.current){const Audio=window.AudioContext||(window as unknown as {webkitAudioContext:typeof AudioContext}).webkitAudioContext;audio.current=new Audio();}await audio.current.resume();setSound(true);}catch{setAudioMessage('Sound is unavailable. You can still enjoy the whole story.');}}
  const ended=state.status==='ended',idle=state.status==='idle';
  return <main className={`wrapped-experience ${quiet?'reduced-motion':''}`}>
    <div className="wrapped-player" ref={stage} tabIndex={0} aria-label="Noemi and TJ Christmas Wrapped story player" data-beat={beat.id} data-playback={state.status}
      onTouchStart={e=>{swiped.current=false;if((e.target as HTMLElement).closest('button,a'))return;touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY};}}
      onTouchEnd={e=>{if(!touch.current)return;const dx=e.changedTouches[0].clientX-touch.current.x,dy=e.changedTouches[0].clientY-touch.current.y;touch.current=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){swiped.current=true;if(!idle&&!ended)navigate(state.beatIndex+(dx<0?1:-1));}}}
      onClick={e=>{if(swiped.current){swiped.current=false;return;}if(idle||ended||overlayOpen||(e.target as HTMLElement).closest('button,a,[role="menu"]'))return;const rect=stage.current!.getBoundingClientRect();navigate(state.beatIndex+(e.clientX-rect.left<rect.width*.35?-1:1));}}>
      <WrappedScenes state={state} quiet={quiet}/>
      <header className="player-header"><nav className="story-progress" aria-label="Story chapters">{chapters.map(ch=><button key={ch.id} aria-label={`Go to ${ch.label}`} aria-current={beat.chapter===ch.id?'step':undefined} onClick={()=>navigate(ch.start)}><span className="progress-track"><span style={{transform:`scaleX(${chapterProgress(state,ch.id)})`}}/></span></button>)}</nav>
        <div className="player-toolbar"><Link href="/" className="player-brand" aria-label="Noemi and TJ home">noemi <span>+</span> tj<small>CHRISTMAS WRAPPED</small></Link><div className="player-tools">
          {!idle&&<Button variant="ghost" size="icon" onClick={toggle} aria-label={ended?'Replay story':state.status==='playing'?'Pause story':'Resume story'}>{playing?<Pause/>:<Play/>}</Button>}
          <Button variant="ghost" size="icon" onClick={toggleSound} aria-label={sound?'Turn sound off':'Turn sound on'} aria-pressed={sound}>{sound?<Volume2/>:<VolumeX/>}</Button>
          <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}><DropdownMenuTrigger asChild><Button variant="ghost" size="icon" aria-label="Story options"><MoreHorizontal/></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuLabel>Our three chapters</DropdownMenuLabel>{chapters.map(ch=><DropdownMenuItem key={ch.id} onSelect={()=>navigate(ch.start)}>{ch.label}</DropdownMenuItem>)}<DropdownMenuSeparator/><DropdownMenuCheckboxItem checked={quiet} onCheckedChange={setQuiet}>Reduce motion</DropdownMenuCheckboxItem><DropdownMenuItem onSelect={()=>dispatch({type:'REPLAY'})}><RotateCcw/>Replay from the start</DropdownMenuItem><DropdownMenuItem asChild><Link href="/art-review/">Read our whole story</Link></DropdownMenuItem></DropdownMenuContent></DropdownMenu>
        </div></div>
      </header>
      {idle?<div className="player-start"><Button className="start-button" onClick={()=>dispatch({type:'PLAY'})}><Play fill="currentColor"/>Play our Wrapped</Button><p>Made for you. Love, TJ.</p></div>:<footer className="player-footer">
        {ended?<div className="player-end"><Button className="replay-button" onClick={()=>dispatch({type:'REPLAY'})}><RotateCcw/>Replay</Button><Link href="/art-review/">Read our story</Link></div>:<div className="transport"><Button variant="ghost" size="icon" disabled={state.beatIndex===0} aria-label="Previous moment" onClick={()=>navigate(state.beatIndex-1)}><SkipBack/></Button><span>{chapters.find(c=>c.id===beat.chapter)?.label}</span><Button variant="ghost" size="icon" disabled={state.beatIndex===beats.length-1} aria-label="Next moment" onClick={()=>navigate(state.beatIndex+1)}><SkipForward/></Button></div>}
        {(beat.id==='card'||beat.id==='payoff')&&<MemorySheet name={beat.chapter==='anakin'?'anakin':'kiss'} onOpenChange={setSheetOpen}/>}
      </footer>}
      <p className="sr-only" role="status">{beat.announcement}</p>
    </div><p className="desktop-dedication">NOEMI + TJ <span>•</span> THE CHRISTMAS EDITION</p><p className="sr-only" role="status">{audioMessage}</p>
  </main>;
}
