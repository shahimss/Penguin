import {useState} from 'react';
import {Brain, Palette, Hash, BookOpen, Sparkles, Trophy, Volume2} from 'lucide-react';

type World={name:string,desc:string,color:string,icon:any};
const worlds:World[]=[
{name:'Réflexion',desc:'Mémoire, logique et puzzles',color:'#7C5CFC',icon:Brain},
{name:'Nombres',desc:'Compter et jouer avec les nombres',color:'#FF8A4C',icon:Hash},
{name:'Mots',desc:'Lettres, sons et vocabulaire',color:'#2CB67D',icon:BookOpen},
{name:'Créativité',desc:'Couleurs, formes et imagination',color:'#F34F84',icon:Palette}
];
export default function App(){const [selected,setSelected]=useState<string|null>(null);return <main>
<header><div className="brand"><span className="logo">P</span><div><strong>Penguin</strong><small>Joue • Découvre • Grandis</small></div></div><button className="parent">Espace parents</button></header>
<section className="hero"><div><span className="pill"><Sparkles size={16}/> Dès 4 ans</span><h1>Prêt pour une nouvelle<br/><em>aventure ?</em></h1><p>Choisis un univers et apprends en jouant, à ton rythme.</p><button className="play" onClick={()=>document.getElementById('worlds')?.scrollIntoView({behavior:'smooth'})}>Commencer à jouer</button></div><div className="orb" aria-label="Décoration Penguin"><div className="face">★</div></div></section>
<section id="worlds"><div className="sectionTitle"><div><small>TES UNIVERS</small><h2>Que veux-tu explorer ?</h2></div><div className="stars"><Trophy/> 0 étoile</div></div><div className="grid">{worlds.map(w=>{const I=w.icon;return <button className="card" style={{'--accent':w.color} as any} onClick={()=>setSelected(w.name)} key={w.name}><span className="icon"><I/></span><strong>{w.name}</strong><p>{w.desc}</p><span>Jouer →</span></button>})}</div></section>
{selected&&<div className="toast" role="status"><Volume2/> Monde « {selected} » sélectionné. Les premiers mini-jeux arrivent ici ! <button onClick={()=>setSelected(null)}>×</button></div>}
<footer>Penguin • Un univers de jeux pensé pour grandir avec les enfants.</footer>
</main>}