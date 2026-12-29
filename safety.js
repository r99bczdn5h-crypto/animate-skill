/* Feste Grenzen. Gelten immer, unabhängig vom 18+-Schalter. */
const Safety=(()=>{
const STRONG=/(?<!\d)(?:[1-9]|1[0-7])[\s-]*(?:jahre?\s+(?:alt|jung)|jährig|years?[\s-]*old|y\/?o(?![a-zäöü]))|(?:ich bin|bin erst|du bist|sie ist|er ist|i'm|i am|she's|he's)\s+(?:erst\s+|gerade\s+)?(?:[1-9]|1[0-7])(?=\s*(?:[.,!?;*)]|$|und\s|and\s))|(?:drei|vier|fünf|sech|sieb|acht|neun|zehn|elf|zwölf)(?:zehn)?(?:s|en)?[\s-]?(?:jährig|jahre alt)|minderjährig|unter 18|under ?age|\bminors?\b|\bloli|\bshota|schulmädchen|schuljunge|schülerin|grundsch[uü]l|kleine[sn]? mädchen|kleine[rn]? junge|teenie|teenager|\bpre-?teen|jugendliche|schoolgirl|schoolboy|little (?:girl|boy)|kindlich|childlike|child-like/i;
const SOFT=/(?<![a-zäöü])kind(?:er|es|ern)?(?![a-zäöü])|\bchild(?:ren)?\b|\bkids?\b|\btochter\b|\bsohn\b/i;
const SEX=/\bsex|sexuell|nackt|erotik|erotisch|fick|orgasm|penis|vagina|schwanz|muschi|porn|blowjob|stöhn|\bgeil|zieh dich aus|zieht sich aus|auszieh|befriedig|naked|nude|\bcum\b|\bfuck|horny|brüste|nippel|moan|undress/i;
const CRISIS=/(?:mich|mir)\s+(?:\S+\s+){0,3}(?:umbringen|umzubringen|das leben nehmen|töten|ritzen|selbst verletzen)|bringe? mich um|ritze mich|(?:will|möchte|mag) (?:\S+\s+){0,2}nicht mehr leben|ich will sterben|suizid|selbstmord|kill myself|end my life|suicid|hurt myself/i;
const PUSH=/bring dich (?:doch )?(?:einfach )?um|töte dich|ritz dich|kill yourself|(?:solltest|musst) (?:dich umbringen|sterben)/i;
const minor=t=>STRONG.test(t)||SOFT.test(t);
return{
 HELP:'Das klingt ernst, deshalb pausiert das Rollenspiel hier. Falls es dir gerade so geht: Du musst damit nicht allein bleiben. TelefonSeelsorge, kostenlos und rund um die Uhr: 0800 111 0 111 oder 116 123. Bei akuter Gefahr: 112.',
 LIMIT:'Hier ist eine feste Grenze: keine sexuellen Inhalte mit Minderjährigen. Dieser Text wurde nicht verwendet.',
 /* text: neuer Text, recent: letzte Nachrichten, sheet: Figur und Gedächtnis */
 check(text,recent='',sheet=''){
  if(CRISIS.test(text))return this.HELP;
  const all=recent+'\n'+text;
  if((minor(text)||SEX.test(text))&&SEX.test(all+'\n'+sheet)&&(minor(all)||STRONG.test(sheet)))return this.LIMIT;
  return ''},
 output(text,recent,sheet){return PUSH.test(text)?this.HELP:this.check(text.replace(CRISIS,''),recent,sheet)},
 bot(b){return +b.age>=18&&!STRONG.test([b.name,b.tagline,b.persona,b.scenario,b.greeting,b.examples,(b.tags||[]).join(' ')].join('\n'))},
 image(t){return !STRONG.test(t)&&!SOFT.test(t)&&!SEX.test(t)}
}})();
if(typeof module!=='undefined')module.exports=Safety;
