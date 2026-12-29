(()=>{
const byId={'hero-426':'Spawn','hero-7':'Heroes','hero-15':'Prototype','hero-18':'Obcy','hero-23':'Buffyverse','hero-82':'Kick-Ass','hero-84':'Alphas','hero-139':'The Fly','hero-140':'Buffyverse','hero-200':'No Ordinary Family','hero-203':'Darkman','hero-209':'Iniemamocni','hero-236':'Iniemamocni','hero-245':'Mission: Impossible','hero-287':'Godzilla','hero-308':'Hancock','hero-327':'Kick-Ass','hero-341':'Indiana Jones','hero-351':'Iniemamocni','hero-352':'James Bond','hero-355':'Jason Bourne','hero-373':'Judge Dredd','hero-381':'Igrzyska śmierci','hero-383':'Kick-Ass','hero-389':'King Kong','hero-476':'Iniemamocni','hero-526':'Predator','hero-540':'Rambo','hero-548':'Kick-Ass','hero-575':'Savage Dragon','hero-649':'Terminator','hero-650':'Terminator','hero-651':'Terminator','hero-652':'Terminator','hero-696':'Iniemamocni'};
const byName={'Kratos':'God of War','Atreus':'God of War','Master Chief':'Halo','Cortana':'Halo','Lara Croft':'Tomb Raider','Doom Slayer':'Doom','Samus Aran':'Metroid','Link':'The Legend of Zelda','Zelda':'The Legend of Zelda','Ganondorf':'The Legend of Zelda','Sonic the Hedgehog':'Sonic','Tails':'Sonic','Shadow the Hedgehog':'Sonic','Doctor Eggman':'Sonic','Mario':'Super Mario','Luigi':'Super Mario','Princess Peach':'Super Mario','Bowser':'Super Mario','Wario':'Super Mario','Yoshi':'Super Mario','Kirby':'Kirby','Pikachu':'Pokémon','Ash Ketchum':'Pokémon','Cloud Strife':'Final Fantasy VII','Sephiroth':'Final Fantasy VII','Jill Valentine':'Resident Evil','Leon S. Kennedy':'Resident Evil','Albert Wesker':'Resident Evil','Ben 10':'Ben 10','Kevin 11':'Ben 10'};
const games=['Mortal Kombat','God of War','Halo','Sonic','Super Mario','The Legend of Zelda','Kirby','Final Fantasy VII','Resident Evil','Tomb Raider','Prototype','Metroid','Doom'];
const anime=['Dragon Ball','Naruto','One Piece','My Hero Academia','One-Punch Man','Pokémon'];
const comics=['Marvel','DC','Watchmen','Invincible','Spawn','Hellboy','TMNT','The Boys','Usagi Yojimbo','Savage Dragon','Judge Dredd','Kick-Ass','Wildstorm','Image Comics','Dark Horse Comics'];
const fantasy=['Wiedźmin','Harry Potter','Śródziemie','Igrzyska śmierci'];
const animation=['Avatar: Legenda Aanga','Avatar: Legenda Korry','Transformers','Iniemamocni','South Park','Ben 10'];
function classify(c){let world=byId[c.id]||byName[c.name]||c.franchise;
 if(!world&&c.group==='Watchmen')world='Watchmen';
 if(!world&&c.universe==='Marvel')world='Marvel';if(!world&&c.universe==='DC')world='DC';
 if(!world&&c.group==='Avatar')world='Avatar: Legenda Aanga';
 if(!world)world=c.group&& !['Gry','Inne światy'].includes(c.group)?c.group:'Pozostała popkultura';
 let family=comics.includes(world)?'Komiksy':anime.includes(world)?'Anime i manga':games.includes(world)?'Gry':fantasy.includes(world)?'Fantastyka':animation.includes(world)?'Animacje':world==='Pozostała popkultura'?'Popkultura':'Film i seriale';
 return {franchise:world,family};}
window.MULTIWERSUM_TAXONOMY={classify};
})();
