/* envelope.js : draws the rectangular lace envelope (front pocket, flap, inside). Runs before script.js */
(function(){
var W=480,V=182,R=function(n){return n.toFixed(1)};
var d=document.createElement('div');d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
d.innerHTML='<svg width="0" height="0" aria-hidden="true"><defs>'+
'<linearGradient id="lbd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d6748"/><stop offset="1" stop-color="#a38b69"/></linearGradient>'+
'<linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a1608" stop-opacity=".22"/></linearGradient>'+
'<filter id="sealsh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="2.5" stdDeviation="2.5" flood-color="#2a1608" flood-opacity=".55"/></filter><radialGradient id="sealg" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#FFFBF0"/><stop offset="1" stop-color="#E7D9BC"/></radialGradient>'+
'<linearGradient id="inshade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c0e04" stop-opacity=".6"/><stop offset=".5" stop-color="#1c0e04" stop-opacity="0"/></linearGradient></defs></svg>';
document.body.insertBefore(d,document.body.firstChild);

function leaf(x,y,a,s){return '<use href="#leaf" transform="translate('+R(x)+','+R(y)+') rotate('+R(a)+') scale('+s+')"/>'}
function vine(a,c,b,n,s){var o='<path d="M'+a+' Q'+c+' '+b+'" fill="none" stroke="#FBF5E8" stroke-width="1.7" stroke-linecap="round"/>',t,x,y,dx,dy,k;
for(k=1;k<=n;k++){t=k/(n+1);x=(1-t)*(1-t)*a[0]+2*(1-t)*t*c[0]+t*t*b[0];y=(1-t)*(1-t)*a[1]+2*(1-t)*t*c[1]+t*t*b[1];
dx=2*(1-t)*(c[0]-a[0])+2*t*(b[0]-c[0]);dy=2*(1-t)*(c[1]-a[1])+2*t*(b[1]-c[1]);
o+=leaf(x,y,Math.atan2(dy,dx)*57.3+(k%2?44:-44),s*(1-.25*t))}
return o+'<use href="#bud" transform="translate('+b+') rotate('+R(Math.atan2(b[1]-c[1],b[0]-c[0])*57.3+90)+') scale(.85)"/>'}
function bloom(x,y,s,r){var o='<g transform="translate('+x+','+y+')">';[30,150,270].forEach(function(a){o+='<use href="#leaf" transform="rotate('+(a+r)+') scale('+R(s*1.15)+')"/>'});
return o+'<use href="#samp" transform="rotate('+r+') scale('+s+')"/></g>'}
function trim(x1,y1,x2,y2,r){var L=Math.hypot(x2-x1,y2-y1),n=Math.round(L/(r*2.15)),i,x,y,o='<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="#F8F0E0" stroke-width="'+r*1.5+'" fill="none"/>';
for(i=0;i<=n;i++){x=x1+(x2-x1)*i/n;y=y1+(y2-y1)*i/n;o+='<circle cx="'+R(x)+'" cy="'+R(y)+'" r="'+r+'" fill="#F5ECDB" stroke="#7E684C" stroke-width=".5"/><circle cx="'+R(x)+'" cy="'+R(y)+'" r="'+R(r*.4)+'" fill="#7E684C" stroke="#FFFBF2" stroke-width=".6"/>'}return o}
function dots(x0,x1,y0,y1){var o='',r=0,x,y;for(y=y0;y<y1;y+=21,r++)for(x=x0+(r%2?13:0);x<x1;x+=26)o+='<circle cx="'+x+'" cy="'+y+'" r="1.8" fill="#F6EEDF" stroke="#7E684C" stroke-width=".3"/>';return o}
function mir(s){return '<g transform="translate('+W+',0) scale(-1,1)">'+s+'</g>'}
function base(p,f){return '<path d="'+p+'" fill="url(#'+(f||'laceBase')+')"/><path d="'+p+'" fill="url(#laceMesh)"/>'}
function put(id,h){var e=document.getElementById(id);if(e)e.innerHTML=h}

var fd='M0,0L240,'+V+'L480,0V300H0Z';
var half=vine([236,284],[150,322],[14,278],9,.78)+vine([46,272],[4,214],[26,126],7,.62)+vine([108,278],[68,200],[94,128],6,.52)+vine([150,262],[176,236],[206,226],4,.42)+
 bloom(42,240,.98,12)+bloom(24,150,.72,30)+bloom(106,214,.72,5)+bloom(156,262,.6,20)+bloom(12,98,.5,0)+bloom(86,160,.42,40);
put('eFront',base(fd)+'<clipPath id="fc"><path d="'+fd+'"/></clipPath><g clip-path="url(#fc)"><g filter="url(#laceShadow)">'+dots(10,480,200,300)+dots(8,60,20,200)+dots(420,476,20,200)+dots(60,420,236,300)+
 half+mir(half)+bloom(240,238,1.6,0)+bloom(240,282,.7,30)+trim(0,0,240,V,4.6)+trim(480,0,240,V,4.6)+trim(8,293,472,293,3.7)+
 '<path d="M4,6V293M476,6V293" stroke="#FBF5E8" stroke-width="2.6" fill="none"/></g><path d="'+fd+'" fill="url(#sheen)"/></g><path d="'+fd+'" fill="none" stroke="#FBF5E8" stroke-width="1.2"/>');

var td='M0,0H480L240,'+V+'Z';
var fh=vine([228,74],[170,98],[52,16],8,.72)+vine([196,118],[150,128],[116,112],4,.5)+vine([120,60],[116,34],[140,14],4,.45)+bloom(86,52,.8,10)+bloom(40,28,.5,20);
var seal='<svg x="203" y="124" width="74" height="92" viewBox="0 0 100 124" overflow="visible"><g filter="url(#sealsh)"><ellipse cx="50" cy="62" rx="48" ry="60" fill="url(#sealg)"/></g><ellipse cx="50" cy="62" rx="46" ry="58" fill="none" stroke="#452C1F" stroke-width="1.7"/><ellipse cx="50" cy="62" rx="41" ry="53" fill="none" stroke="#452C1F" stroke-width=".8"/><g fill="#452C1F" font-size="48" text-anchor="middle" style="font-family:\'Bodoni Moda\',Georgia,serif"><text x="36" y="66">N</text><text x="64" y="84">H</text></g></svg>';
put('eFa',base(td)+'<clipPath id="tc"><path d="'+td+'"/></clipPath><g clip-path="url(#tc)"><g filter="url(#laceShadow)">'+dots(10,480,16,170)+fh+mir(fh)+bloom(240,66,1.9,0)+bloom(240,132,.85,20)+trim(0,0,240,V,4.6)+trim(480,0,240,V,4.6)+trim(6,5,474,5,3.7)+'</g><path d="'+td+'" fill="url(#sheen)"/></g>'+seal);
put('eFb',base(td,'lbd')+'<g clip-path="url(#tc)"><g filter="url(#laceShadow)">'+trim(0,0,240,V,3.6)+trim(480,0,240,V,3.6)+'</g></g>');
put('eBack',base('M0,0H480V300H0Z','lbd')+'<rect width="480" height="300" fill="url(#inshade)"/>');
})();
