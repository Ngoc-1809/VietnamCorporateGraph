(()=>{var Il=Object.create;var di=Object.defineProperty;var Gl=Object.getOwnPropertyDescriptor;var zl=Object.getOwnPropertyNames;var Nl=Object.getPrototypeOf,Ol=Object.prototype.hasOwnProperty;var Ie=(n,a)=>()=>(a||n((a={exports:{}}).exports,a),a.exports);var Ml=(n,a,e,t)=>{if(a&&typeof a=="object"||typeof a=="function")for(let r of zl(a))!Ol.call(n,r)&&r!==e&&di(n,r,{get:()=>a[r],enumerable:!(t=Gl(a,r))||t.enumerable});return n};var et=(n,a,e)=>(e=n!=null?Il(Nl(n)):{},Ml(a||!n||!n.__esModule?di(e,"default",{value:n,enumerable:!0}):e,n));var Xt=Ie((Eg,Qa)=>{"use strict";var jt=typeof Reflect=="object"?Reflect:null,ci=jt&&typeof jt.apply=="function"?jt.apply:function(a,e,t){return Function.prototype.apply.call(a,e,t)},aa;jt&&typeof jt.ownKeys=="function"?aa=jt.ownKeys:Object.getOwnPropertySymbols?aa=function(a){return Object.getOwnPropertyNames(a).concat(Object.getOwnPropertySymbols(a))}:aa=function(a){return Object.getOwnPropertyNames(a)};function Wl(n){console&&console.warn&&console.warn(n)}var fi=Number.isNaN||function(a){return a!==a};function fe(){fe.init.call(this)}Qa.exports=fe;Qa.exports.once=$l;fe.EventEmitter=fe;fe.prototype._events=void 0;fe.prototype._eventsCount=0;fe.prototype._maxListeners=void 0;var hi=10;function ra(n){if(typeof n!="function")throw new TypeError('The "listener" argument must be of type Function. Received type '+typeof n)}Object.defineProperty(fe,"defaultMaxListeners",{enumerable:!0,get:function(){return hi},set:function(n){if(typeof n!="number"||n<0||fi(n))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+n+".");hi=n}});fe.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0};fe.prototype.setMaxListeners=function(a){if(typeof a!="number"||a<0||fi(a))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+a+".");return this._maxListeners=a,this};function gi(n){return n._maxListeners===void 0?fe.defaultMaxListeners:n._maxListeners}fe.prototype.getMaxListeners=function(){return gi(this)};fe.prototype.emit=function(a){for(var e=[],t=1;t<arguments.length;t++)e.push(arguments[t]);var r=a==="error",i=this._events;if(i!==void 0)r=r&&i.error===void 0;else if(!r)return!1;if(r){var o;if(e.length>0&&(o=e[0]),o instanceof Error)throw o;var s=new Error("Unhandled error."+(o?" ("+o.message+")":""));throw s.context=o,s}var l=i[a];if(l===void 0)return!1;if(typeof l=="function")ci(l,this,e);else for(var u=l.length,d=yi(l,u),t=0;t<u;++t)ci(d[t],this,e);return!0};function pi(n,a,e,t){var r,i,o;if(ra(e),i=n._events,i===void 0?(i=n._events=Object.create(null),n._eventsCount=0):(i.newListener!==void 0&&(n.emit("newListener",a,e.listener?e.listener:e),i=n._events),o=i[a]),o===void 0)o=i[a]=e,++n._eventsCount;else if(typeof o=="function"?o=i[a]=t?[e,o]:[o,e]:t?o.unshift(e):o.push(e),r=gi(n),r>0&&o.length>r&&!o.warned){o.warned=!0;var s=new Error("Possible EventEmitter memory leak detected. "+o.length+" "+String(a)+" listeners added. Use emitter.setMaxListeners() to increase limit");s.name="MaxListenersExceededWarning",s.emitter=n,s.type=a,s.count=o.length,Wl(s)}return n}fe.prototype.addListener=function(a,e){return pi(this,a,e,!1)};fe.prototype.on=fe.prototype.addListener;fe.prototype.prependListener=function(a,e){return pi(this,a,e,!0)};function Bl(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function vi(n,a,e){var t={fired:!1,wrapFn:void 0,target:n,type:a,listener:e},r=Bl.bind(t);return r.listener=e,t.wrapFn=r,r}fe.prototype.once=function(a,e){return ra(e),this.on(a,vi(this,a,e)),this};fe.prototype.prependOnceListener=function(a,e){return ra(e),this.prependListener(a,vi(this,a,e)),this};fe.prototype.removeListener=function(a,e){var t,r,i,o,s;if(ra(e),r=this._events,r===void 0)return this;if(t=r[a],t===void 0)return this;if(t===e||t.listener===e)--this._eventsCount===0?this._events=Object.create(null):(delete r[a],r.removeListener&&this.emit("removeListener",a,t.listener||e));else if(typeof t!="function"){for(i=-1,o=t.length-1;o>=0;o--)if(t[o]===e||t[o].listener===e){s=t[o].listener,i=o;break}if(i<0)return this;i===0?t.shift():Ul(t,i),t.length===1&&(r[a]=t[0]),r.removeListener!==void 0&&this.emit("removeListener",a,s||e)}return this};fe.prototype.off=fe.prototype.removeListener;fe.prototype.removeAllListeners=function(a){var e,t,r;if(t=this._events,t===void 0)return this;if(t.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):t[a]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete t[a]),this;if(arguments.length===0){var i=Object.keys(t),o;for(r=0;r<i.length;++r)o=i[r],o!=="removeListener"&&this.removeAllListeners(o);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(e=t[a],typeof e=="function")this.removeListener(a,e);else if(e!==void 0)for(r=e.length-1;r>=0;r--)this.removeListener(a,e[r]);return this};function mi(n,a,e){var t=n._events;if(t===void 0)return[];var r=t[a];return r===void 0?[]:typeof r=="function"?e?[r.listener||r]:[r]:e?Hl(r):yi(r,r.length)}fe.prototype.listeners=function(a){return mi(this,a,!0)};fe.prototype.rawListeners=function(a){return mi(this,a,!1)};fe.listenerCount=function(n,a){return typeof n.listenerCount=="function"?n.listenerCount(a):bi.call(n,a)};fe.prototype.listenerCount=bi;function bi(n){var a=this._events;if(a!==void 0){var e=a[n];if(typeof e=="function")return 1;if(e!==void 0)return e.length}return 0}fe.prototype.eventNames=function(){return this._eventsCount>0?aa(this._events):[]};function yi(n,a){for(var e=new Array(a),t=0;t<a;++t)e[t]=n[t];return e}function Ul(n,a){for(;a+1<n.length;a++)n[a]=n[a+1];n.pop()}function Hl(n){for(var a=new Array(n.length),e=0;e<a.length;++e)a[e]=n[e].listener||n[e];return a}function $l(n,a){return new Promise(function(e,t){function r(o){n.removeListener(a,i),t(o)}function i(){typeof n.removeListener=="function"&&n.removeListener("error",r),e([].slice.call(arguments))}_i(n,a,i,{once:!0}),a!=="error"&&ql(n,r,{once:!0})})}function ql(n,a,e){typeof n.on=="function"&&_i(n,"error",a,e)}function _i(n,a,e,t){if(typeof n.on=="function")t.once?n.once(a,e):n.on(a,e);else if(typeof n.addEventListener=="function")n.addEventListener(a,function r(i){t.once&&n.removeEventListener(a,r),e(i)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof n)}});var zi=Ie((Rg,Gi)=>{function Zu(n){return!n||typeof n!="object"||typeof n=="function"||Array.isArray(n)||n instanceof Set||n instanceof Map||n instanceof RegExp||n instanceof Date}function Ii(n,a){n=n||{};var e={};for(var t in a){var r=n[t],i=a[t];if(!Zu(i)){e[t]=Ii(r,i);continue}r===void 0?e[t]=i:e[t]=r}return e}Gi.exports=Ii});var en=Ie((Ag,Ni)=>{Ni.exports=function(a){return a!==null&&typeof a=="object"&&typeof a.addUndirectedEdgeWithKey=="function"&&typeof a.dropNode=="function"&&typeof a.multi=="boolean"}});var Bi=Ie((wg,Wi)=>{function Oi(n){return function(a,e){return a+Math.floor(n()*(e-a+1))}}var Mi=Oi(Math.random);Mi.createRandom=Oi;Wi.exports=Mi});var qi=Ie((Dg,$i)=>{var Qu=Bi().createRandom;function Ui(n){var a=Qu(n);return function(e){for(var t=e.length,r=t-1,i=-1;++i<t;){var o=a(i,r),s=e[o];e[o]=e[i],e[i]=s}}}var Hi=Ui(Math.random);Hi.createShuffleInPlace=Ui;$i.exports=Hi});var no=Ie((Cg,to)=>{var Ju=zi(),ed=en(),td=qi(),nd={attributes:{x:"x",y:"y"},center:0,hierarchyAttributes:[],rng:Math.random,scale:1};function ke(n,a,e,t,r){this.wrappedCircle=r||null,this.children={},this.countChildren=0,this.id=n||null,this.next=null,this.previous=null,this.x=a||null,this.y=e||null,r?this.r=1010101:this.r=t||999}ke.prototype.hasChildren=function(){return this.countChildren>0};ke.prototype.addChild=function(n,a){this.children[n]=a,++this.countChildren};ke.prototype.getChild=function(n){if(!this.children.hasOwnProperty(n)){var a=new ke;this.children[n]=a,++this.countChildren}return this.children[n]};ke.prototype.applyPositionToChildren=function(){if(this.hasChildren()){var n=this;for(var a in n.children){var e=n.children[a];e.x+=n.x,e.y+=n.y,e.applyPositionToChildren()}}};function Yi(n,a,e){for(var t in a.children){var r=a.children[t];r.hasChildren()?Yi(n,r,e):e[r.id]={x:r.x,y:r.y}}}function da(n,a){var e=n.r-a.r,t=a.x-n.x,r=a.y-n.y;return e<0||e*e<t*t+r*r}function Ki(n,a){var e=n.r-a.r+1e-6,t=a.x-n.x,r=a.y-n.y;return e>0&&e*e>t*t+r*r}function rr(n,a){for(var e=0;e<a.length;++e)if(!Ki(n,a[e]))return!1;return!0}function ad(n){return new ke(null,n.x,n.y,n.r)}function Dn(n,a){var e=n.x,t=n.y,r=n.r,i=a.x,o=a.y,s=a.r,l=i-e,u=o-t,d=s-r,c=Math.sqrt(l*l+u*u);return new ke(null,(e+i+l/c*d)/2,(t+o+u/c*d)/2,(c+r+s)/2)}function Zi(n,a,e){var t=n.x,r=n.y,i=n.r,o=a.x,s=a.y,l=a.r,u=e.x,d=e.y,c=e.r,h=t-o,f=t-u,g=r-s,b=r-d,m=l-i,p=c-i,v=t*t+r*r-i*i,y=v-o*o-s*s+l*l,T=v-u*u-d*d+c*c,_=f*g-h*b,E=(g*T-b*y)/(_*2)-t,A=(b*m-g*p)/_,R=(f*y-h*T)/(_*2)-r,S=(h*p-f*m)/_,L=A*A+S*S-1,N=2*(i+E*A+R*S),C=E*E+R*R-i*i,I=-(L?(N+Math.sqrt(N*N-4*L*C))/(2*L):C/N);return new ke(null,t+E+A*I,r+R+S*I,I)}function rd(n){switch(n.length){case 1:return ad(n[0]);case 2:return Dn(n[0],n[1]);case 3:return Zi(n[0],n[1],n[2]);default:throw new Error("graphology-layout/circlepack: Invalid basis length "+n.length)}}function id(n,a){var e,t;if(rr(a,n))return[a];for(e=0;e<n.length;++e)if(da(a,n[e])&&rr(Dn(n[e],a),n))return[n[e],a];for(e=0;e<n.length-1;++e)for(t=e+1;t<n.length;++t)if(da(Dn(n[e],n[t]),a)&&da(Dn(n[e],a),n[t])&&da(Dn(n[t],a),n[e])&&rr(Zi(n[e],n[t],a),n))return[n[e],n[t],a];throw new Error("graphology-layout/circlepack: extendBasis failure !")}function Vi(n){var a=n.wrappedCircle,e=n.next.wrappedCircle,t=a.r+e.r,r=(a.x*e.r+e.x*a.r)/t,i=(a.y*e.r+e.y*a.r)/t;return r*r+i*i}function od(n,a){var e=0,t=n.slice(),r=n.length,i=[],o,s;for(a(t);e<r;)o=t[e],s&&Ki(s,o)?++e:(i=id(i,o),s=rd(i),e=0);return s}function ji(n,a,e){var t=n.x-a.x,r,i,o=n.y-a.y,s,l,u=t*t+o*o;u?(i=a.r+e.r,i*=i,l=n.r+e.r,l*=l,i>l?(r=(u+l-i)/(2*u),s=Math.sqrt(Math.max(0,l/u-r*r)),e.x=n.x-r*t-s*o,e.y=n.y-r*o+s*t):(r=(u+i-l)/(2*u),s=Math.sqrt(Math.max(0,i/u-r*r)),e.x=a.x+r*t-s*o,e.y=a.y+r*o+s*t)):(e.x=a.x+e.r,e.y=a.y)}function Xi(n,a){var e=n.r+a.r-1e-6,t=a.x-n.x,r=a.y-n.y;return e>0&&e*e>t*t+r*r}function sd(n,a){var e=n.length;if(e===0)return 0;var t,r,i,o,s,l,u,d,c,h;if(t=n[0],t.x=0,t.y=0,e<=1)return t.r;if(r=n[1],t.x=-r.r,r.x=t.r,r.y=0,e<=2)return t.r+r.r;i=n[2],ji(r,t,i),t=new ke(null,null,null,null,t),r=new ke(null,null,null,null,r),i=new ke(null,null,null,null,i),t.next=i.previous=r,r.next=t.previous=i,i.next=r.previous=t;e:for(l=3;l<e;++l){i=n[l],ji(t.wrappedCircle,r.wrappedCircle,i),i=new ke(null,null,null,null,i),u=r.next,d=t.previous,c=r.wrappedCircle.r,h=t.wrappedCircle.r;do if(c<=h){if(Xi(u.wrappedCircle,i.wrappedCircle)){r=u,t.next=r,r.previous=t,--l;continue e}c+=u.wrappedCircle.r,u=u.next}else{if(Xi(d.wrappedCircle,i.wrappedCircle)){t=d,t.next=r,r.previous=t,--l;continue e}h+=d.wrappedCircle.r,d=d.previous}while(u!==d.next);for(i.previous=t,i.next=r,t.next=r.previous=r=i,o=Vi(t);(i=i.next)!==r;)(s=Vi(i))<o&&(t=i,o=s);r=t.next}t=[r.wrappedCircle],i=r;for(var f=1e4;(i=i.next)!==r&&--f!==0;)t.push(i.wrappedCircle);for(i=od(t,a),l=0;l<e;++l)t=n[l],t.x-=i.x,t.y-=i.y;return i.r}function Qi(n,a){var e=0;if(n.hasChildren()){for(var t in n.children){var r=n.children[t];r.hasChildren()&&(r.r=Qi(r,a))}e=sd(Object.values(n.children),a)}return e}function ld(n,a){Qi(n,a);for(var e in n.children){var t=n.children[e];t.applyPositionToChildren()}}function Ji(n,a,e){if(!ed(a))throw new Error("graphology-layout/circlepack: the given graph is not a valid graphology instance.");e=Ju(e,nd);var t={},r={},i=a.nodes(),o=e.center,s=e.hierarchyAttributes,l=td.createShuffleInPlace(e.rng),u=e.scale,d=new ke;a.forEachNode(function(m,p){var v=p.size?p.size:1,y=new ke(m,null,null,v),T=d;s.forEach(function(_){var E=p[_];T=T.getChild(E)}),T.addChild(m,y)}),ld(d,l),Yi(a,d,t);var c=i.length,h,f,g;for(g=0;g<c;g++){var b=i[g];h=o+u*t[b].x,f=o+u*t[b].y,r[b]={x:h,y:f},n&&(a.setNodeAttribute(b,e.attributes.x,h),a.setNodeAttribute(b,e.attributes.y,f))}return r}var eo=Ji.bind(null,!1);eo.assign=Ji.bind(null,!0);to.exports=eo});var ir=Ie(ca=>{function ud(n){return typeof n!="number"||isNaN(n)?1:n}function dd(n,a){var e={},t=function(o){return typeof o>"u"?a:o};typeof a=="function"&&(t=a);var r=function(o){return t(o[n])},i=function(){return t(void 0)};return typeof n=="string"?(e.fromAttributes=r,e.fromGraph=function(o,s){return r(o.getNodeAttributes(s))},e.fromEntry=function(o,s){return r(s)}):typeof n=="function"?(e.fromAttributes=function(){throw new Error("graphology-utils/getters/createNodeValueGetter: irrelevant usage.")},e.fromGraph=function(o,s){return t(n(s,o.getNodeAttributes(s)))},e.fromEntry=function(o,s){return t(n(o,s))}):(e.fromAttributes=i,e.fromGraph=i,e.fromEntry=i),e}function ao(n,a){var e={},t=function(o){return typeof o>"u"?a:o};typeof a=="function"&&(t=a);var r=function(o){return t(o[n])},i=function(){return t(void 0)};return typeof n=="string"?(e.fromAttributes=r,e.fromGraph=function(o,s){return r(o.getEdgeAttributes(s))},e.fromEntry=function(o,s){return r(s)},e.fromPartialEntry=e.fromEntry,e.fromMinimalEntry=e.fromEntry):typeof n=="function"?(e.fromAttributes=function(){throw new Error("graphology-utils/getters/createEdgeValueGetter: irrelevant usage.")},e.fromGraph=function(o,s){var l=o.extremities(s);return t(n(s,o.getEdgeAttributes(s),l[0],l[1],o.getNodeAttributes(l[0]),o.getNodeAttributes(l[1]),o.isUndirected(s)))},e.fromEntry=function(o,s,l,u,d,c,h){return t(n(o,s,l,u,d,c,h))},e.fromPartialEntry=function(o,s,l,u){return t(n(o,s,l,u))},e.fromMinimalEntry=function(o,s){return t(n(o,s))}):(e.fromAttributes=i,e.fromGraph=i,e.fromEntry=i,e.fromMinimalEntry=i),e}ca.createNodeValueGetter=dd;ca.createEdgeValueGetter=ao;ca.createEdgeWeightGetter=function(n){return ao(n,ud)}});var lo=Ie((kg,so)=>{var xe=0,ve=1,ue=2,de=3,ut=4,dt=5,he=6,ro=7,ha=8,io=9,cd=0,hd=1,fd=2,Re=0,Be=1,Le=2,Ft=3,vt=4,ye=5,Pe=6,tt=7,nt=8,oo=3,Ye=10,gd=3,De=9,or=10;so.exports=function(a,e,t){var r,i,o,s,l,u,d,c,h,f,g=e.length,b=t.length,m=a.adjustSizes,p=a.barnesHutTheta*a.barnesHutTheta,v,y,T,_,E,A,R,S=[];for(o=0;o<g;o+=Ye)e[o+ut]=e[o+ue],e[o+dt]=e[o+de],e[o+ue]=0,e[o+de]=0;if(a.outboundAttractionDistribution){for(v=0,o=0;o<g;o+=Ye)v+=e[o+he];v/=g/Ye}if(a.barnesHutOptimize){var L=1/0,N=-1/0,C=1/0,I=-1/0,k,z,B;for(o=0;o<g;o+=Ye)L=Math.min(L,e[o+xe]),N=Math.max(N,e[o+xe]),C=Math.min(C,e[o+ve]),I=Math.max(I,e[o+ve]);var G=N-L,x=I-C;for(G>x?(C-=(G-x)/2,I=C+G):(L-=(x-G)/2,N=L+x),S[0+Re]=-1,S[0+Be]=(L+N)/2,S[0+Le]=(C+I)/2,S[0+Ft]=Math.max(N-L,I-C),S[0+vt]=-1,S[0+ye]=-1,S[0+Pe]=0,S[0+tt]=0,S[0+nt]=0,r=1,o=0;o<g;o+=Ye)for(i=0,B=oo;;)if(S[i+ye]>=0){e[o+xe]<S[i+Be]?e[o+ve]<S[i+Le]?k=S[i+ye]:k=S[i+ye]+De:e[o+ve]<S[i+Le]?k=S[i+ye]+De*2:k=S[i+ye]+De*3,S[i+tt]=(S[i+tt]*S[i+Pe]+e[o+xe]*e[o+he])/(S[i+Pe]+e[o+he]),S[i+nt]=(S[i+nt]*S[i+Pe]+e[o+ve]*e[o+he])/(S[i+Pe]+e[o+he]),S[i+Pe]+=e[o+he],i=k;continue}else if(S[i+Re]<0){S[i+Re]=o;break}else{if(S[i+ye]=r*De,c=S[i+Ft]/2,h=S[i+ye],S[h+Re]=-1,S[h+Be]=S[i+Be]-c,S[h+Le]=S[i+Le]-c,S[h+Ft]=c,S[h+vt]=h+De,S[h+ye]=-1,S[h+Pe]=0,S[h+tt]=0,S[h+nt]=0,h+=De,S[h+Re]=-1,S[h+Be]=S[i+Be]-c,S[h+Le]=S[i+Le]+c,S[h+Ft]=c,S[h+vt]=h+De,S[h+ye]=-1,S[h+Pe]=0,S[h+tt]=0,S[h+nt]=0,h+=De,S[h+Re]=-1,S[h+Be]=S[i+Be]+c,S[h+Le]=S[i+Le]-c,S[h+Ft]=c,S[h+vt]=h+De,S[h+ye]=-1,S[h+Pe]=0,S[h+tt]=0,S[h+nt]=0,h+=De,S[h+Re]=-1,S[h+Be]=S[i+Be]+c,S[h+Le]=S[i+Le]+c,S[h+Ft]=c,S[h+vt]=S[i+vt],S[h+ye]=-1,S[h+Pe]=0,S[h+tt]=0,S[h+nt]=0,r+=4,e[S[i+Re]+xe]<S[i+Be]?e[S[i+Re]+ve]<S[i+Le]?k=S[i+ye]:k=S[i+ye]+De:e[S[i+Re]+ve]<S[i+Le]?k=S[i+ye]+De*2:k=S[i+ye]+De*3,S[i+Pe]=e[S[i+Re]+he],S[i+tt]=e[S[i+Re]+xe],S[i+nt]=e[S[i+Re]+ve],S[k+Re]=S[i+Re],S[i+Re]=-1,e[o+xe]<S[i+Be]?e[o+ve]<S[i+Le]?z=S[i+ye]:z=S[i+ye]+De:e[o+ve]<S[i+Le]?z=S[i+ye]+De*2:z=S[i+ye]+De*3,k===z)if(B--){i=k;continue}else{B=oo;break}S[z+Re]=o;break}}if(a.barnesHutOptimize)for(y=a.scalingRatio,o=0;o<g;o+=Ye)for(i=0;;)if(S[i+ye]>=0)if(A=Math.pow(e[o+xe]-S[i+tt],2)+Math.pow(e[o+ve]-S[i+nt],2),f=S[i+Ft],4*f*f/A<p){if(T=e[o+xe]-S[i+tt],_=e[o+ve]-S[i+nt],m===!0?A>0?(R=y*e[o+he]*S[i+Pe]/A,e[o+ue]+=T*R,e[o+de]+=_*R):A<0&&(R=-y*e[o+he]*S[i+Pe]/Math.sqrt(A),e[o+ue]+=T*R,e[o+de]+=_*R):A>0&&(R=y*e[o+he]*S[i+Pe]/A,e[o+ue]+=T*R,e[o+de]+=_*R),i=S[i+vt],i<0)break;continue}else{i=S[i+ye];continue}else{if(u=S[i+Re],u>=0&&u!==o&&(T=e[o+xe]-e[u+xe],_=e[o+ve]-e[u+ve],A=T*T+_*_,m===!0?A>0?(R=y*e[o+he]*e[u+he]/A,e[o+ue]+=T*R,e[o+de]+=_*R):A<0&&(R=-y*e[o+he]*e[u+he]/Math.sqrt(A),e[o+ue]+=T*R,e[o+de]+=_*R):A>0&&(R=y*e[o+he]*e[u+he]/A,e[o+ue]+=T*R,e[o+de]+=_*R)),i=S[i+vt],i<0)break;continue}else for(y=a.scalingRatio,s=0;s<g;s+=Ye)for(l=0;l<s;l+=Ye)T=e[s+xe]-e[l+xe],_=e[s+ve]-e[l+ve],m===!0?(A=Math.sqrt(T*T+_*_)-e[s+ha]-e[l+ha],A>0?(R=y*e[s+he]*e[l+he]/A/A,e[s+ue]+=T*R,e[s+de]+=_*R,e[l+ue]-=T*R,e[l+de]-=_*R):A<0&&(R=100*y*e[s+he]*e[l+he],e[s+ue]+=T*R,e[s+de]+=_*R,e[l+ue]-=T*R,e[l+de]-=_*R)):(A=Math.sqrt(T*T+_*_),A>0&&(R=y*e[s+he]*e[l+he]/A/A,e[s+ue]+=T*R,e[s+de]+=_*R,e[l+ue]-=T*R,e[l+de]-=_*R));for(h=a.gravity/a.scalingRatio,y=a.scalingRatio,o=0;o<g;o+=Ye)R=0,T=e[o+xe],_=e[o+ve],A=Math.sqrt(Math.pow(T,2)+Math.pow(_,2)),a.strongGravityMode?A>0&&(R=y*e[o+he]*h):A>0&&(R=y*e[o+he]*h/A),e[o+ue]-=T*R,e[o+de]-=_*R;for(y=1*(a.outboundAttractionDistribution?v:1),d=0;d<b;d+=gd)s=t[d+cd],l=t[d+hd],c=t[d+fd],E=Math.pow(c,a.edgeWeightInfluence),T=e[s+xe]-e[l+xe],_=e[s+ve]-e[l+ve],m===!0?(A=Math.sqrt(T*T+_*_)-e[s+ha]-e[l+ha],a.linLogMode?a.outboundAttractionDistribution?A>0&&(R=-y*E*Math.log(1+A)/A/e[s+he]):A>0&&(R=-y*E*Math.log(1+A)/A):a.outboundAttractionDistribution?A>0&&(R=-y*E/e[s+he]):A>0&&(R=-y*E)):(A=Math.sqrt(Math.pow(T,2)+Math.pow(_,2)),a.linLogMode?a.outboundAttractionDistribution?A>0&&(R=-y*E*Math.log(1+A)/A/e[s+he]):A>0&&(R=-y*E*Math.log(1+A)/A):a.outboundAttractionDistribution?(A=1,R=-y*E/e[s+he]):(A=1,R=-y*E)),A>0&&(e[s+ue]+=T*R,e[s+de]+=_*R,e[l+ue]-=T*R,e[l+de]-=_*R);var F,U,O,D,j,V;if(m===!0)for(o=0;o<g;o+=Ye)e[o+io]!==1&&(F=Math.sqrt(Math.pow(e[o+ue],2)+Math.pow(e[o+de],2)),F>or&&(e[o+ue]=e[o+ue]*or/F,e[o+de]=e[o+de]*or/F),U=e[o+he]*Math.sqrt((e[o+ut]-e[o+ue])*(e[o+ut]-e[o+ue])+(e[o+dt]-e[o+de])*(e[o+dt]-e[o+de])),O=Math.sqrt((e[o+ut]+e[o+ue])*(e[o+ut]+e[o+ue])+(e[o+dt]+e[o+de])*(e[o+dt]+e[o+de]))/2,D=.1*Math.log(1+O)/(1+Math.sqrt(U)),j=e[o+xe]+e[o+ue]*(D/a.slowDown),e[o+xe]=j,V=e[o+ve]+e[o+de]*(D/a.slowDown),e[o+ve]=V);else for(o=0;o<g;o+=Ye)e[o+io]!==1&&(U=e[o+he]*Math.sqrt((e[o+ut]-e[o+ue])*(e[o+ut]-e[o+ue])+(e[o+dt]-e[o+de])*(e[o+dt]-e[o+de])),O=Math.sqrt((e[o+ut]+e[o+ue])*(e[o+ut]+e[o+ue])+(e[o+dt]+e[o+de])*(e[o+dt]+e[o+de]))/2,D=e[o+ro]*Math.log(1+O)/(1+Math.sqrt(U)),e[o+ro]=Math.min(1,Math.sqrt(D*(Math.pow(e[o+ue],2)+Math.pow(e[o+de],2))/(1+Math.sqrt(U)))),j=e[o+xe]+e[o+ue]*(D/a.slowDown),e[o+xe]=j,V=e[o+ve]+e[o+de]*(D/a.slowDown),e[o+ve]=V);return{}}});var sr=Ie(mt=>{var Cn=10,uo=3;mt.assign=function(n){n=n||{};var a=Array.prototype.slice.call(arguments).slice(1),e,t,r;for(e=0,r=a.length;e<r;e++)if(a[e])for(t in a[e])n[t]=a[e][t];return n};mt.validateSettings=function(n){return"linLogMode"in n&&typeof n.linLogMode!="boolean"?{message:"the `linLogMode` setting should be a boolean."}:"outboundAttractionDistribution"in n&&typeof n.outboundAttractionDistribution!="boolean"?{message:"the `outboundAttractionDistribution` setting should be a boolean."}:"adjustSizes"in n&&typeof n.adjustSizes!="boolean"?{message:"the `adjustSizes` setting should be a boolean."}:"edgeWeightInfluence"in n&&typeof n.edgeWeightInfluence!="number"?{message:"the `edgeWeightInfluence` setting should be a number."}:"scalingRatio"in n&&!(typeof n.scalingRatio=="number"&&n.scalingRatio>=0)?{message:"the `scalingRatio` setting should be a number >= 0."}:"strongGravityMode"in n&&typeof n.strongGravityMode!="boolean"?{message:"the `strongGravityMode` setting should be a boolean."}:"gravity"in n&&!(typeof n.gravity=="number"&&n.gravity>=0)?{message:"the `gravity` setting should be a number >= 0."}:"slowDown"in n&&!(typeof n.slowDown=="number"||n.slowDown>=0)?{message:"the `slowDown` setting should be a number >= 0."}:"barnesHutOptimize"in n&&typeof n.barnesHutOptimize!="boolean"?{message:"the `barnesHutOptimize` setting should be a boolean."}:"barnesHutTheta"in n&&!(typeof n.barnesHutTheta=="number"&&n.barnesHutTheta>=0)?{message:"the `barnesHutTheta` setting should be a number >= 0."}:null};mt.graphToByteArrays=function(n,a){var e=n.order,t=n.size,r={},i,o=new Float32Array(e*Cn),s=new Float32Array(t*uo);return i=0,n.forEachNode(function(l,u){r[l]=i,o[i]=u.x,o[i+1]=u.y,o[i+2]=0,o[i+3]=0,o[i+4]=0,o[i+5]=0,o[i+6]=1,o[i+7]=1,o[i+8]=u.size||1,o[i+9]=u.fixed?1:0,i+=Cn}),i=0,n.forEachEdge(function(l,u,d,c,h,f,g){var b=r[d],m=r[c],p=a(l,u,d,c,h,f,g);o[b+6]+=p,o[m+6]+=p,s[i]=b,s[i+1]=m,s[i+2]=p,i+=uo}),{nodes:o,edges:s}};mt.assignLayoutChanges=function(n,a,e){var t=0;n.updateEachNodeAttributes(function(r,i){return i.x=a[t],i.y=a[t+1],t+=Cn,e?e(r,i):i})};mt.readGraphPositions=function(n,a){var e=0;n.forEachNode(function(t,r){a[e]=r.x,a[e+1]=r.y,e+=Cn})};mt.collectLayoutChanges=function(n,a,e){for(var t=n.nodes(),r={},i=0,o=0,s=a.length;i<s;i+=Cn){if(e){var l=Object.assign({},n.getNodeAttributes(t[o]));l.x=a[i],l.y=a[i+1],l=e(t[o],l),r[t[o]]={x:l.x,y:l.y}}else r[t[o]]={x:a[i],y:a[i+1]};o++}return r};mt.createWorker=function(a){var e=window.URL||window.webkitURL,t=a.toString(),r=e.createObjectURL(new Blob(["("+t+").call(this);"],{type:"text/javascript"})),i=new Worker(r);return e.revokeObjectURL(r),i}});var lr=Ie((Fg,co)=>{co.exports={linLogMode:!1,outboundAttractionDistribution:!1,adjustSizes:!1,edgeWeightInfluence:1,scalingRatio:1,strongGravityMode:!1,gravity:1,slowDown:1,barnesHutOptimize:!1,barnesHutTheta:.5}});var go=Ie((Ig,fo)=>{var pd=en(),vd=ir().createEdgeWeightGetter,md=lo(),Ln=sr(),bd=lr();function ho(n,a,e){if(!pd(a))throw new Error("graphology-layout-forceatlas2: the given graph is not a valid graphology instance.");typeof e=="number"&&(e={iterations:e});var t=e.iterations;if(typeof t!="number")throw new Error("graphology-layout-forceatlas2: invalid number of iterations.");if(t<=0)throw new Error("graphology-layout-forceatlas2: you should provide a positive number of iterations.");var r=vd("getEdgeWeight"in e?e.getEdgeWeight:"weight").fromEntry,i=typeof e.outputReducer=="function"?e.outputReducer:null,o=Ln.assign({},bd,e.settings),s=Ln.validateSettings(o);if(s)throw new Error("graphology-layout-forceatlas2: "+s.message);var l=Ln.graphToByteArrays(a,r),u;for(u=0;u<t;u++)md(o,l.nodes,l.edges);if(n){Ln.assignLayoutChanges(a,l.nodes,i);return}return Ln.collectLayoutChanges(a,l.nodes)}function yd(n){var a=typeof n=="number"?n:n.order;return{barnesHutOptimize:a>2e3,strongGravityMode:!0,gravity:.05,scalingRatio:10,slowDown:1+Math.log(a)}}var ur=ho.bind(null,!1);ur.assign=ho.bind(null,!0);ur.inferSettings=yd;fo.exports=ur});var vo=Ie((Gg,po)=>{po.exports=function(){var a,e,t={};(function(){var i=0,o=1,s=2,l=3,u=4,d=5,c=6,h=7,f=8,g=9,b=0,m=1,p=2,v=0,y=1,T=2,_=3,E=4,A=5,R=6,S=7,L=8,N=3,C=10,I=3,k=9,z=10;t.exports=function(G,x,F){var U,O,D,j,V,ee,Se,ce,Q,Je,we=x.length,Ct=F.length,Ve=G.adjustSizes,Ka=G.barnesHutTheta*G.barnesHutTheta,Ht,pe,se,le,je,ne,Z,W=[];for(D=0;D<we;D+=C)x[D+u]=x[D+s],x[D+d]=x[D+l],x[D+s]=0,x[D+l]=0;if(G.outboundAttractionDistribution){for(Ht=0,D=0;D<we;D+=C)Ht+=x[D+c];Ht/=we/C}if(G.barnesHutOptimize){var Lt=1/0,$t=-1/0,kt=1/0,qt=-1/0,Oe,Vt,Za;for(D=0;D<we;D+=C)Lt=Math.min(Lt,x[D+i]),$t=Math.max($t,x[D+i]),kt=Math.min(kt,x[D+o]),qt=Math.max(qt,x[D+o]);var Zn=$t-Lt,Qn=qt-kt;for(Zn>Qn?(kt-=(Zn-Qn)/2,qt=kt+Zn):(Lt-=(Qn-Zn)/2,$t=Lt+Qn),W[0+v]=-1,W[0+y]=(Lt+$t)/2,W[0+T]=(kt+qt)/2,W[0+_]=Math.max($t-Lt,qt-kt),W[0+E]=-1,W[0+A]=-1,W[0+R]=0,W[0+S]=0,W[0+L]=0,U=1,D=0;D<we;D+=C)for(O=0,Za=N;;)if(W[O+A]>=0){x[D+i]<W[O+y]?x[D+o]<W[O+T]?Oe=W[O+A]:Oe=W[O+A]+k:x[D+o]<W[O+T]?Oe=W[O+A]+k*2:Oe=W[O+A]+k*3,W[O+S]=(W[O+S]*W[O+R]+x[D+i]*x[D+c])/(W[O+R]+x[D+c]),W[O+L]=(W[O+L]*W[O+R]+x[D+o]*x[D+c])/(W[O+R]+x[D+c]),W[O+R]+=x[D+c],O=Oe;continue}else if(W[O+v]<0){W[O+v]=D;break}else{if(W[O+A]=U*k,ce=W[O+_]/2,Q=W[O+A],W[Q+v]=-1,W[Q+y]=W[O+y]-ce,W[Q+T]=W[O+T]-ce,W[Q+_]=ce,W[Q+E]=Q+k,W[Q+A]=-1,W[Q+R]=0,W[Q+S]=0,W[Q+L]=0,Q+=k,W[Q+v]=-1,W[Q+y]=W[O+y]-ce,W[Q+T]=W[O+T]+ce,W[Q+_]=ce,W[Q+E]=Q+k,W[Q+A]=-1,W[Q+R]=0,W[Q+S]=0,W[Q+L]=0,Q+=k,W[Q+v]=-1,W[Q+y]=W[O+y]+ce,W[Q+T]=W[O+T]-ce,W[Q+_]=ce,W[Q+E]=Q+k,W[Q+A]=-1,W[Q+R]=0,W[Q+S]=0,W[Q+L]=0,Q+=k,W[Q+v]=-1,W[Q+y]=W[O+y]+ce,W[Q+T]=W[O+T]+ce,W[Q+_]=ce,W[Q+E]=W[O+E],W[Q+A]=-1,W[Q+R]=0,W[Q+S]=0,W[Q+L]=0,U+=4,x[W[O+v]+i]<W[O+y]?x[W[O+v]+o]<W[O+T]?Oe=W[O+A]:Oe=W[O+A]+k:x[W[O+v]+o]<W[O+T]?Oe=W[O+A]+k*2:Oe=W[O+A]+k*3,W[O+R]=x[W[O+v]+c],W[O+S]=x[W[O+v]+i],W[O+L]=x[W[O+v]+o],W[Oe+v]=W[O+v],W[O+v]=-1,x[D+i]<W[O+y]?x[D+o]<W[O+T]?Vt=W[O+A]:Vt=W[O+A]+k:x[D+o]<W[O+T]?Vt=W[O+A]+k*2:Vt=W[O+A]+k*3,Oe===Vt)if(Za--){O=Oe;continue}else{Za=N;break}W[Vt+v]=D;break}}if(G.barnesHutOptimize)for(pe=G.scalingRatio,D=0;D<we;D+=C)for(O=0;;)if(W[O+A]>=0)if(ne=Math.pow(x[D+i]-W[O+S],2)+Math.pow(x[D+o]-W[O+L],2),Je=W[O+_],4*Je*Je/ne<Ka){if(se=x[D+i]-W[O+S],le=x[D+o]-W[O+L],Ve===!0?ne>0?(Z=pe*x[D+c]*W[O+R]/ne,x[D+s]+=se*Z,x[D+l]+=le*Z):ne<0&&(Z=-pe*x[D+c]*W[O+R]/Math.sqrt(ne),x[D+s]+=se*Z,x[D+l]+=le*Z):ne>0&&(Z=pe*x[D+c]*W[O+R]/ne,x[D+s]+=se*Z,x[D+l]+=le*Z),O=W[O+E],O<0)break;continue}else{O=W[O+A];continue}else{if(ee=W[O+v],ee>=0&&ee!==D&&(se=x[D+i]-x[ee+i],le=x[D+o]-x[ee+o],ne=se*se+le*le,Ve===!0?ne>0?(Z=pe*x[D+c]*x[ee+c]/ne,x[D+s]+=se*Z,x[D+l]+=le*Z):ne<0&&(Z=-pe*x[D+c]*x[ee+c]/Math.sqrt(ne),x[D+s]+=se*Z,x[D+l]+=le*Z):ne>0&&(Z=pe*x[D+c]*x[ee+c]/ne,x[D+s]+=se*Z,x[D+l]+=le*Z)),O=W[O+E],O<0)break;continue}else for(pe=G.scalingRatio,j=0;j<we;j+=C)for(V=0;V<j;V+=C)se=x[j+i]-x[V+i],le=x[j+o]-x[V+o],Ve===!0?(ne=Math.sqrt(se*se+le*le)-x[j+f]-x[V+f],ne>0?(Z=pe*x[j+c]*x[V+c]/ne/ne,x[j+s]+=se*Z,x[j+l]+=le*Z,x[V+s]-=se*Z,x[V+l]-=le*Z):ne<0&&(Z=100*pe*x[j+c]*x[V+c],x[j+s]+=se*Z,x[j+l]+=le*Z,x[V+s]-=se*Z,x[V+l]-=le*Z)):(ne=Math.sqrt(se*se+le*le),ne>0&&(Z=pe*x[j+c]*x[V+c]/ne/ne,x[j+s]+=se*Z,x[j+l]+=le*Z,x[V+s]-=se*Z,x[V+l]-=le*Z));for(Q=G.gravity/G.scalingRatio,pe=G.scalingRatio,D=0;D<we;D+=C)Z=0,se=x[D+i],le=x[D+o],ne=Math.sqrt(Math.pow(se,2)+Math.pow(le,2)),G.strongGravityMode?ne>0&&(Z=pe*x[D+c]*Q):ne>0&&(Z=pe*x[D+c]*Q/ne),x[D+s]-=se*Z,x[D+l]-=le*Z;for(pe=1*(G.outboundAttractionDistribution?Ht:1),Se=0;Se<Ct;Se+=I)j=F[Se+b],V=F[Se+m],ce=F[Se+p],je=Math.pow(ce,G.edgeWeightInfluence),se=x[j+i]-x[V+i],le=x[j+o]-x[V+o],Ve===!0?(ne=Math.sqrt(se*se+le*le)-x[j+f]-x[V+f],G.linLogMode?G.outboundAttractionDistribution?ne>0&&(Z=-pe*je*Math.log(1+ne)/ne/x[j+c]):ne>0&&(Z=-pe*je*Math.log(1+ne)/ne):G.outboundAttractionDistribution?ne>0&&(Z=-pe*je/x[j+c]):ne>0&&(Z=-pe*je)):(ne=Math.sqrt(Math.pow(se,2)+Math.pow(le,2)),G.linLogMode?G.outboundAttractionDistribution?ne>0&&(Z=-pe*je*Math.log(1+ne)/ne/x[j+c]):ne>0&&(Z=-pe*je*Math.log(1+ne)/ne):G.outboundAttractionDistribution?(ne=1,Z=-pe*je/x[j+c]):(ne=1,Z=-pe*je)),ne>0&&(x[j+s]+=se*Z,x[j+l]+=le*Z,x[V+s]-=se*Z,x[V+l]-=le*Z);var Jn,Sn,ea,Pt,ta,na;if(Ve===!0)for(D=0;D<we;D+=C)x[D+g]!==1&&(Jn=Math.sqrt(Math.pow(x[D+s],2)+Math.pow(x[D+l],2)),Jn>z&&(x[D+s]=x[D+s]*z/Jn,x[D+l]=x[D+l]*z/Jn),Sn=x[D+c]*Math.sqrt((x[D+u]-x[D+s])*(x[D+u]-x[D+s])+(x[D+d]-x[D+l])*(x[D+d]-x[D+l])),ea=Math.sqrt((x[D+u]+x[D+s])*(x[D+u]+x[D+s])+(x[D+d]+x[D+l])*(x[D+d]+x[D+l]))/2,Pt=.1*Math.log(1+ea)/(1+Math.sqrt(Sn)),ta=x[D+i]+x[D+s]*(Pt/G.slowDown),x[D+i]=ta,na=x[D+o]+x[D+l]*(Pt/G.slowDown),x[D+o]=na);else for(D=0;D<we;D+=C)x[D+g]!==1&&(Sn=x[D+c]*Math.sqrt((x[D+u]-x[D+s])*(x[D+u]-x[D+s])+(x[D+d]-x[D+l])*(x[D+d]-x[D+l])),ea=Math.sqrt((x[D+u]+x[D+s])*(x[D+u]+x[D+s])+(x[D+d]+x[D+l])*(x[D+d]+x[D+l]))/2,Pt=x[D+h]*Math.log(1+ea)/(1+Math.sqrt(Sn)),x[D+h]=Math.min(1,Math.sqrt(Pt*(Math.pow(x[D+s],2)+Math.pow(x[D+l],2))/(1+Math.sqrt(Sn)))),ta=x[D+i]+x[D+s]*(Pt/G.slowDown),x[D+i]=ta,na=x[D+o]+x[D+l]*(Pt/G.slowDown),x[D+o]=na);return{}}})();var r=t.exports;self.addEventListener("message",function(i){var o=i.data;a=new Float32Array(o.nodes),o.edges&&(e=new Float32Array(o.edges)),r(o.settings,a,e),self.postMessage({nodes:a.buffer},[a.buffer])})}});var bo=Ie((zg,mo)=>{var _d=vo(),xd=en(),Td=ir().createEdgeWeightGetter,tn=sr(),Ed=lr();function bt(n,a){if(a=a||{},!xd(n))throw new Error("graphology-layout-forceatlas2/worker: the given graph is not a valid graphology instance.");var e=Td("getEdgeWeight"in a?a.getEdgeWeight:"weight").fromEntry,t=tn.assign({},Ed,a.settings),r=tn.validateSettings(t);if(r)throw new Error("graphology-layout-forceatlas2/worker: "+r.message);this.worker=null,this.graph=n,this.settings=t,this.getEdgeWeight=e,this.matrices=null,this.running=!1,this.killed=!1,this.outputReducer=typeof a.outputReducer=="function"?a.outputReducer:null,this.handleMessage=this.handleMessage.bind(this);var i=void 0,o=this;this.handleGraphUpdate=function(){o.worker&&o.worker.terminate(),i&&clearTimeout(i),i=setTimeout(function(){i=void 0,o.spawnWorker()},0)},n.on("nodeAdded",this.handleGraphUpdate),n.on("edgeAdded",this.handleGraphUpdate),n.on("nodeDropped",this.handleGraphUpdate),n.on("edgeDropped",this.handleGraphUpdate),this.spawnWorker()}bt.prototype.isRunning=function(){return this.running};bt.prototype.spawnWorker=function(){this.worker&&this.worker.terminate(),this.worker=tn.createWorker(_d),this.worker.addEventListener("message",this.handleMessage),this.running&&(this.running=!1,this.start())};bt.prototype.handleMessage=function(n){if(this.running){var a=new Float32Array(n.data.nodes);tn.assignLayoutChanges(this.graph,a,this.outputReducer),this.outputReducer&&tn.readGraphPositions(this.graph,a),this.matrices.nodes=a,this.askForIterations()}};bt.prototype.askForIterations=function(n){var a=this.matrices,e={settings:this.settings,nodes:a.nodes.buffer},t=[a.nodes.buffer];return n&&(e.edges=a.edges.buffer,t.push(a.edges.buffer)),this.worker.postMessage(e,t),this};bt.prototype.start=function(){if(this.killed)throw new Error("graphology-layout-forceatlas2/worker.start: layout was killed.");return this.running?this:(this.matrices=tn.graphToByteArrays(this.graph,this.getEdgeWeight),this.running=!0,this.askForIterations(!0),this)};bt.prototype.stop=function(){return this.running=!1,this};bt.prototype.kill=function(){if(this.killed)return this;this.running=!1,this.killed=!0,this.matrices=null,this.worker.terminate(),this.graph.removeListener("nodeAdded",this.handleGraphUpdate),this.graph.removeListener("edgeAdded",this.handleGraphUpdate),this.graph.removeListener("nodeDropped",this.handleGraphUpdate),this.graph.removeListener("edgeDropped",this.handleGraphUpdate)};mo.exports=bt});var Si=et(Xt(),1);function Vl(){let n=arguments[0];for(let a=1,e=arguments.length;a<e;a++)if(arguments[a])for(let t in arguments[a])n[t]=arguments[a][t];return n}var Te=Vl;typeof Object.assign=="function"&&(Te=Object.assign);function We(n,a,e,t){let r=n._nodes.get(a),i=null;return r&&(t==="mixed"?i=r.out&&r.out[e]||r.undirected&&r.undirected[e]:t==="directed"?i=r.out&&r.out[e]:i=r.undirected&&r.undirected[e]),i}function Ae(n){return typeof n=="object"&&n!==null}function Ri(n){let a;for(a in n)return!1;return!0}function Me(n,a,e){Object.defineProperty(n,a,{enumerable:!1,configurable:!1,writable:!0,value:e})}function Xe(n,a,e){let t={enumerable:!0,configurable:!0};typeof e=="function"?t.get=e:(t.value=e,t.writable=!1),Object.defineProperty(n,a,t)}function xi(n){return!(!Ae(n)||n.attributes&&!Array.isArray(n.attributes))}function jl(){let n=Math.floor(Math.random()*256)&255;return()=>n++}function st(){let n=arguments,a=null,e=-1;return{[Symbol.iterator](){return this},next(){let t=null;do{if(a===null){if(e++,e>=n.length)return{done:!0};a=n[e][Symbol.iterator]()}if(t=a.next(),t.done){a=null;continue}break}while(!0);return t}}}function Zt(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}var wn=class extends Error{constructor(a){super(),this.name="GraphError",this.message=a}},X=class n extends wn{constructor(a){super(a),this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,n.prototype.constructor)}},q=class n extends wn{constructor(a){super(a),this.name="NotFoundGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,n.prototype.constructor)}},te=class n extends wn{constructor(a){super(a),this.name="UsageGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,n.prototype.constructor)}};function Ai(n,a){this.key=n,this.attributes=a,this.clear()}Ai.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function wi(n,a){this.key=n,this.attributes=a,this.clear()}wi.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function Di(n,a){this.key=n,this.attributes=a,this.clear()}Di.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function Qt(n,a,e,t,r){this.key=a,this.attributes=r,this.undirected=n,this.source=e,this.target=t}Qt.prototype.attach=function(){let n="out",a="in";this.undirected&&(n=a="undirected");let e=this.source.key,t=this.target.key;this.source[n][t]=this,!(this.undirected&&e===t)&&(this.target[a][e]=this)};Qt.prototype.attachMulti=function(){let n="out",a="in",e=this.source.key,t=this.target.key;this.undirected&&(n=a="undirected");let r=this.source[n],i=r[t];if(typeof i>"u"){r[t]=this,this.undirected&&e===t||(this.target[a][e]=this);return}i.previous=this,this.next=i,r[t]=this,this.target[a][e]=this};Qt.prototype.detach=function(){let n=this.source.key,a=this.target.key,e="out",t="in";this.undirected&&(e=t="undirected"),delete this.source[e][a],delete this.target[t][n]};Qt.prototype.detachMulti=function(){let n=this.source.key,a=this.target.key,e="out",t="in";this.undirected&&(e=t="undirected"),this.previous===void 0?this.next===void 0?(delete this.source[e][a],delete this.target[t][n]):(this.next.previous=void 0,this.source[e][a]=this.next,this.target[t][n]=this.next):(this.previous.next=this.next,this.next!==void 0&&(this.next.previous=this.previous))};var Ci=0,Li=1,Xl=2,ki=3;function lt(n,a,e,t,r,i,o){let s,l,u,d;if(t=""+t,e===Ci){if(s=n._nodes.get(t),!s)throw new q(`Graph.${a}: could not find the "${t}" node in the graph.`);u=r,d=i}else if(e===ki){if(r=""+r,l=n._edges.get(r),!l)throw new q(`Graph.${a}: could not find the "${r}" edge in the graph.`);let c=l.source.key,h=l.target.key;if(t===c)s=l.target;else if(t===h)s=l.source;else throw new q(`Graph.${a}: the "${t}" node is not attached to the "${r}" edge (${c}, ${h}).`);u=i,d=o}else{if(l=n._edges.get(t),!l)throw new q(`Graph.${a}: could not find the "${t}" edge in the graph.`);e===Li?s=l.source:s=l.target,u=r,d=i}return[s,u,d]}function Yl(n,a,e){n.prototype[a]=function(t,r,i){let[o,s]=lt(this,a,e,t,r,i);return o.attributes[s]}}function Kl(n,a,e){n.prototype[a]=function(t,r){let[i]=lt(this,a,e,t,r);return i.attributes}}function Zl(n,a,e){n.prototype[a]=function(t,r,i){let[o,s]=lt(this,a,e,t,r,i);return o.attributes.hasOwnProperty(s)}}function Ql(n,a,e){n.prototype[a]=function(t,r,i,o){let[s,l,u]=lt(this,a,e,t,r,i,o);return s.attributes[l]=u,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function Jl(n,a,e){n.prototype[a]=function(t,r,i,o){let[s,l,u]=lt(this,a,e,t,r,i,o);if(typeof u!="function")throw new X(`Graph.${a}: updater should be a function.`);let d=s.attributes,c=u(d[l]);return d[l]=c,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function eu(n,a,e){n.prototype[a]=function(t,r,i){let[o,s]=lt(this,a,e,t,r,i);return delete o.attributes[s],this.emit("nodeAttributesUpdated",{key:o.key,type:"remove",attributes:o.attributes,name:s}),this}}function tu(n,a,e){n.prototype[a]=function(t,r,i){let[o,s]=lt(this,a,e,t,r,i);if(!Ae(s))throw new X(`Graph.${a}: provided attributes are not a plain object.`);return o.attributes=s,this.emit("nodeAttributesUpdated",{key:o.key,type:"replace",attributes:o.attributes}),this}}function nu(n,a,e){n.prototype[a]=function(t,r,i){let[o,s]=lt(this,a,e,t,r,i);if(!Ae(s))throw new X(`Graph.${a}: provided attributes are not a plain object.`);return Te(o.attributes,s),this.emit("nodeAttributesUpdated",{key:o.key,type:"merge",attributes:o.attributes,data:s}),this}}function au(n,a,e){n.prototype[a]=function(t,r,i){let[o,s]=lt(this,a,e,t,r,i);if(typeof s!="function")throw new X(`Graph.${a}: provided updater is not a function.`);return o.attributes=s(o.attributes),this.emit("nodeAttributesUpdated",{key:o.key,type:"update",attributes:o.attributes}),this}}var ru=[{name:n=>`get${n}Attribute`,attacher:Yl},{name:n=>`get${n}Attributes`,attacher:Kl},{name:n=>`has${n}Attribute`,attacher:Zl},{name:n=>`set${n}Attribute`,attacher:Ql},{name:n=>`update${n}Attribute`,attacher:Jl},{name:n=>`remove${n}Attribute`,attacher:eu},{name:n=>`replace${n}Attributes`,attacher:tu},{name:n=>`merge${n}Attributes`,attacher:nu},{name:n=>`update${n}Attributes`,attacher:au}];function iu(n){ru.forEach(function({name:a,attacher:e}){e(n,a("Node"),Ci),e(n,a("Source"),Li),e(n,a("Target"),Xl),e(n,a("Opposite"),ki)})}function ou(n,a,e){n.prototype[a]=function(t,r){let i;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new te(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new te(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+t,s=""+r;if(r=arguments[2],i=We(this,o,s,e),!i)throw new q(`Graph.${a}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(e!=="mixed")throw new te(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,i=this._edges.get(t),!i)throw new q(`Graph.${a}: could not find the "${t}" edge in the graph.`)}return i.attributes[r]}}function su(n,a,e){n.prototype[a]=function(t){let r;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new te(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new te(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+t,o=""+arguments[1];if(r=We(this,i,o,e),!r)throw new q(`Graph.${a}: could not find an edge for the given path ("${i}" - "${o}").`)}else{if(e!=="mixed")throw new te(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,r=this._edges.get(t),!r)throw new q(`Graph.${a}: could not find the "${t}" edge in the graph.`)}return r.attributes}}function lu(n,a,e){n.prototype[a]=function(t,r){let i;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new te(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new te(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+t,s=""+r;if(r=arguments[2],i=We(this,o,s,e),!i)throw new q(`Graph.${a}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(e!=="mixed")throw new te(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,i=this._edges.get(t),!i)throw new q(`Graph.${a}: could not find the "${t}" edge in the graph.`)}return i.attributes.hasOwnProperty(r)}}function uu(n,a,e){n.prototype[a]=function(t,r,i){let o;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new te(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new te(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+t,l=""+r;if(r=arguments[2],i=arguments[3],o=We(this,s,l,e),!o)throw new q(`Graph.${a}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(e!=="mixed")throw new te(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,o=this._edges.get(t),!o)throw new q(`Graph.${a}: could not find the "${t}" edge in the graph.`)}return o.attributes[r]=i,this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:r}),this}}function du(n,a,e){n.prototype[a]=function(t,r,i){let o;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new te(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new te(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+t,l=""+r;if(r=arguments[2],i=arguments[3],o=We(this,s,l,e),!o)throw new q(`Graph.${a}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(e!=="mixed")throw new te(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,o=this._edges.get(t),!o)throw new q(`Graph.${a}: could not find the "${t}" edge in the graph.`)}if(typeof i!="function")throw new X(`Graph.${a}: updater should be a function.`);return o.attributes[r]=i(o.attributes[r]),this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:r}),this}}function cu(n,a,e){n.prototype[a]=function(t,r){let i;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new te(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new te(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+t,s=""+r;if(r=arguments[2],i=We(this,o,s,e),!i)throw new q(`Graph.${a}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(e!=="mixed")throw new te(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,i=this._edges.get(t),!i)throw new q(`Graph.${a}: could not find the "${t}" edge in the graph.`)}return delete i.attributes[r],this.emit("edgeAttributesUpdated",{key:i.key,type:"remove",attributes:i.attributes,name:r}),this}}function hu(n,a,e){n.prototype[a]=function(t,r){let i;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new te(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new te(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+t,s=""+r;if(r=arguments[2],i=We(this,o,s,e),!i)throw new q(`Graph.${a}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(e!=="mixed")throw new te(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,i=this._edges.get(t),!i)throw new q(`Graph.${a}: could not find the "${t}" edge in the graph.`)}if(!Ae(r))throw new X(`Graph.${a}: provided attributes are not a plain object.`);return i.attributes=r,this.emit("edgeAttributesUpdated",{key:i.key,type:"replace",attributes:i.attributes}),this}}function fu(n,a,e){n.prototype[a]=function(t,r){let i;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new te(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new te(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+t,s=""+r;if(r=arguments[2],i=We(this,o,s,e),!i)throw new q(`Graph.${a}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(e!=="mixed")throw new te(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,i=this._edges.get(t),!i)throw new q(`Graph.${a}: could not find the "${t}" edge in the graph.`)}if(!Ae(r))throw new X(`Graph.${a}: provided attributes are not a plain object.`);return Te(i.attributes,r),this.emit("edgeAttributesUpdated",{key:i.key,type:"merge",attributes:i.attributes,data:r}),this}}function gu(n,a,e){n.prototype[a]=function(t,r){let i;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new te(`Graph.${a}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new te(`Graph.${a}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+t,s=""+r;if(r=arguments[2],i=We(this,o,s,e),!i)throw new q(`Graph.${a}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(e!=="mixed")throw new te(`Graph.${a}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,i=this._edges.get(t),!i)throw new q(`Graph.${a}: could not find the "${t}" edge in the graph.`)}if(typeof r!="function")throw new X(`Graph.${a}: provided updater is not a function.`);return i.attributes=r(i.attributes),this.emit("edgeAttributesUpdated",{key:i.key,type:"update",attributes:i.attributes}),this}}var pu=[{name:n=>`get${n}Attribute`,attacher:ou},{name:n=>`get${n}Attributes`,attacher:su},{name:n=>`has${n}Attribute`,attacher:lu},{name:n=>`set${n}Attribute`,attacher:uu},{name:n=>`update${n}Attribute`,attacher:du},{name:n=>`remove${n}Attribute`,attacher:cu},{name:n=>`replace${n}Attributes`,attacher:hu},{name:n=>`merge${n}Attributes`,attacher:fu},{name:n=>`update${n}Attributes`,attacher:gu}];function vu(n){pu.forEach(function({name:a,attacher:e}){e(n,a("Edge"),"mixed"),e(n,a("DirectedEdge"),"directed"),e(n,a("UndirectedEdge"),"undirected")})}var mu=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},{name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function bu(n,a,e,t){let r=!1;for(let i in a){if(i===t)continue;let o=a[i];if(r=e(o.key,o.attributes,o.source.key,o.target.key,o.source.attributes,o.target.attributes,o.undirected),n&&r)return o.key}}function yu(n,a,e,t){let r,i,o,s=!1;for(let l in a)if(l!==t){r=a[l];do{if(i=r.source,o=r.target,s=e(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected),n&&s)return r.key;r=r.next}while(r!==void 0)}}function Ja(n,a){let e=Object.keys(n),t=e.length,r,i=0;return{[Symbol.iterator](){return this},next(){do if(r)r=r.next;else{if(i>=t)return{done:!0};let o=e[i++];if(o===a){r=void 0;continue}r=n[o]}while(!r);return{done:!1,value:{edge:r.key,attributes:r.attributes,source:r.source.key,target:r.target.key,sourceAttributes:r.source.attributes,targetAttributes:r.target.attributes,undirected:r.undirected}}}}}function _u(n,a,e,t){let r=a[e];if(!r)return;let i=r.source,o=r.target;if(t(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected)&&n)return r.key}function xu(n,a,e,t){let r=a[e];if(!r)return;let i=!1;do{if(i=t(r.key,r.attributes,r.source.key,r.target.key,r.source.attributes,r.target.attributes,r.undirected),n&&i)return r.key;r=r.next}while(r!==void 0)}function er(n,a){let e=n[a];if(e.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!e)return{done:!0};let r={edge:e.key,attributes:e.attributes,source:e.source.key,target:e.target.key,sourceAttributes:e.source.attributes,targetAttributes:e.target.attributes,undirected:e.undirected};return e=e.next,{done:!1,value:r}}};let t=!1;return{[Symbol.iterator](){return this},next(){return t===!0?{done:!0}:(t=!0,{done:!1,value:{edge:e.key,attributes:e.attributes,source:e.source.key,target:e.target.key,sourceAttributes:e.source.attributes,targetAttributes:e.target.attributes,undirected:e.undirected}})}}}function Tu(n,a){if(n.size===0)return[];if(a==="mixed"||a===n.type)return Array.from(n._edges.keys());let e=a==="undirected"?n.undirectedSize:n.directedSize,t=new Array(e),r=a==="undirected",i=n._edges.values(),o=0,s,l;for(;s=i.next(),s.done!==!0;)l=s.value,l.undirected===r&&(t[o++]=l.key);return t}function Pi(n,a,e,t){if(a.size===0)return;let r=e!=="mixed"&&e!==a.type,i=e==="undirected",o,s,l=!1,u=a._edges.values();for(;o=u.next(),o.done!==!0;){if(s=o.value,r&&s.undirected!==i)continue;let{key:d,attributes:c,source:h,target:f}=s;if(l=t(d,c,h.key,f.key,h.attributes,f.attributes,s.undirected),n&&l)return d}}function Eu(n,a){if(n.size===0)return Zt();let e=a!=="mixed"&&a!==n.type,t=a==="undirected",r=n._edges.values();return{[Symbol.iterator](){return this},next(){let i,o;for(;;){if(i=r.next(),i.done)return i;if(o=i.value,!(e&&o.undirected!==t))break}return{value:{edge:o.key,attributes:o.attributes,source:o.source.key,target:o.target.key,sourceAttributes:o.source.attributes,targetAttributes:o.target.attributes,undirected:o.undirected},done:!1}}}}function tr(n,a,e,t,r,i){let o=a?yu:bu,s;if(e!=="undirected"&&(t!=="out"&&(s=o(n,r.in,i),n&&s)||t!=="in"&&(s=o(n,r.out,i,t?void 0:r.key),n&&s))||e!=="directed"&&(s=o(n,r.undirected,i),n&&s))return s}function Su(n,a,e,t){let r=[];return tr(!1,n,a,e,t,function(i){r.push(i)}),r}function Ru(n,a,e){let t=Zt();return n!=="undirected"&&(a!=="out"&&typeof e.in<"u"&&(t=st(t,Ja(e.in))),a!=="in"&&typeof e.out<"u"&&(t=st(t,Ja(e.out,a?void 0:e.key)))),n!=="directed"&&typeof e.undirected<"u"&&(t=st(t,Ja(e.undirected))),t}function nr(n,a,e,t,r,i,o){let s=e?xu:_u,l;if(a!=="undirected"&&(typeof r.in<"u"&&t!=="out"&&(l=s(n,r.in,i,o),n&&l)||typeof r.out<"u"&&t!=="in"&&(t||r.key!==i)&&(l=s(n,r.out,i,o),n&&l))||a!=="directed"&&typeof r.undirected<"u"&&(l=s(n,r.undirected,i,o),n&&l))return l}function Au(n,a,e,t,r){let i=[];return nr(!1,n,a,e,t,r,function(o){i.push(o)}),i}function wu(n,a,e,t){let r=Zt();return n!=="undirected"&&(typeof e.in<"u"&&a!=="out"&&t in e.in&&(r=st(r,er(e.in,t))),typeof e.out<"u"&&a!=="in"&&t in e.out&&(a||e.key!==t)&&(r=st(r,er(e.out,t)))),n!=="directed"&&typeof e.undirected<"u"&&t in e.undirected&&(r=st(r,er(e.undirected,t))),r}function Du(n,a){let{name:e,type:t,direction:r}=a;n.prototype[e]=function(i,o){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return[];if(!arguments.length)return Tu(this,t);if(arguments.length===1){i=""+i;let s=this._nodes.get(i);if(typeof s>"u")throw new q(`Graph.${e}: could not find the "${i}" node in the graph.`);return Su(this.multi,t==="mixed"?this.type:t,r,s)}if(arguments.length===2){i=""+i,o=""+o;let s=this._nodes.get(i);if(!s)throw new q(`Graph.${e}:  could not find the "${i}" source node in the graph.`);if(!this._nodes.has(o))throw new q(`Graph.${e}:  could not find the "${o}" target node in the graph.`);return Au(t,this.multi,r,s,o)}throw new X(`Graph.${e}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function Cu(n,a){let{name:e,type:t,direction:r}=a,i="forEach"+e[0].toUpperCase()+e.slice(1,-1);n.prototype[i]=function(u,d,c){if(!(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)){if(arguments.length===1)return c=u,Pi(!1,this,t,c);if(arguments.length===2){u=""+u,c=d;let h=this._nodes.get(u);if(typeof h>"u")throw new q(`Graph.${i}: could not find the "${u}" node in the graph.`);return tr(!1,this.multi,t==="mixed"?this.type:t,r,h,c)}if(arguments.length===3){u=""+u,d=""+d;let h=this._nodes.get(u);if(!h)throw new q(`Graph.${i}:  could not find the "${u}" source node in the graph.`);if(!this._nodes.has(d))throw new q(`Graph.${i}:  could not find the "${d}" target node in the graph.`);return nr(!1,t,this.multi,r,h,d,c)}throw new X(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)}};let o="map"+e[0].toUpperCase()+e.slice(1);n.prototype[o]=function(){let u=Array.prototype.slice.call(arguments),d=u.pop(),c;if(u.length===0){let h=0;t!=="directed"&&(h+=this.undirectedSize),t!=="undirected"&&(h+=this.directedSize),c=new Array(h);let f=0;u.push((g,b,m,p,v,y,T)=>{c[f++]=d(g,b,m,p,v,y,T)})}else c=[],u.push((h,f,g,b,m,p,v)=>{c.push(d(h,f,g,b,m,p,v))});return this[i].apply(this,u),c};let s="filter"+e[0].toUpperCase()+e.slice(1);n.prototype[s]=function(){let u=Array.prototype.slice.call(arguments),d=u.pop(),c=[];return u.push((h,f,g,b,m,p,v)=>{d(h,f,g,b,m,p,v)&&c.push(h)}),this[i].apply(this,u),c};let l="reduce"+e[0].toUpperCase()+e.slice(1);n.prototype[l]=function(){let u=Array.prototype.slice.call(arguments);if(u.length<2||u.length>4)throw new X(`Graph.${l}: invalid number of arguments (expecting 2, 3 or 4 and got ${u.length}).`);if(typeof u[u.length-1]=="function"&&typeof u[u.length-2]!="function")throw new X(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let d,c;u.length===2?(d=u[0],c=u[1],u=[]):u.length===3?(d=u[1],c=u[2],u=[u[0]]):u.length===4&&(d=u[2],c=u[3],u=[u[0],u[1]]);let h=c;return u.push((f,g,b,m,p,v,y)=>{h=d(h,f,g,b,m,p,v,y)}),this[i].apply(this,u),h}}function Lu(n,a){let{name:e,type:t,direction:r}=a,i="find"+e[0].toUpperCase()+e.slice(1,-1);n.prototype[i]=function(l,u,d){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return!1;if(arguments.length===1)return d=l,Pi(!0,this,t,d);if(arguments.length===2){l=""+l,d=u;let c=this._nodes.get(l);if(typeof c>"u")throw new q(`Graph.${i}: could not find the "${l}" node in the graph.`);return tr(!0,this.multi,t==="mixed"?this.type:t,r,c,d)}if(arguments.length===3){l=""+l,u=""+u;let c=this._nodes.get(l);if(!c)throw new q(`Graph.${i}:  could not find the "${l}" source node in the graph.`);if(!this._nodes.has(u))throw new q(`Graph.${i}:  could not find the "${u}" target node in the graph.`);return nr(!0,t,this.multi,r,c,u,d)}throw new X(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let o="some"+e[0].toUpperCase()+e.slice(1,-1);n.prototype[o]=function(){let l=Array.prototype.slice.call(arguments),u=l.pop();return l.push((c,h,f,g,b,m,p)=>u(c,h,f,g,b,m,p)),!!this[i].apply(this,l)};let s="every"+e[0].toUpperCase()+e.slice(1,-1);n.prototype[s]=function(){let l=Array.prototype.slice.call(arguments),u=l.pop();return l.push((c,h,f,g,b,m,p)=>!u(c,h,f,g,b,m,p)),!this[i].apply(this,l)}}function ku(n,a){let{name:e,type:t,direction:r}=a,i=e.slice(0,-1)+"Entries";n.prototype[i]=function(o,s){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return Zt();if(!arguments.length)return Eu(this,t);if(arguments.length===1){o=""+o;let l=this._nodes.get(o);if(!l)throw new q(`Graph.${i}: could not find the "${o}" node in the graph.`);return Ru(t,r,l)}if(arguments.length===2){o=""+o,s=""+s;let l=this._nodes.get(o);if(!l)throw new q(`Graph.${i}:  could not find the "${o}" source node in the graph.`);if(!this._nodes.has(s))throw new q(`Graph.${i}:  could not find the "${s}" target node in the graph.`);return wu(t,r,l,s)}throw new X(`Graph.${i}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function Pu(n){mu.forEach(a=>{Du(n,a),Cu(n,a),Lu(n,a),ku(n,a)})}var Fu=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function ua(){this.A=null,this.B=null}ua.prototype.wrap=function(n){this.A===null?this.A=n:this.B===null&&(this.B=n)};ua.prototype.has=function(n){return this.A!==null&&n in this.A||this.B!==null&&n in this.B};function Rn(n,a,e,t,r){for(let i in t){let o=t[i],s=o.source,l=o.target,u=s===e?l:s;if(a&&a.has(u.key))continue;let d=r(u.key,u.attributes);if(n&&d)return u.key}}function ar(n,a,e,t,r){if(a!=="mixed"){if(a==="undirected")return Rn(n,null,t,t.undirected,r);if(typeof e=="string")return Rn(n,null,t,t[e],r)}let i=new ua,o;if(a!=="undirected"){if(e!=="out"){if(o=Rn(n,null,t,t.in,r),n&&o)return o;i.wrap(t.in)}if(e!=="in"){if(o=Rn(n,i,t,t.out,r),n&&o)return o;i.wrap(t.out)}}if(a!=="directed"&&(o=Rn(n,i,t,t.undirected,r),n&&o))return o}function Iu(n,a,e){if(n!=="mixed"){if(n==="undirected")return Object.keys(e.undirected);if(typeof a=="string")return Object.keys(e[a])}let t=[];return ar(!1,n,a,e,function(r){t.push(r)}),t}function An(n,a,e){let t=Object.keys(e),r=t.length,i=0;return{[Symbol.iterator](){return this},next(){let o=null;do{if(i>=r)return n&&n.wrap(e),{done:!0};let s=e[t[i++]],l=s.source,u=s.target;if(o=l===a?u:l,n&&n.has(o.key)){o=null;continue}}while(o===null);return{done:!1,value:{neighbor:o.key,attributes:o.attributes}}}}}function Gu(n,a,e){if(n!=="mixed"){if(n==="undirected")return An(null,e,e.undirected);if(typeof a=="string")return An(null,e,e[a])}let t=Zt(),r=new ua;return n!=="undirected"&&(a!=="out"&&(t=st(t,An(r,e,e.in))),a!=="in"&&(t=st(t,An(r,e,e.out)))),n!=="directed"&&(t=st(t,An(r,e,e.undirected))),t}function zu(n,a){let{name:e,type:t,direction:r}=a;n.prototype[e]=function(i){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return[];i=""+i;let o=this._nodes.get(i);if(typeof o>"u")throw new q(`Graph.${e}: could not find the "${i}" node in the graph.`);return Iu(t==="mixed"?this.type:t,r,o)}}function Nu(n,a){let{name:e,type:t,direction:r}=a,i="forEach"+e[0].toUpperCase()+e.slice(1,-1);n.prototype[i]=function(u,d){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return;u=""+u;let c=this._nodes.get(u);if(typeof c>"u")throw new q(`Graph.${i}: could not find the "${u}" node in the graph.`);ar(!1,t==="mixed"?this.type:t,r,c,d)};let o="map"+e[0].toUpperCase()+e.slice(1);n.prototype[o]=function(u,d){let c=[];return this[i](u,(h,f)=>{c.push(d(h,f))}),c};let s="filter"+e[0].toUpperCase()+e.slice(1);n.prototype[s]=function(u,d){let c=[];return this[i](u,(h,f)=>{d(h,f)&&c.push(h)}),c};let l="reduce"+e[0].toUpperCase()+e.slice(1);n.prototype[l]=function(u,d,c){if(arguments.length<3)throw new X(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let h=c;return this[i](u,(f,g)=>{h=d(h,f,g)}),h}}function Ou(n,a){let{name:e,type:t,direction:r}=a,i=e[0].toUpperCase()+e.slice(1,-1),o="find"+i;n.prototype[o]=function(u,d){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return;u=""+u;let c=this._nodes.get(u);if(typeof c>"u")throw new q(`Graph.${o}: could not find the "${u}" node in the graph.`);return ar(!0,t==="mixed"?this.type:t,r,c,d)};let s="some"+i;n.prototype[s]=function(u,d){return!!this[o](u,d)};let l="every"+i;n.prototype[l]=function(u,d){return!this[o](u,(h,f)=>!d(h,f))}}function Mu(n,a){let{name:e,type:t,direction:r}=a,i=e.slice(0,-1)+"Entries";n.prototype[i]=function(o){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return Zt();o=""+o;let s=this._nodes.get(o);if(typeof s>"u")throw new q(`Graph.${i}: could not find the "${o}" node in the graph.`);return Gu(t==="mixed"?this.type:t,r,s)}}function Wu(n){Fu.forEach(a=>{zu(n,a),Nu(n,a),Ou(n,a),Mu(n,a)})}function ia(n,a,e,t,r){let i=t._nodes.values(),o=t.type,s,l,u,d,c,h,f;for(;s=i.next(),s.done!==!0;){let g=!1;if(l=s.value,o!=="undirected"){d=l.out;for(u in d){c=d[u];do{if(h=c.target,g=!0,f=r(l.key,h.key,l.attributes,h.attributes,c.key,c.attributes,c.undirected),n&&f)return c;c=c.next}while(c)}}if(o!=="directed"){d=l.undirected;for(u in d)if(!(a&&l.key>u)){c=d[u];do{if(h=c.target,h.key!==u&&(h=c.source),g=!0,f=r(l.key,h.key,l.attributes,h.attributes,c.key,c.attributes,c.undirected),n&&f)return c;c=c.next}while(c)}}if(e&&!g&&(f=r(l.key,null,l.attributes,null,null,null,null),n&&f))return null}}function Bu(n,a){let e={key:n};return Ri(a.attributes)||(e.attributes=Te({},a.attributes)),e}function Uu(n,a,e){let t={key:a,source:e.source.key,target:e.target.key};return Ri(e.attributes)||(t.attributes=Te({},e.attributes)),n==="mixed"&&e.undirected&&(t.undirected=!0),t}function Hu(n){if(!Ae(n))throw new X('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');if(!("key"in n))throw new X("Graph.import: serialized node is missing its key.");if("attributes"in n&&(!Ae(n.attributes)||n.attributes===null))throw new X("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function $u(n){if(!Ae(n))throw new X('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');if(!("source"in n))throw new X("Graph.import: serialized edge is missing its source.");if(!("target"in n))throw new X("Graph.import: serialized edge is missing its target.");if("attributes"in n&&(!Ae(n.attributes)||n.attributes===null))throw new X("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in n&&typeof n.undirected!="boolean")throw new X("Graph.import: invalid undirectedness information. Undirected should be boolean or omitted.")}var qu=jl(),Vu=new Set(["directed","undirected","mixed"]),Ti=new Set(["domain","_events","_eventsCount","_maxListeners"]),ju=[{name:n=>`${n}Edge`,generateKey:!0},{name:n=>`${n}DirectedEdge`,generateKey:!0,type:"directed"},{name:n=>`${n}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:n=>`${n}EdgeWithKey`},{name:n=>`${n}DirectedEdgeWithKey`,type:"directed"},{name:n=>`${n}UndirectedEdgeWithKey`,type:"undirected"}],Xu={allowSelfLoops:!0,multi:!1,type:"mixed"};function Yu(n,a,e){if(e&&!Ae(e))throw new X(`Graph.addNode: invalid attributes. Expecting an object but got "${e}"`);if(a=""+a,e=e||{},n._nodes.has(a))throw new te(`Graph.addNode: the "${a}" node already exist in the graph.`);let t=new n.NodeDataClass(a,e);return n._nodes.set(a,t),n.emit("nodeAdded",{key:a,attributes:e}),t}function Ei(n,a,e){let t=new n.NodeDataClass(a,e);return n._nodes.set(a,t),n.emit("nodeAdded",{key:a,attributes:e}),t}function Fi(n,a,e,t,r,i,o,s){if(!t&&n.type==="undirected")throw new te(`Graph.${a}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(t&&n.type==="directed")throw new te(`Graph.${a}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(s&&!Ae(s))throw new X(`Graph.${a}: invalid attributes. Expecting an object but got "${s}"`);if(i=""+i,o=""+o,s=s||{},!n.allowSelfLoops&&i===o)throw new te(`Graph.${a}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let l=n._nodes.get(i),u=n._nodes.get(o);if(!l)throw new q(`Graph.${a}: source node "${i}" not found.`);if(!u)throw new q(`Graph.${a}: target node "${o}" not found.`);let d={key:null,undirected:t,source:i,target:o,attributes:s};if(e)r=n._edgeKeyGenerator();else if(r=""+r,n._edges.has(r))throw new te(`Graph.${a}: the "${r}" edge already exists in the graph.`);if(!n.multi&&(t?typeof l.undirected[o]<"u":typeof l.out[o]<"u"))throw new te(`Graph.${a}: an edge linking "${i}" to "${o}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);let c=new Qt(t,r,l,u,s);n._edges.set(r,c);let h=i===o;return t?(l.undirectedDegree++,u.undirectedDegree++,h&&(l.undirectedLoops++,n._undirectedSelfLoopCount++)):(l.outDegree++,u.inDegree++,h&&(l.directedLoops++,n._directedSelfLoopCount++)),n.multi?c.attachMulti():c.attach(),t?n._undirectedSize++:n._directedSize++,d.key=r,n.emit("edgeAdded",d),r}function Ku(n,a,e,t,r,i,o,s,l){if(!t&&n.type==="undirected")throw new te(`Graph.${a}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(t&&n.type==="directed")throw new te(`Graph.${a}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(s){if(l){if(typeof s!="function")throw new X(`Graph.${a}: invalid updater function. Expecting a function but got "${s}"`)}else if(!Ae(s))throw new X(`Graph.${a}: invalid attributes. Expecting an object but got "${s}"`)}i=""+i,o=""+o;let u;if(l&&(u=s,s=void 0),!n.allowSelfLoops&&i===o)throw new te(`Graph.${a}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let d=n._nodes.get(i),c=n._nodes.get(o),h,f;if(!e&&(h=n._edges.get(r),h)){if((h.source.key!==i||h.target.key!==o)&&(!t||h.source.key!==o||h.target.key!==i))throw new te(`Graph.${a}: inconsistency detected when attempting to merge the "${r}" edge with "${i}" source & "${o}" target vs. ("${h.source.key}", "${h.target.key}").`);f=h}if(!f&&!n.multi&&d&&(f=t?d.undirected[o]:d.out[o]),f){let v=[f.key,!1,!1,!1];if(l?!u:!s)return v;if(l){let y=f.attributes;f.attributes=u(y),n.emit("edgeAttributesUpdated",{type:"replace",key:f.key,attributes:f.attributes})}else Te(f.attributes,s),n.emit("edgeAttributesUpdated",{type:"merge",key:f.key,attributes:f.attributes,data:s});return v}s=s||{},l&&u&&(s=u(s));let g={key:null,undirected:t,source:i,target:o,attributes:s};if(e)r=n._edgeKeyGenerator();else if(r=""+r,n._edges.has(r))throw new te(`Graph.${a}: the "${r}" edge already exists in the graph.`);let b=!1,m=!1;d||(d=Ei(n,i,{}),b=!0,i===o&&(c=d,m=!0)),c||(c=Ei(n,o,{}),m=!0),h=new Qt(t,r,d,c,s),n._edges.set(r,h);let p=i===o;return t?(d.undirectedDegree++,c.undirectedDegree++,p&&(d.undirectedLoops++,n._undirectedSelfLoopCount++)):(d.outDegree++,c.inDegree++,p&&(d.directedLoops++,n._directedSelfLoopCount++)),n.multi?h.attachMulti():h.attach(),t?n._undirectedSize++:n._directedSize++,g.key=r,n.emit("edgeAdded",g),[r,!0,b,m]}function Yt(n,a){n._edges.delete(a.key);let{source:e,target:t,attributes:r}=a,i=a.undirected,o=e===t;i?(e.undirectedDegree--,t.undirectedDegree--,o&&(e.undirectedLoops--,n._undirectedSelfLoopCount--)):(e.outDegree--,t.inDegree--,o&&(e.directedLoops--,n._directedSelfLoopCount--)),n.multi?a.detachMulti():a.detach(),i?n._undirectedSize--:n._directedSize--,n.emit("edgeDropped",{key:a.key,attributes:r,source:e.key,target:t.key,undirected:i})}var ge=class n extends Si.EventEmitter{constructor(a){if(super(),a=Te({},Xu,a),typeof a.multi!="boolean")throw new X(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${a.multi}".`);if(!Vu.has(a.type))throw new X(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${a.type}".`);if(typeof a.allowSelfLoops!="boolean")throw new X(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${a.allowSelfLoops}".`);let e=a.type==="mixed"?Ai:a.type==="directed"?wi:Di;Me(this,"NodeDataClass",e);let t="geid_"+qu()+"_",r=0,i=()=>{let o;do o=t+r++;while(this._edges.has(o));return o};Me(this,"_attributes",{}),Me(this,"_nodes",new Map),Me(this,"_edges",new Map),Me(this,"_directedSize",0),Me(this,"_undirectedSize",0),Me(this,"_directedSelfLoopCount",0),Me(this,"_undirectedSelfLoopCount",0),Me(this,"_edgeKeyGenerator",i),Me(this,"_options",a),Ti.forEach(o=>Me(this,o,this[o])),Xe(this,"order",()=>this._nodes.size),Xe(this,"size",()=>this._edges.size),Xe(this,"directedSize",()=>this._directedSize),Xe(this,"undirectedSize",()=>this._undirectedSize),Xe(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),Xe(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),Xe(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),Xe(this,"multi",this._options.multi),Xe(this,"type",this._options.type),Xe(this,"allowSelfLoops",this._options.allowSelfLoops),Xe(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(a){return this._nodes.has(""+a)}hasDirectedEdge(a,e){if(this.type==="undirected")return!1;if(arguments.length===1){let t=""+a,r=this._edges.get(t);return!!r&&!r.undirected}else if(arguments.length===2){a=""+a,e=""+e;let t=this._nodes.get(a);return t?t.out.hasOwnProperty(e):!1}throw new X(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(a,e){if(this.type==="directed")return!1;if(arguments.length===1){let t=""+a,r=this._edges.get(t);return!!r&&r.undirected}else if(arguments.length===2){a=""+a,e=""+e;let t=this._nodes.get(a);return t?t.undirected.hasOwnProperty(e):!1}throw new X(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(a,e){if(arguments.length===1){let t=""+a;return this._edges.has(t)}else if(arguments.length===2){a=""+a,e=""+e;let t=this._nodes.get(a);return t?typeof t.out<"u"&&t.out.hasOwnProperty(e)||typeof t.undirected<"u"&&t.undirected.hasOwnProperty(e):!1}throw new X(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(a,e){if(this.type==="undirected")return;if(a=""+a,e=""+e,this.multi)throw new te("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");let t=this._nodes.get(a);if(!t)throw new q(`Graph.directedEdge: could not find the "${a}" source node in the graph.`);if(!this._nodes.has(e))throw new q(`Graph.directedEdge: could not find the "${e}" target node in the graph.`);let r=t.out&&t.out[e]||void 0;if(r)return r.key}undirectedEdge(a,e){if(this.type==="directed")return;if(a=""+a,e=""+e,this.multi)throw new te("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");let t=this._nodes.get(a);if(!t)throw new q(`Graph.undirectedEdge: could not find the "${a}" source node in the graph.`);if(!this._nodes.has(e))throw new q(`Graph.undirectedEdge: could not find the "${e}" target node in the graph.`);let r=t.undirected&&t.undirected[e]||void 0;if(r)return r.key}edge(a,e){if(this.multi)throw new te("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");a=""+a,e=""+e;let t=this._nodes.get(a);if(!t)throw new q(`Graph.edge: could not find the "${a}" source node in the graph.`);if(!this._nodes.has(e))throw new q(`Graph.edge: could not find the "${e}" target node in the graph.`);let r=t.out&&t.out[e]||t.undirected&&t.undirected[e]||void 0;if(r)return r.key}areDirectedNeighbors(a,e){a=""+a,e=""+e;let t=this._nodes.get(a);if(!t)throw new q(`Graph.areDirectedNeighbors: could not find the "${a}" node in the graph.`);return this.type==="undirected"?!1:e in t.in||e in t.out}areOutNeighbors(a,e){a=""+a,e=""+e;let t=this._nodes.get(a);if(!t)throw new q(`Graph.areOutNeighbors: could not find the "${a}" node in the graph.`);return this.type==="undirected"?!1:e in t.out}areInNeighbors(a,e){a=""+a,e=""+e;let t=this._nodes.get(a);if(!t)throw new q(`Graph.areInNeighbors: could not find the "${a}" node in the graph.`);return this.type==="undirected"?!1:e in t.in}areUndirectedNeighbors(a,e){a=""+a,e=""+e;let t=this._nodes.get(a);if(!t)throw new q(`Graph.areUndirectedNeighbors: could not find the "${a}" node in the graph.`);return this.type==="directed"?!1:e in t.undirected}areNeighbors(a,e){a=""+a,e=""+e;let t=this._nodes.get(a);if(!t)throw new q(`Graph.areNeighbors: could not find the "${a}" node in the graph.`);return this.type!=="undirected"&&(e in t.in||e in t.out)||this.type!=="directed"&&e in t.undirected}areInboundNeighbors(a,e){a=""+a,e=""+e;let t=this._nodes.get(a);if(!t)throw new q(`Graph.areInboundNeighbors: could not find the "${a}" node in the graph.`);return this.type!=="undirected"&&e in t.in||this.type!=="directed"&&e in t.undirected}areOutboundNeighbors(a,e){a=""+a,e=""+e;let t=this._nodes.get(a);if(!t)throw new q(`Graph.areOutboundNeighbors: could not find the "${a}" node in the graph.`);return this.type!=="undirected"&&e in t.out||this.type!=="directed"&&e in t.undirected}inDegree(a){a=""+a;let e=this._nodes.get(a);if(!e)throw new q(`Graph.inDegree: could not find the "${a}" node in the graph.`);return this.type==="undirected"?0:e.inDegree}outDegree(a){a=""+a;let e=this._nodes.get(a);if(!e)throw new q(`Graph.outDegree: could not find the "${a}" node in the graph.`);return this.type==="undirected"?0:e.outDegree}directedDegree(a){a=""+a;let e=this._nodes.get(a);if(!e)throw new q(`Graph.directedDegree: could not find the "${a}" node in the graph.`);return this.type==="undirected"?0:e.inDegree+e.outDegree}undirectedDegree(a){a=""+a;let e=this._nodes.get(a);if(!e)throw new q(`Graph.undirectedDegree: could not find the "${a}" node in the graph.`);return this.type==="directed"?0:e.undirectedDegree}inboundDegree(a){a=""+a;let e=this._nodes.get(a);if(!e)throw new q(`Graph.inboundDegree: could not find the "${a}" node in the graph.`);let t=0;return this.type!=="directed"&&(t+=e.undirectedDegree),this.type!=="undirected"&&(t+=e.inDegree),t}outboundDegree(a){a=""+a;let e=this._nodes.get(a);if(!e)throw new q(`Graph.outboundDegree: could not find the "${a}" node in the graph.`);let t=0;return this.type!=="directed"&&(t+=e.undirectedDegree),this.type!=="undirected"&&(t+=e.outDegree),t}degree(a){a=""+a;let e=this._nodes.get(a);if(!e)throw new q(`Graph.degree: could not find the "${a}" node in the graph.`);let t=0;return this.type!=="directed"&&(t+=e.undirectedDegree),this.type!=="undirected"&&(t+=e.inDegree+e.outDegree),t}inDegreeWithoutSelfLoops(a){a=""+a;let e=this._nodes.get(a);if(!e)throw new q(`Graph.inDegreeWithoutSelfLoops: could not find the "${a}" node in the graph.`);return this.type==="undirected"?0:e.inDegree-e.directedLoops}outDegreeWithoutSelfLoops(a){a=""+a;let e=this._nodes.get(a);if(!e)throw new q(`Graph.outDegreeWithoutSelfLoops: could not find the "${a}" node in the graph.`);return this.type==="undirected"?0:e.outDegree-e.directedLoops}directedDegreeWithoutSelfLoops(a){a=""+a;let e=this._nodes.get(a);if(!e)throw new q(`Graph.directedDegreeWithoutSelfLoops: could not find the "${a}" node in the graph.`);return this.type==="undirected"?0:e.inDegree+e.outDegree-e.directedLoops*2}undirectedDegreeWithoutSelfLoops(a){a=""+a;let e=this._nodes.get(a);if(!e)throw new q(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${a}" node in the graph.`);return this.type==="directed"?0:e.undirectedDegree-e.undirectedLoops*2}inboundDegreeWithoutSelfLoops(a){a=""+a;let e=this._nodes.get(a);if(!e)throw new q(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${a}" node in the graph.`);let t=0,r=0;return this.type!=="directed"&&(t+=e.undirectedDegree,r+=e.undirectedLoops*2),this.type!=="undirected"&&(t+=e.inDegree,r+=e.directedLoops),t-r}outboundDegreeWithoutSelfLoops(a){a=""+a;let e=this._nodes.get(a);if(!e)throw new q(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${a}" node in the graph.`);let t=0,r=0;return this.type!=="directed"&&(t+=e.undirectedDegree,r+=e.undirectedLoops*2),this.type!=="undirected"&&(t+=e.outDegree,r+=e.directedLoops),t-r}degreeWithoutSelfLoops(a){a=""+a;let e=this._nodes.get(a);if(!e)throw new q(`Graph.degreeWithoutSelfLoops: could not find the "${a}" node in the graph.`);let t=0,r=0;return this.type!=="directed"&&(t+=e.undirectedDegree,r+=e.undirectedLoops*2),this.type!=="undirected"&&(t+=e.inDegree+e.outDegree,r+=e.directedLoops*2),t-r}source(a){a=""+a;let e=this._edges.get(a);if(!e)throw new q(`Graph.source: could not find the "${a}" edge in the graph.`);return e.source.key}target(a){a=""+a;let e=this._edges.get(a);if(!e)throw new q(`Graph.target: could not find the "${a}" edge in the graph.`);return e.target.key}extremities(a){a=""+a;let e=this._edges.get(a);if(!e)throw new q(`Graph.extremities: could not find the "${a}" edge in the graph.`);return[e.source.key,e.target.key]}opposite(a,e){a=""+a,e=""+e;let t=this._edges.get(e);if(!t)throw new q(`Graph.opposite: could not find the "${e}" edge in the graph.`);let r=t.source.key,i=t.target.key;if(a===r)return i;if(a===i)return r;throw new q(`Graph.opposite: the "${a}" node is not attached to the "${e}" edge (${r}, ${i}).`)}hasExtremity(a,e){a=""+a,e=""+e;let t=this._edges.get(a);if(!t)throw new q(`Graph.hasExtremity: could not find the "${a}" edge in the graph.`);return t.source.key===e||t.target.key===e}isUndirected(a){a=""+a;let e=this._edges.get(a);if(!e)throw new q(`Graph.isUndirected: could not find the "${a}" edge in the graph.`);return e.undirected}isDirected(a){a=""+a;let e=this._edges.get(a);if(!e)throw new q(`Graph.isDirected: could not find the "${a}" edge in the graph.`);return!e.undirected}isSelfLoop(a){a=""+a;let e=this._edges.get(a);if(!e)throw new q(`Graph.isSelfLoop: could not find the "${a}" edge in the graph.`);return e.source===e.target}addNode(a,e){return Yu(this,a,e).key}mergeNode(a,e){if(e&&!Ae(e))throw new X(`Graph.mergeNode: invalid attributes. Expecting an object but got "${e}"`);a=""+a,e=e||{};let t=this._nodes.get(a);return t?(e&&(Te(t.attributes,e),this.emit("nodeAttributesUpdated",{type:"merge",key:a,attributes:t.attributes,data:e})),[a,!1]):(t=new this.NodeDataClass(a,e),this._nodes.set(a,t),this.emit("nodeAdded",{key:a,attributes:e}),[a,!0])}updateNode(a,e){if(e&&typeof e!="function")throw new X(`Graph.updateNode: invalid updater function. Expecting a function but got "${e}"`);a=""+a;let t=this._nodes.get(a);if(t){if(e){let i=t.attributes;t.attributes=e(i),this.emit("nodeAttributesUpdated",{type:"replace",key:a,attributes:t.attributes})}return[a,!1]}let r=e?e({}):{};return t=new this.NodeDataClass(a,r),this._nodes.set(a,t),this.emit("nodeAdded",{key:a,attributes:r}),[a,!0]}dropNode(a){a=""+a;let e=this._nodes.get(a);if(!e)throw new q(`Graph.dropNode: could not find the "${a}" node in the graph.`);let t;if(this.type!=="undirected"){for(let r in e.out){t=e.out[r];do Yt(this,t),t=t.next;while(t)}for(let r in e.in){t=e.in[r];do Yt(this,t),t=t.next;while(t)}}if(this.type!=="directed")for(let r in e.undirected){t=e.undirected[r];do Yt(this,t),t=t.next;while(t)}this._nodes.delete(a),this.emit("nodeDropped",{key:a,attributes:e.attributes})}dropEdge(a){let e;if(arguments.length>1){let t=""+arguments[0],r=""+arguments[1];if(e=We(this,t,r,this.type),!e)throw new q(`Graph.dropEdge: could not find the "${t}" -> "${r}" edge in the graph.`)}else if(a=""+a,e=this._edges.get(a),!e)throw new q(`Graph.dropEdge: could not find the "${a}" edge in the graph.`);return Yt(this,e),this}dropDirectedEdge(a,e){if(arguments.length<2)throw new te("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new te("Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");a=""+a,e=""+e;let t=We(this,a,e,"directed");if(!t)throw new q(`Graph.dropDirectedEdge: could not find a "${a}" -> "${e}" edge in the graph.`);return Yt(this,t),this}dropUndirectedEdge(a,e){if(arguments.length<2)throw new te("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new te("Graph.dropUndirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");let t=We(this,a,e,"undirected");if(!t)throw new q(`Graph.dropUndirectedEdge: could not find a "${a}" -> "${e}" edge in the graph.`);return Yt(this,t),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.emit("cleared")}clearEdges(){let a=this._nodes.values(),e;for(;e=a.next(),e.done!==!0;)e.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(a){return this._attributes[a]}getAttributes(){return this._attributes}hasAttribute(a){return this._attributes.hasOwnProperty(a)}setAttribute(a,e){return this._attributes[a]=e,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:a}),this}updateAttribute(a,e){if(typeof e!="function")throw new X("Graph.updateAttribute: updater should be a function.");let t=this._attributes[a];return this._attributes[a]=e(t),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:a}),this}removeAttribute(a){return delete this._attributes[a],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:a}),this}replaceAttributes(a){if(!Ae(a))throw new X("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=a,this.emit("attributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(a){if(!Ae(a))throw new X("Graph.mergeAttributes: provided attributes are not a plain object.");return Te(this._attributes,a),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,data:a}),this}updateAttributes(a){if(typeof a!="function")throw new X("Graph.updateAttributes: provided updater is not a function.");return this._attributes=a(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(a,e){if(typeof a!="function")throw new X("Graph.updateEachNodeAttributes: expecting an updater function.");if(e&&!xi(e))throw new X("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let t=this._nodes.values(),r,i;for(;r=t.next(),r.done!==!0;)i=r.value,i.attributes=a(i.key,i.attributes);this.emit("eachNodeAttributesUpdated",{hints:e||null})}updateEachEdgeAttributes(a,e){if(typeof a!="function")throw new X("Graph.updateEachEdgeAttributes: expecting an updater function.");if(e&&!xi(e))throw new X("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let t=this._edges.values(),r,i,o,s;for(;r=t.next(),r.done!==!0;)i=r.value,o=i.source,s=i.target,i.attributes=a(i.key,i.attributes,o.key,s.key,o.attributes,s.attributes,i.undirected);this.emit("eachEdgeAttributesUpdated",{hints:e||null})}forEachAdjacencyEntry(a){if(typeof a!="function")throw new X("Graph.forEachAdjacencyEntry: expecting a callback.");ia(!1,!1,!1,this,a)}forEachAdjacencyEntryWithOrphans(a){if(typeof a!="function")throw new X("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");ia(!1,!1,!0,this,a)}forEachAssymetricAdjacencyEntry(a){if(typeof a!="function")throw new X("Graph.forEachAssymetricAdjacencyEntry: expecting a callback.");ia(!1,!0,!1,this,a)}forEachAssymetricAdjacencyEntryWithOrphans(a){if(typeof a!="function")throw new X("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");ia(!1,!0,!0,this,a)}nodes(){return Array.from(this._nodes.keys())}forEachNode(a){if(typeof a!="function")throw new X("Graph.forEachNode: expecting a callback.");let e=this._nodes.values(),t,r;for(;t=e.next(),t.done!==!0;)r=t.value,a(r.key,r.attributes)}findNode(a){if(typeof a!="function")throw new X("Graph.findNode: expecting a callback.");let e=this._nodes.values(),t,r;for(;t=e.next(),t.done!==!0;)if(r=t.value,a(r.key,r.attributes))return r.key}mapNodes(a){if(typeof a!="function")throw new X("Graph.mapNode: expecting a callback.");let e=this._nodes.values(),t,r,i=new Array(this.order),o=0;for(;t=e.next(),t.done!==!0;)r=t.value,i[o++]=a(r.key,r.attributes);return i}someNode(a){if(typeof a!="function")throw new X("Graph.someNode: expecting a callback.");let e=this._nodes.values(),t,r;for(;t=e.next(),t.done!==!0;)if(r=t.value,a(r.key,r.attributes))return!0;return!1}everyNode(a){if(typeof a!="function")throw new X("Graph.everyNode: expecting a callback.");let e=this._nodes.values(),t,r;for(;t=e.next(),t.done!==!0;)if(r=t.value,!a(r.key,r.attributes))return!1;return!0}filterNodes(a){if(typeof a!="function")throw new X("Graph.filterNodes: expecting a callback.");let e=this._nodes.values(),t,r,i=[];for(;t=e.next(),t.done!==!0;)r=t.value,a(r.key,r.attributes)&&i.push(r.key);return i}reduceNodes(a,e){if(typeof a!="function")throw new X("Graph.reduceNodes: expecting a callback.");if(arguments.length<2)throw new X("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let t=e,r=this._nodes.values(),i,o;for(;i=r.next(),i.done!==!0;)o=i.value,t=a(t,o.key,o.attributes);return t}nodeEntries(){let a=this._nodes.values();return{[Symbol.iterator](){return this},next(){let e=a.next();if(e.done)return e;let t=e.value;return{value:{node:t.key,attributes:t.attributes},done:!1}}}}export(){let a=new Array(this._nodes.size),e=0;this._nodes.forEach((r,i)=>{a[e++]=Bu(i,r)});let t=new Array(this._edges.size);return e=0,this._edges.forEach((r,i)=>{t[e++]=Uu(this.type,i,r)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.allowSelfLoops},attributes:this.getAttributes(),nodes:a,edges:t}}import(a,e=!1){if(a instanceof n)return a.forEachNode((l,u)=>{e?this.mergeNode(l,u):this.addNode(l,u)}),a.forEachEdge((l,u,d,c,h,f,g)=>{e?g?this.mergeUndirectedEdgeWithKey(l,d,c,u):this.mergeDirectedEdgeWithKey(l,d,c,u):g?this.addUndirectedEdgeWithKey(l,d,c,u):this.addDirectedEdgeWithKey(l,d,c,u)}),this;if(!Ae(a))throw new X("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(a.attributes){if(!Ae(a.attributes))throw new X("Graph.import: invalid attributes. Expecting a plain object.");e?this.mergeAttributes(a.attributes):this.replaceAttributes(a.attributes)}let t,r,i,o,s;if(a.nodes){if(i=a.nodes,!Array.isArray(i))throw new X("Graph.import: invalid nodes. Expecting an array.");for(t=0,r=i.length;t<r;t++){o=i[t],Hu(o);let{key:l,attributes:u}=o;e?this.mergeNode(l,u):this.addNode(l,u)}}if(a.edges){let l=!1;if(this.type==="undirected"&&(l=!0),i=a.edges,!Array.isArray(i))throw new X("Graph.import: invalid edges. Expecting an array.");for(t=0,r=i.length;t<r;t++){s=i[t],$u(s);let{source:u,target:d,attributes:c,undirected:h=l}=s,f;"key"in s?(f=e?h?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:h?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,f.call(this,s.key,u,d,c)):(f=e?h?this.mergeUndirectedEdge:this.mergeDirectedEdge:h?this.addUndirectedEdge:this.addDirectedEdge,f.call(this,u,d,c))}}return this}nullCopy(a){let e=new n(Te({},this._options,a));return e.replaceAttributes(Te({},this.getAttributes())),e}emptyCopy(a){let e=this.nullCopy(a);return this._nodes.forEach((t,r)=>{let i=Te({},t.attributes);t=new e.NodeDataClass(r,i),e._nodes.set(r,t)}),e}copy(a){if(a=a||{},typeof a.type=="string"&&a.type!==this.type&&a.type!=="mixed")throw new te(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${a.type}" because this would mean losing information about the current graph.`);if(typeof a.multi=="boolean"&&a.multi!==this.multi&&a.multi!==!0)throw new te("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof a.allowSelfLoops=="boolean"&&a.allowSelfLoops!==this.allowSelfLoops&&a.allowSelfLoops!==!0)throw new te("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that does not because this would mean losing information about the current graph.");let e=this.emptyCopy(a),t=this._edges.values(),r,i;for(;r=t.next(),r.done!==!0;)i=r.value,Fi(e,"copy",!1,i.undirected,i.key,i.source.key,i.target.key,Te({},i.attributes));return e}toJSON(){return this.export()}toString(){return"[object Graph]"}inspect(){let a={};this._nodes.forEach((i,o)=>{a[o]=i.attributes});let e={},t={};this._edges.forEach((i,o)=>{let s=i.undirected?"--":"->",l="",u=i.source.key,d=i.target.key,c;i.undirected&&u>d&&(c=u,u=d,d=c);let h=`(${u})${s}(${d})`;o.startsWith("geid_")?this.multi&&(typeof t[h]>"u"?t[h]=0:t[h]++,l+=`${t[h]}. `):l+=`[${o}]: `,l+=h,e[l]=i.attributes});let r={};for(let i in this)this.hasOwnProperty(i)&&!Ti.has(i)&&typeof this[i]!="function"&&typeof i!="symbol"&&(r[i]=this[i]);return r.attributes=this._attributes,r.nodes=a,r.edges=e,Me(r,"constructor",this.constructor),r}};typeof Symbol<"u"&&(ge.prototype[Symbol.for("nodejs.util.inspect.custom")]=ge.prototype.inspect);ju.forEach(n=>{["add","merge","update"].forEach(a=>{let e=n.name(a),t=a==="add"?Fi:Ku;n.generateKey?ge.prototype[e]=function(r,i,o){return t(this,e,!0,(n.type||this.type)==="undirected",null,r,i,o,a==="update")}:ge.prototype[e]=function(r,i,o,s){return t(this,e,!1,(n.type||this.type)==="undirected",r,i,o,s,a==="update")}})});iu(ge);vu(ge);Pu(ge);Wu(ge);var oa=class extends ge{constructor(a){let e=Te({type:"directed"},a);if("multi"in e&&e.multi!==!1)throw new X("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(e.type!=="directed")throw new X('DirectedGraph.from: inconsistent "'+e.type+'" type in given options!');super(e)}},Kt=class extends ge{constructor(a){let e=Te({type:"undirected"},a);if("multi"in e&&e.multi!==!1)throw new X("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(e.type!=="undirected")throw new X('UndirectedGraph.from: inconsistent "'+e.type+'" type in given options!');super(e)}},sa=class extends ge{constructor(a){let e=Te({multi:!0},a);if("multi"in e&&e.multi!==!0)throw new X("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(e)}},pt=class extends ge{constructor(a){let e=Te({type:"directed",multi:!0},a);if("multi"in e&&e.multi!==!0)throw new X("MultiDirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(e.type!=="directed")throw new X('MultiDirectedGraph.from: inconsistent "'+e.type+'" type in given options!');super(e)}},la=class extends ge{constructor(a){let e=Te({type:"undirected",multi:!0},a);if("multi"in e&&e.multi!==!0)throw new X("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(e.type!=="undirected")throw new X('MultiUndirectedGraph.from: inconsistent "'+e.type+'" type in given options!');super(e)}};function Jt(n){n.from=function(a,e){let t=Te({},a.options,e),r=new n(t);return r.import(a),r}}Jt(ge);Jt(oa);Jt(Kt);Jt(sa);Jt(pt);Jt(la);ge.Graph=ge;ge.DirectedGraph=oa;ge.UndirectedGraph=Kt;ge.MultiGraph=sa;ge.MultiDirectedGraph=pt;ge.MultiUndirectedGraph=la;ge.InvalidArgumentsGraphError=X;ge.NotFoundGraphError=q;ge.UsageGraphError=te;var Sl=et(no(),1),Rl=et(go(),1),Al=et(bo(),1);function pa(n,a){(a==null||a>n.length)&&(a=n.length);for(var e=0,t=Array(a);e<a;e++)t[e]=n[e];return t}function va(n,a){if(n){if(typeof n=="string")return pa(n,a);var e={}.toString.call(n).slice(8,-1);return e==="Object"&&n.constructor&&(e=n.constructor.name),e==="Map"||e==="Set"?Array.from(n):e==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)?pa(n,a):void 0}}function Sd(n){if(Array.isArray(n))return n}function Rd(n,a){var e=n==null?null:typeof Symbol<"u"&&n[Symbol.iterator]||n["@@iterator"];if(e!=null){var t,r,i,o,s=[],l=!0,u=!1;try{if(i=(e=e.call(n)).next,a===0){if(Object(e)!==e)return;l=!1}else for(;!(l=(t=i.call(e)).done)&&(s.push(t.value),s.length!==a);l=!0);}catch(d){u=!0,r=d}finally{try{if(!l&&e.return!=null&&(o=e.return(),Object(o)!==o))return}finally{if(u)throw r}}return s}}function Ad(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function oe(n,a){return Sd(n)||Rd(n,a)||va(n,a)||Ad()}function H(n,a){var e=typeof Symbol<"u"&&n[Symbol.iterator]||n["@@iterator"];if(!e){if(Array.isArray(n)||(e=va(n))||a&&n&&typeof n.length=="number"){e&&(n=e);var t=0,r=function(){};return{s:r,n:function(){return t>=n.length?{done:!0}:{done:!1,value:n[t++]}},e:function(l){throw l},f:r}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,o=!0,s=!1;return{s:function(){e=e.call(n)},n:function(){var l=e.next();return o=l.done,l},e:function(l){s=!0,i=l},f:function(){try{o||e.return==null||e.return()}finally{if(s)throw i}}}}function Ue(){return Float32Array.of(1,0,0,0,1,0,0,0,1)}function fa(n,a,e){return n[0]=a,n[4]=typeof e=="number"?e:a,n}function yo(n,a){var e=Math.sin(a),t=Math.cos(a);return n[0]=t,n[1]=e,n[3]=-e,n[4]=t,n}function _o(n,a,e){return n[6]=a,n[7]=e,n}function yt(n,a){var e=n[0],t=n[1],r=n[2],i=n[3],o=n[4],s=n[5],l=n[6],u=n[7],d=n[8],c=a[0],h=a[1],f=a[2],g=a[3],b=a[4],m=a[5],p=a[6],v=a[7],y=a[8];return n[0]=c*e+h*i+f*l,n[1]=c*t+h*o+f*u,n[2]=c*r+h*s+f*d,n[3]=g*e+b*i+m*l,n[4]=g*t+b*o+m*u,n[5]=g*r+b*s+m*d,n[6]=p*e+v*i+y*l,n[7]=p*t+v*o+y*u,n[8]=p*r+v*s+y*d,n}function dr(n,a){var e=Math.cos(a),t=Math.sin(a);return{x:e*n.x+t*n.y,y:-t*n.x+e*n.y}}function an(n,a){var e=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,t=n[0],r=n[1],i=n[3],o=n[4],s=n[6],l=n[7],u=a.x,d=a.y;return{x:u*t+d*i+s*e,y:u*r+d*o+l*e}}function wd(n,a){var e=n.height/n.width,t=a.height/a.width;return e<1&&t>1||e>1&&t<1?1:Math.min(Math.max(t,1/t),Math.max(1/e,e))}function _t(n,a,e,t,r){var i=n.angle,o=n.ratio,s=n.x,l=n.y,u=a.width,d=a.height,c=Ue(),h=Math.min(u,d)-2*t,f=wd(a,e);return r?(yt(c,_o(Ue(),s,l)),yt(c,fa(Ue(),o)),yt(c,yo(Ue(),i)),yt(c,fa(Ue(),u/h/2/f,d/h/2/f))):(yt(c,fa(Ue(),2*(h/u)*f,2*(h/d)*f)),yt(c,yo(Ue(),-i)),yt(c,fa(Ue(),1/o)),yt(c,_o(Ue(),-s,-l))),c}function xo(n,a,e){var t=an(n,{x:Math.cos(a.angle),y:Math.sin(a.angle)},0),r=t.x,i=t.y;return 1/Math.sqrt(Math.pow(r,2)+Math.pow(i,2))/e.width}function cr(n,a,e,t,r){var i=Math.floor(a/r*t),o=Math.floor(n.drawingBufferHeight/r-e/r*t);return[i,o]}var Pn={black:"#000000",silver:"#C0C0C0",gray:"#808080",grey:"#808080",white:"#FFFFFF",maroon:"#800000",red:"#FF0000",purple:"#800080",fuchsia:"#FF00FF",green:"#008000",lime:"#00FF00",olive:"#808000",yellow:"#FFFF00",navy:"#000080",blue:"#0000FF",teal:"#008080",aqua:"#00FFFF",darkblue:"#00008B",mediumblue:"#0000CD",darkgreen:"#006400",darkcyan:"#008B8B",deepskyblue:"#00BFFF",darkturquoise:"#00CED1",mediumspringgreen:"#00FA9A",springgreen:"#00FF7F",cyan:"#00FFFF",midnightblue:"#191970",dodgerblue:"#1E90FF",lightseagreen:"#20B2AA",forestgreen:"#228B22",seagreen:"#2E8B57",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",limegreen:"#32CD32",mediumseagreen:"#3CB371",turquoise:"#40E0D0",royalblue:"#4169E1",steelblue:"#4682B4",darkslateblue:"#483D8B",mediumturquoise:"#48D1CC",indigo:"#4B0082",darkolivegreen:"#556B2F",cadetblue:"#5F9EA0",cornflowerblue:"#6495ED",rebeccapurple:"#663399",mediumaquamarine:"#66CDAA",dimgray:"#696969",dimgrey:"#696969",slateblue:"#6A5ACD",olivedrab:"#6B8E23",slategray:"#708090",slategrey:"#708090",lightslategray:"#778899",lightslategrey:"#778899",mediumslateblue:"#7B68EE",lawngreen:"#7CFC00",chartreuse:"#7FFF00",aquamarine:"#7FFFD4",skyblue:"#87CEEB",lightskyblue:"#87CEFA",blueviolet:"#8A2BE2",darkred:"#8B0000",darkmagenta:"#8B008B",saddlebrown:"#8B4513",darkseagreen:"#8FBC8F",lightgreen:"#90EE90",mediumpurple:"#9370DB",darkviolet:"#9400D3",palegreen:"#98FB98",darkorchid:"#9932CC",yellowgreen:"#9ACD32",sienna:"#A0522D",brown:"#A52A2A",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",lightblue:"#ADD8E6",greenyellow:"#ADFF2F",paleturquoise:"#AFEEEE",lightsteelblue:"#B0C4DE",powderblue:"#B0E0E6",firebrick:"#B22222",darkgoldenrod:"#B8860B",mediumorchid:"#BA55D3",rosybrown:"#BC8F8F",darkkhaki:"#BDB76B",mediumvioletred:"#C71585",indianred:"#CD5C5C",peru:"#CD853F",chocolate:"#D2691E",tan:"#D2B48C",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",thistle:"#D8BFD8",orchid:"#DA70D6",goldenrod:"#DAA520",palevioletred:"#DB7093",crimson:"#DC143C",gainsboro:"#DCDCDC",plum:"#DDA0DD",burlywood:"#DEB887",lightcyan:"#E0FFFF",lavender:"#E6E6FA",darksalmon:"#E9967A",violet:"#EE82EE",palegoldenrod:"#EEE8AA",lightcoral:"#F08080",khaki:"#F0E68C",aliceblue:"#F0F8FF",honeydew:"#F0FFF0",azure:"#F0FFFF",sandybrown:"#F4A460",wheat:"#F5DEB3",beige:"#F5F5DC",whitesmoke:"#F5F5F5",mintcream:"#F5FFFA",ghostwhite:"#F8F8FF",salmon:"#FA8072",antiquewhite:"#FAEBD7",linen:"#FAF0E6",lightgoldenrodyellow:"#FAFAD2",oldlace:"#FDF5E6",magenta:"#FF00FF",deeppink:"#FF1493",orangered:"#FF4500",tomato:"#FF6347",hotpink:"#FF69B4",coral:"#FF7F50",darkorange:"#FF8C00",lightsalmon:"#FFA07A",orange:"#FFA500",lightpink:"#FFB6C1",pink:"#FFC0CB",gold:"#FFD700",peachpuff:"#FFDAB9",navajowhite:"#FFDEAD",moccasin:"#FFE4B5",bisque:"#FFE4C4",mistyrose:"#FFE4E1",blanchedalmond:"#FFEBCD",papayawhip:"#FFEFD5",lavenderblush:"#FFF0F5",seashell:"#FFF5EE",cornsilk:"#FFF8DC",lemonchiffon:"#FFFACD",floralwhite:"#FFFAF0",snow:"#FFFAFA",lightyellow:"#FFFFE0",ivory:"#FFFFF0"},To=new Int8Array(4),ga=new Int32Array(To.buffer,0,1),Eo=new Float32Array(To.buffer,0,1),Dd=/^\s*rgba?\s*\(/,Cd=/^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;function ma(n){var a=0,e=0,t=0,r=1,i=n.toLowerCase();if(i==="transparent")return{r:0,g:0,b:0,a:0};if(i in Pn)return ma(Pn[i]);if(n[0]==="#")n.length===4?(a=parseInt(n.charAt(1)+n.charAt(1),16),e=parseInt(n.charAt(2)+n.charAt(2),16),t=parseInt(n.charAt(3)+n.charAt(3),16)):(a=parseInt(n.charAt(1)+n.charAt(2),16),e=parseInt(n.charAt(3)+n.charAt(4),16),t=parseInt(n.charAt(5)+n.charAt(6),16)),n.length===9&&(r=parseInt(n.charAt(7)+n.charAt(8),16)/255);else if(Dd.test(n)){var o=n.match(Cd);o&&(a=+o[1],e=+o[2],t=+o[3],o[4]&&(r=+o[4]))}return{r:a,g:e,b:t,a:r}}function So(n){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,e=ma(n),t=e.r,r=e.g,i=e.b,o=e.a;return a?[t/255*o,r/255*o,i/255*o,o]:[t/255,r/255,i/255,o]}var nn={};for(kn in Pn)nn[kn]=He(Pn[kn]),nn[Pn[kn]]=nn[kn];var kn;function Ld(n,a,e,t,r){return ga[0]=t<<24|e<<16|a<<8|n,r&&(ga[0]=ga[0]&4278190079),Eo[0]}function He(n){if(n=n.toLowerCase(),typeof nn[n]<"u")return nn[n];var a=ma(n),e=a.r,t=a.g,r=a.b,i=a.a;i=i*255|0;var o=Ld(e,t,r,i,!0);return nn[n]=o,o}function xt(n,a){Eo[0]=He(n);var e=ga[0];a&&(e=e|16777216);var t=e&255,r=e>>8&255,i=e>>16&255,o=e>>24&255;return[t,r,i,o]}function rn(n){var a=n>>>8&255,e=n>>>16&255,t=n>>>24&255,r=n&255;return(r<<24|t<<16|e<<8|a)>>>0}function hr(n,a,e,t){return(e<<24|a<<16|n<<8|t)>>>0}function Ro(n,a,e,t,r,i){var o=cr(n,e,t,r,i),s=oe(o,2),l=s[0],u=s[1],d=new Uint8Array(4);n.bindFramebuffer(n.FRAMEBUFFER,a),n.readPixels(l,u,1,1,n.RGBA,n.UNSIGNED_BYTE,d);var c=oe(d,4),h=c[0],f=c[1],g=c[2],b=c[3];return[h,f,g,b]}function Ao(n){var a=ma(n),e=a.r,t=a.g,r=a.b,i=a.a,o=(e/255).toFixed(6),s=(t/255).toFixed(6),l=(r/255).toFixed(6),u=i.toFixed(6);return"vec4(".concat(o,", ").concat(s,", ").concat(l,", ").concat(u,")")}function kd(n,a){if(typeof n!="object"||!n)return n;var e=n[Symbol.toPrimitive];if(e!==void 0){var t=e.call(n,a||"default");if(typeof t!="object")return t;throw new TypeError("@@toPrimitive must return a primitive value.")}return(a==="string"?String:Number)(n)}function Co(n){var a=kd(n,"string");return typeof a=="symbol"?a:a+""}function w(n,a,e){return(a=Co(a))in n?Object.defineProperty(n,a,{value:e,enumerable:!0,configurable:!0,writable:!0}):n[a]=e,n}function wo(n,a){var e=Object.keys(n);if(Object.getOwnPropertySymbols){var t=Object.getOwnPropertySymbols(n);a&&(t=t.filter(function(r){return Object.getOwnPropertyDescriptor(n,r).enumerable})),e.push.apply(e,t)}return e}function $(n){for(var a=1;a<arguments.length;a++){var e=arguments[a]!=null?arguments[a]:{};a%2?wo(Object(e),!0).forEach(function(t){w(n,t,e[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(n,Object.getOwnPropertyDescriptors(e)):wo(Object(e)).forEach(function(t){Object.defineProperty(n,t,Object.getOwnPropertyDescriptor(e,t))})}return n}function re(n,a){if(!(n instanceof a))throw new TypeError("Cannot call a class as a function")}function Do(n,a){for(var e=0;e<a.length;e++){var t=a[e];t.enumerable=t.enumerable||!1,t.configurable=!0,"value"in t&&(t.writable=!0),Object.defineProperty(n,Co(t.key),t)}}function ie(n,a,e){return a&&Do(n.prototype,a),e&&Do(n,e),Object.defineProperty(n,"prototype",{writable:!1}),n}function It(n){return It=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(a){return a.__proto__||Object.getPrototypeOf(a)},It(n)}function Lo(){try{var n=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Lo=function(){return!!n})()}function Pd(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function Fd(n,a){if(a&&(typeof a=="object"||typeof a=="function"))return a;if(a!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Pd(n)}function me(n,a,e){return a=It(a),Fd(n,Lo()?Reflect.construct(a,e||[],It(n).constructor):a.apply(n,e))}function fr(n,a){return fr=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e},fr(n,a)}function be(n,a){if(typeof a!="function"&&a!==null)throw new TypeError("Super expression must either be null or a function");n.prototype=Object.create(a&&a.prototype,{constructor:{value:n,writable:!0,configurable:!0}}),Object.defineProperty(n,"prototype",{writable:!1}),a&&fr(n,a)}function Id(n){if(Array.isArray(n))return pa(n)}function Gd(n){if(typeof Symbol<"u"&&n[Symbol.iterator]!=null||n["@@iterator"]!=null)return Array.from(n)}function zd(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function J(n){return Id(n)||Gd(n)||va(n)||zd()}function ae(n){"@babel/helpers - typeof";return ae=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(a){return typeof a}:function(a){return a&&typeof Symbol=="function"&&a.constructor===Symbol&&a!==Symbol.prototype?"symbol":typeof a},ae(n)}function Ke(n){return ae(n)==="object"&&n!==null&&"attribute"in n}function Fn(){var n=`
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;return{name:"circle",glsl:n,uniforms:[]}}function In(n){var a,e=WebGL2RenderingContext,t=e.UNSIGNED_BYTE,r=(a=n?.color)!==null&&a!==void 0?a:{attribute:"color"};if(!Ke(r)){var i=r,o=`
vec4 layer_fill() {
  return `.concat(Ao(i),`;
}
`);return{name:"fill",uniforms:[],attributes:[],glsl:o}}var s=r.attribute,l=`
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;return{name:"fill",uniforms:[],attributes:[{name:"fillColor",size:4,type:t,normalized:!0,source:s}],glsl:l}}function Gn(n,a){if(typeof n=="string"){var e=So(n).map(function(u){return u.toFixed(6)}),t=oe(e,4),r=t[0],i=t[1],o=t[2],s=t[3];return{glsl:"vec4(".concat(r,", ").concat(i,", ").concat(o,", ").concat(s,")"),attributes:[],needsNodeColors:!1}}if("node"in n&&n.node)return{glsl:n.node==="source"?"v_sourceColor":"v_targetColor",attributes:[],needsNodeColors:!0};var l=n;return{glsl:"v_".concat(a),attributes:[{name:"a_".concat(a),size:4,type:WebGL2RenderingContext.UNSIGNED_BYTE,normalized:!0,source:l.attribute,defaultValue:l.default}],needsNodeColors:!1}}function at(n){var a=n?.color;if(a===void 0){var e=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return v_color;
}
`;return{name:"plain",glsl:e,uniforms:[],attributes:[]}}var t=Gn(a,"plainColor"),r=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return `.concat(t.glsl,`;
}
`);return{name:"plain",glsl:r,uniforms:[],attributes:t.attributes,needsNodeColors:t.needsNodeColors}}function gr(){var n=`
// Position at parameter t \u2208 [0, 1]
vec2 path_straight_position(float t, vec2 source, vec2 target) {
  return mix(source, target, t);
}

// Total length of the path (analytical - more efficient than sampling)
float path_straight_length(vec2 source, vec2 target) {
  return length(target - source);
}
`;return{name:"straight",segments:1,minBodyLengthRatio:0,linearParameterization:!0,glsl:n,uniforms:[],attributes:[]}}function pr(n){var a=n??{},e=a.segments,t=e===void 0?32:e,r=`
const float LOOP_PI = 3.141592653589793;

float loopWorldRadius() {
  float nodeWorldRadius = v_sourceNodeSize * u_correctionRatio / u_sizeRatio;
  return max(v_loopRadius * nodeWorldRadius, 0.001);
}

// Cubic B\xE9zier with P0 = P3 = source.
// Control points extend outward orthogonal to the node surface at exit/entry angles.
vec2 path_loop_position(float t, vec2 source, vec2 target) {
  float R = loopWorldRadius();
  float angle = v_loopAngle + (v_loopFixedOrientation > 0.5 ? u_cameraAngle : 0.0);
  float halfSpread = v_loopSpread * 0.5;

  float exitAngle = angle - halfSpread;
  float entryAngle = angle + halfSpread;

  // Control point distance: at t=0.5 the B\xE9zier reaches 0.75 * cpDist * cos(halfSpread)
  // from source. Solve for cpDist so the loop tip reaches exactly R.
  float cpDist = R / (0.75 * cos(halfSpread));

  vec2 cp1 = source + cpDist * vec2(cos(exitAngle), sin(exitAngle));
  vec2 cp2 = source + cpDist * vec2(cos(entryAngle), sin(entryAngle));

  float u = 1.0 - t;
  vec2 d1 = cp1 - source;
  vec2 d2 = cp2 - source;
  return source + 3.0 * t * u * (u * d1 + t * d2);
}

// Approximate arc length via chord sampling
float path_loop_length(vec2 source, vec2 target) {
  float len = 0.0;
  vec2 prev = path_loop_position(0.0, source, target);
  const int STEPS = 16;
  for (int i = 1; i <= STEPS; i++) {
    float t = float(i) / float(STEPS);
    vec2 cur = path_loop_position(t, source, target);
    len += length(cur - prev);
    prev = cur;
  }
  return len;
}
`;return{name:"loop",segments:t,glsl:r,needsNodeSize:!0,uniforms:[],attributes:[{name:"loopRadius",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopAngle",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopSpread",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopFixedOrientation",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{loopRadius:{type:"number",default:4},loopAngle:{type:"number",default:Math.PI/4},loopSpread:{type:"number",default:80*Math.PI/180},loopFixedOrientation:{type:"number",default:0}},spread:{variable:"loopRadius",compute:function(o){return o+4}}}}var zo=et(Xt());function ko(n){return ae(n)==="object"&&"glsl"in n&&!("attributes"in n)}function Po(n){return ae(n)==="object"&&"glsl"in n&&!("attributes"in n)}var zn={shapes:[Fn()],variables:{},layers:[In()],label:{},backdrop:{},labelAttachments:{}},on={paths:[gr(),pr()],extremities:[],variables:{},layers:[at()],defaultHead:"none",defaultTail:"none",label:{}},ba=["nodes","topNodes"],ya=["edges","topEdges"],_a=[].concat(ya,ba),Fo={nodes:zn,edges:on,depthLayers:J(_a)};var Nd=function(a){return a},Od=function(a){return a*a},Md=function(a){return a*(2-a)},Wd=function(a){return(a*=2)<1?.5*a*a:-.5*(--a*(a-2)-1)},Bd=function(a){return a*a*a},Ud=function(a){return--a*a*a+1},Hd=function(a){return(a*=2)<1?.5*a*a*a:.5*((a-=2)*a*a+2)},$d=function(a){return a===0?0:Math.pow(2,10*(a-1))},qd=function(a){return a===1?1:1-Math.pow(2,-10*a)},Vd=function(a){return a===0?0:a===1?1:a<.5?Math.pow(2,10*(2*a-1))/2:(2-Math.pow(2,-10*(2*a-1)))/2},vr={linear:Nd,quadraticIn:Od,quadraticOut:Md,quadraticInOut:Wd,cubicIn:Bd,cubicOut:Ud,cubicInOut:Hd,exponentialIn:$d,exponentialOut:qd,exponentialInOut:Vd};function xa(n){return n?typeof n=="function"?n:vr[n]:vr.linear}function br(n){return ae(n)==="object"&&n!==null&&"attribute"in n}function No(n){return typeof n=="function"}function Oo(n){return ae(n)==="object"&&n!==null&&"when"in n&&typeof n.when=="function"&&"then"in n}function Mo(n){return ae(n)==="object"&&n!==null&&"whenState"in n&&"then"in n}function Wo(n){return ae(n)==="object"&&n!==null&&"whenData"in n&&"then"in n}var jd={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,isDragged:!1},Xd={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,parallelIndex:0,parallelCount:1},Yd={isIdle:!0,isPanning:!1,isZooming:!1,isDragging:!1,hasHovered:!1,hasHighlighted:!1};function Bo(n){return $($({},jd),n)}function Uo(n){return $($({},Xd),n)}function yr(n){return $($({},Yd),n)}var Kd={x:{attribute:"x"},y:{attribute:"y"},size:{whenState:"isHovered",then:{attribute:"size",defaultValue:12},else:{attribute:"size",defaultValue:10}},color:{attribute:"color",defaultValue:"#666"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},labelVisibility:{whenState:"isHovered",then:"visible",else:"auto"},backdropVisibility:{whenState:"isHovered",then:"visible",else:"hidden"},backdropColor:"#ffffff",backdropShadowColor:"rgba(0, 0, 0, 0.5)",backdropShadowBlur:12,backdropPadding:6},Zd={size:{attribute:"size",defaultValue:1},color:{attribute:"color",defaultValue:"#ccc"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"}};var Tt={nodes:$($({},Kd),{},{depth:{whenState:"isHovered",then:"topNodes",else:"nodes"}}),edges:$($({},Zd),{},{depth:{whenState:["isHighlighted","isHovered"],then:"topEdges",else:"edges"}})};function Qd(n){return"min"in n||"max"in n||"minValue"in n||"maxValue"in n||"easing"in n}function Jd(n){return"dict"in n}function Ea(n,a){return typeof n=="string"?a[n]===!0:Array.isArray(n)?n.every(function(e){return a[e]===!0}):ae(n)==="object"&&n!==null?Object.entries(n).every(function(e){var t=oe(e,2),r=t[0],i=t[1];return a[r]===i}):!1}function ec(n,a){var e=a[n.attribute];return e===void 0?n.defaultValue:e}function tc(n,a,e){var t,r,i,o,s=a[n.attribute];if(s===void 0)return n.defaultValue;var l=Number(s);if(isNaN(l))return n.defaultValue;if(n.min===void 0&&n.max===void 0)return l;var u=(t=n.minValue)!==null&&t!==void 0?t:l,d=(r=n.maxValue)!==null&&r!==void 0?r:l;if(d===u){var c;return(c=n.min)!==null&&c!==void 0?c:l}var h=(l-u)/(d-u);h=Math.max(0,Math.min(1,h));var f=xa(n.easing);h=f(h);var g=(i=n.min)!==null&&i!==void 0?i:0,b=(o=n.max)!==null&&o!==void 0?o:1;return g+h*(b-g)}function nc(n,a){var e=a[n.attribute];if(e===void 0)return n.defaultValue;var t=String(e);return t in n.dict?n.dict[t]:n.defaultValue}function ac(n,a,e){return Jd(n)?nc(n,a):Qd(n)?tc(n,a):ec(n,a)}function Ho(n,a){return typeof n=="string"?!!a[n]:Array.isArray(n)?n.every(function(e){return!!a[e]}):ae(n)==="object"&&n!==null?Object.entries(n).every(function(e){var t=oe(e,2),r=t[0],i=t[1];return a[r]===i}):!1}function Ta(n,a,e,t,r,i){if(n==null)return i;if(ae(n)!=="object"&&typeof n!="function")return n;if(Oo(n)){var o=n.when(a,e,t,r)?n.then:n.else;return o===void 0?i:Ta(o,a,e,t,r,i)}if(Mo(n)){var s=Ea(n.whenState,e)?n.then:n.else;return s===void 0?i:Ta(s,a,e,t,r,i)}if(Wo(n)){var l=Ho(n.whenData,a)?n.then:n.else;return l===void 0?i:Ta(l,a,e,t,r,i)}if(No(n)){var u=n(a,e,t,r);return u??i}if(br(n)){var d=ac(n,a);return d??i}return n}function Ze(n){if(n==null)return"static";if(Oo(n))return"graph-state";if(Mo(n)){var a=Ze(n.then),e=n.else!==void 0?Ze(n.else):"static";return $e("item-state",$e(a,e))}if(Wo(n)){var t=Ze(n.then),r=n.else!==void 0?Ze(n.else):"static";return $e(t,r)}return No(n)?"graph-state":(br(n),"static")}function $e(n,a){return n==="graph-state"||a==="graph-state"?"graph-state":n==="item-state"||a==="item-state"?"item-state":"static"}function _r(n){if(!n)return{dependency:"static",xAttribute:null,yAttribute:null};var a=Array.isArray(n)?n:[n],e="static",t=null,r=null,i=H(a),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if("matchData"in s&&"cases"in s)for(var l=s.cases,u=0,d=Object.values(l);u<d.length;u++)for(var c=d[u],h=0,f=Object.values(c);h<f.length;h++){var g=f[h];e=$e(e,Ze(g))}else if("matchState"in s&&"cases"in s){e=$e(e,"item-state");for(var b=s.cases,m=0,p=Object.values(b);m<p.length;m++)for(var v=p[m],y=0,T=Object.values(v);y<T.length;y++){var _=T[y];e=$e(e,Ze(_))}}else if("when"in s&&"then"in s)e="graph-state";else if("whenState"in s){e=$e(e,"item-state");var E=s.then;if(E&&ae(E)==="object")for(var A=0,R=Object.values(E);A<R.length;A++){var S=R[A];e=$e(e,Ze(S))}var L=s.else;if(L&&ae(L)==="object")for(var N=0,C=Object.values(L);N<C.length;N++){var I=C[N];e=$e(e,Ze(I))}}else if("whenData"in s){var k=s.then;if(k&&ae(k)==="object")for(var z=0,B=Object.values(k);z<B.length;z++){var G=B[z];e=$e(e,Ze(G))}var x=s.else;if(x&&ae(x)==="object")for(var F=0,U=Object.values(x);F<U.length;F++){var O=U[F];e=$e(e,Ze(O))}}else for(var D=0,j=Object.entries(s);D<j.length;D++){var V=oe(j[D],2),ee=V[0],Se=V[1];if(!Tr.has(ee)&&(e=$e(e,Ze(Se)),(ee==="x"||ee==="y")&&br(Se))){var ce=Se.attribute;ee==="x"&&!t&&(t=ce),ee==="y"&&!r&&(r=ce)}}}}catch(Q){i.e(Q)}finally{i.f()}return{dependency:e,xAttribute:t,yAttribute:r}}var ct={size:10,color:"#666",opacity:1,shape:"circle",rotationAlignment:"viewport",labelRotationAlignment:"viewport",visibility:"visible",depth:"nodes",zIndex:0,label:"",labelColor:"#000",labelSize:12,labelFont:"sans-serif",labelVisibility:"auto",labelPosition:"right",labelAngle:0,labelDepth:"nodes",backdropVisibility:"hidden",backdropColor:"transparent",backdropShadowColor:"transparent",backdropShadowBlur:0,backdropPadding:0,backdropBorderColor:"transparent",backdropBorderWidth:0,backdropCornerRadius:0,backdropLabelPadding:-1,backdropArea:"both",labelAttachment:null,labelAttachmentPlacement:"below"},xr={size:1,color:"#ccc",opacity:1,path:"straight",selfLoopPath:"loop",parallelSpread:.25,tail:"none",head:"none",visibility:"visible",depth:"edges",zIndex:0,label:"",labelColor:"#666",labelVisibility:"auto",labelDepth:"edges"},Tr=new Set(["when","whenState","whenData","then","else"]),Io=Object.keys(ct),rc=Object.values(ct),Go=Object.keys(xr),ic=Object.values(xr);function sn(n,a,e,t,r,i,o){for(var s in a){var l;if(!Tr.has(s)){var u=(l=n[s])!==null&&l!==void 0?l:o[s];n[s]=Ta(a[s],e,t,r,i,u)}}"depth"in a&&!("labelDepth"in a)&&(n.labelDepth=n.depth)}function $o(n,a,e,t,r,i,o){var s=H(a),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;if("matchData"in u&&"cases"in u){var d,c=String((d=e[u.matchData])!==null&&d!==void 0?d:""),h=u.cases;c in h&&sn(n,h[c],e,t,r,i,o)}else if("matchState"in u&&"cases"in u){var f,g=String((f=t[u.matchState])!==null&&f!==void 0?f:""),b=u.cases;g in b&&sn(n,b[g],e,t,r,i,o)}else if("when"in u&&"then"in u){var m=u.when;if(!m(e,t,r,i))continue;sn(n,u.then,e,t,r,i,o)}else if("whenState"in u&&"then"in u){if(!Ea(u.whenState,t))continue;sn(n,u.then,e,t,r,i,o)}else if("whenData"in u&&"then"in u){if(!Ho(u.whenData,e))continue;sn(n,u.then,e,t,r,i,o)}else sn(n,u,e,t,r,i,o)}}catch(p){s.e(p)}finally{s.f()}}function Er(n,a,e,t,r,i){for(var o=i||{},s=o,l=0,u=Io.length;l<u;l++)s[Io[l]]=rc[l];if(s.x=void 0,s.y=void 0,s.labelBackgroundColor=void 0,s.labelBackgroundPadding=void 0,s.labelCursor=void 0,!n){var d,c,h,f,g;return s.x=(d=a.x)!==null&&d!==void 0?d:0,s.y=(c=a.y)!==null&&c!==void 0?c:0,o.size=(h=a.size)!==null&&h!==void 0?h:10,o.color=(f=a.color)!==null&&f!==void 0?f:"#666",o.label=(g=a.label)!==null&&g!==void 0?g:"",o}var b=Array.isArray(n)?n:[n];return $o(s,b,a,e,t,r,ct),o}function Sr(n,a,e,t,r,i){for(var o=i||{},s=o,l=0,u=Go.length;l<u;l++)s[Go[l]]=ic[l];if(!n){var d,c,h;return o.size=(d=a.size)!==null&&d!==void 0?d:1,o.color=(c=a.color)!==null&&c!==void 0?c:"#ccc",o.label=(h=a.label)!==null&&h!==void 0?h:"",o}var f=Array.isArray(n)?n:[n];return $o(s,f,a,e,t,r,xr),typeof s.labelPosition=="number"&&(s.labelPosition=void 0),o}function oc(n,a,e){var t,r;if(n==null)return e;if(typeof n=="function")return(t=n(a))!==null&&t!==void 0?t:e;if(ae(n)==="object"&&"when"in n){var i,o=n,s=o.when(a),l=s?o.then:o.else;return l===void 0?e:typeof l=="function"?(i=l(a))!==null&&i!==void 0?i:e:l??e}if(ae(n)==="object"&&"whenState"in n){var u,d=n,c=Ea(d.whenState,a),h=c?d.then:d.else;return h===void 0?e:typeof h=="function"?(u=h(a))!==null&&u!==void 0?u:e:h??e}return(r=n)!==null&&r!==void 0?r:e}function Rr(n,a){var e={};if(!n)return e;var t=Array.isArray(n)?n:[n],r=H(t),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;if("when"in o&&"then"in o){var s=o.when(a),l=s?o.then:o.else;l&&ae(l)==="object"&&mr(e,l,a)}else if("whenState"in o&&"then"in o){var u=Ea(o.whenState,a),d=u?o.then:o.else;d&&ae(d)==="object"&&mr(e,d,a)}else mr(e,o,a)}}catch(c){r.e(c)}finally{r.f()}return e}function mr(n,a,e){for(var t=0,r=Object.entries(a);t<r.length;t++){var i=oe(r[t],2),o=i[0],s=i[1];Tr.has(o)||(n[o]=oc(s,e))}}var Sa=(function(n){function a(){var e;return re(this,a),e=me(this,a),e.rawEmitter=e,e}return be(a,n),ie(a)})(zo.EventEmitter);var qo=Fo;function Ar(n,a){var e=a.size;if(e!==0){var t=n.length;n.length+=e;var r=0;a.forEach(function(i){n[t+r]=i,r++})}}function Vo(n){n=n||{};for(var a=0,e=arguments.length<=1?0:arguments.length-1;a<e;a++){var t=a+1<1||arguments.length<=a+1?void 0:arguments[a+1];t&&Object.assign(n,t)}return n}function ln(n,a){for(var e in a)if(Object.prototype.hasOwnProperty.call(a,e)&&a[e]!==n[e])return!0;return!1}function jo(n,a){var e=n,t=a;for(var r in e)if(Object.prototype.hasOwnProperty.call(e,r)&&e[r]!==t[r])return!1;for(var i in t)if(Object.prototype.hasOwnProperty.call(t,i)&&t[i]!==e[i])return!1;return!0}function Gt(n,a,e){e?n.add(a):n.delete(a)}var Xo=et(en());var Yo={easing:"quadraticInOut",duration:150};function Et(n){return n.labelVisibility==="visible"&&n.visibility!=="hidden"}function wr(n){return n.backdropVisibility==="visible"&&n.visibility!=="hidden"}function Ra(n){return[n.rotationAlignment==="graph"?1:0,n.labelRotationAlignment==="graph"?1:0]}function Dr(n,a,e){var t=n[a];if(t)for(var r=0;r<t.length;r++){var i=t[r];if(!(e<i.offset||e>=i.offset+i.count)){if(i.count===1)t.splice(r,1);else if(e===i.offset)i.offset++,i.count--;else if(e===i.offset+i.count-1)i.count--;else{var o=e+1,s=i.offset+i.count-o;i.count=e-i.offset,t.splice(r+1,0,{offset:o,count:s})}return}}}function Cr(n,a,e){if(!n[a]){n[a]=[{offset:e,count:1}];return}for(var t=n[a],r=t.length,i=0;i<t.length;i++)if(e<t[i].offset){r=i;break}var o=r>0?t[r-1]:null,s=r<t.length?t[r]:null,l=o&&o.offset+o.count===e,u=s&&e+1===s.offset;l&&u?(o.count+=1+s.count,t.splice(r,1)):l?o.count++:u?(s.offset--,s.count++):t.splice(r,0,{offset:e,count:1})}function Ko(n){if(!(0,Xo.default)(n))throw new Error("Sigma: invalid graph instance.")}function Aa(n){var a=oe(n.x,2),e=a[0],t=a[1],r=oe(n.y,2),i=r[0],o=r[1],s=Math.max(t-e,o-i),l=(t+e)/2,u=(o+i)/2;(s===0||Math.abs(s)===1/0||isNaN(s))&&(s=1),isNaN(l)&&(l=0),isNaN(u)&&(u=0);var d=function(h){return{x:.5+(h.x-l)/s,y:.5+(h.y-u)/s}};return d.applyTo=function(c){c.x=.5+(c.x-l)/s,c.y=.5+(c.y-u)/s},d.inverse=function(c){return{x:l+s*(c.x-.5),y:u+s*(c.y-.5)}},d.ratio=s,d}var wa={hideEdgesOnMove:!1,hideLabelsOnMove:!1,renderLabels:!0,renderEdgeLabels:!1,edgeLabelAnchors:"nodeLabels",enableEdgeEvents:!1,nodeLabelEvents:!1,edgeLabelEvents:!1,pickingDownSizingRatio:2,nodePickingPadding:0,edgePickingPadding:4,labelPickingPadding:10,stagePadding:30,minEdgeThickness:1.7,antiAliasingFeather:1,antialiasEdges:!0,antialiasNodes:!0,dragTimeout:100,draggedEventsTolerance:3,inertiaDuration:200,inertiaRatio:3,zoomDuration:250,zoomingRatio:1.7,doubleClickTimeout:300,doubleClickZoomingRatio:2.2,doubleClickZoomingDuration:200,tapMoveTolerance:10,zoomToSizeRatioFunction:Math.sqrt,itemSizesReference:"positions",autoRescale:!0,autoRescaleContent:"positions",enableNodeDrag:!1,getDraggedNodes:function(a){return[a]},dragPositionToAttributes:null,labelDensity:1,labelGridCellSize:100,labelRenderedSizeThreshold:6,labelPixelSnapping:!0,minCameraRatio:null,maxCameraRatio:null,enableCameraZooming:!0,enableCameraPanning:!0,enableCameraRotation:!0,enableCameraMouseRotation:!0,cameraPanBoundaries:null,gestureTarget:"graph",sharedGestureWheelMessage:"Use Ctrl + scroll to zoom the graph",sharedGestureAppleWheelMessage:"Use \u2318 + scroll to zoom the graph",sharedGestureTouchMessage:"Use two fingers to move the graph",allowInvalidContainer:!1,DEBUG_displayPickingLayer:!1,DEBUG_logShaders:!1,DEBUG_logRenderStats:!1,DEBUG_gpuTimerQueries:!1};function Da(n){if(typeof n.labelDensity!="number"||n.labelDensity<0)throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");var a=n.minCameraRatio,e=n.maxCameraRatio;if(typeof a=="number"&&typeof e=="number"&&e<a)throw new Error("Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.")}function Zo(n){return Vo({},wa,n)}var sc=new Set(["italic","oblique"]),lc=new Set(["bold","bolder","lighter"]);function Ca(n){for(var a="normal",e="normal",t=n.trim(),r=t.split(/\s+/),i=0,o=0;o<r.length;o++){var s=r[o].toLowerCase();if(sc.has(s))e=s,i=o+1;else if(lc.has(s)||/^\d{3}$/.test(s))a=s,i=o+1;else if(s==="normal")i=o+1;else break}var l=r.slice(i).join(" ");return{family:l||t,weight:a,style:e}}function un(n,a,e){var t=document.createElement(n);if(a)for(var r in a)t.style[r]=a[r];if(e)for(var i in e)t.setAttribute(i,e[i]);return t}function Nn(){return typeof window.devicePixelRatio<"u"?window.devicePixelRatio:1}var ss=et(Xt());function uc(n){var a=n.type===WebGL2RenderingContext.FLOAT&&!n.normalized,e=n.type===WebGL2RenderingContext.UNSIGNED_BYTE&&n.size===4&&n.normalized;if(!a&&!e)throw new Error('Attribute "'.concat(n.name,'" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));return n.normalized?1:n.size}function Lr(n){var a=0;return n.forEach(function(e){return a+=uc(e)}),a}function ls(n,a,e){var t=n==="VERTEX"?a.VERTEX_SHADER:a.FRAGMENT_SHADER,r=a.createShader(t);if(r===null)throw new Error("loadShader: error while creating the shader");a.shaderSource(r,e),a.compileShader(r);var i=a.getShaderParameter(r,a.COMPILE_STATUS);if(!i){var o=a.getShaderInfoLog(r);throw a.deleteShader(r),new Error(`loadShader: error while compiling the shader:
`.concat(o,`
`).concat(e))}return r}function Pr(n,a){return ls("VERTEX",n,a)}function Fr(n,a){return ls("FRAGMENT",n,a)}function Ir(n,a){var e=n.createProgram();if(e===null)throw new Error("loadProgram: error while creating the program.");var t,r;for(t=0,r=a.length;t<r;t++)n.attachShader(e,a[t]);n.linkProgram(e);var i=n.getProgramParameter(e,n.LINK_STATUS);if(!i){var o=n.getProgramInfoLog(e);throw n.deleteProgram(e),new Error("loadProgram: error while linking the program: ".concat(o))}return e}function Qo(n){var a=n.gl,e=n.buffer,t=n.program,r=n.vertexShader,i=n.fragmentShader;a.deleteShader(r),a.deleteShader(i),a.deleteProgram(t),a.deleteBuffer(e)}function _e(n){return n%1===0?n.toFixed(1):n.toString()}var Ga=new Map,us=new Map,dc=0;function ds(n,a){var e,t=(e=n.variables)===null||e===void 0||(e=e[a.source||a.name.replace(/^a_/,"")])===null||e===void 0?void 0:e.default,r=typeof t=="number"?t:typeof a.defaultValue=="number"?a.defaultValue:0;return _e(r)}function za(n,a,e){var t,r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:function(o){return"v_".concat(o.name.replace(/^a_/,""))},i=[a,e].concat(J(n.uniforms.filter(function(o){return o.type==="float"}).map(function(o){var s;return _e((s=o.value)!==null&&s!==void 0?s:0)})),J(((t=n.attributes)!==null&&t!==void 0?t:[]).map(r)));return"sdf_".concat(n.name,"(").concat(i.join(", "),")")}function cc(n){var a,e=n.name,t=n.uniforms.filter(function(o){return o.type==="float"&&o.value!==void 0&&o.value!==0}).map(function(o){return"".concat(o.name.replace("u_",""),"=").concat(o.value)}).sort(),r=((a=n.attributes)!==null&&a!==void 0?a:[]).map(function(o){var s;return"".concat(o.name,"@").concat((s=o.source)!==null&&s!==void 0?s:"","=").concat(ds(n,o))}),i=[].concat(J(t),J(r));return i.length>0&&(e+="#"+i.join("#")),e}function hc(n){var a=cc(n);if(!Ga.has(a)){var e={},t=H(n.uniforms),r;try{for(t.s();!(r=t.n()).done;){var i=r.value;i.type==="float"&&i.value!==void 0&&(e[i.name]=i.value)}}catch(o){t.e(o)}finally{t.f()}Ga.set(a,{shape:n,uniformValues:e,slug:a}),us.set(a,dc++)}return a}function Un(n){var a;return(a=us.get(n))!==null&&a!==void 0?a:-1}function cs(n){var a=[],e=new Set,t=new Set,r=/mat2 rotate2D\(float angle\)\s*\{[^}]+\}/,i=H(n),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if(!t.has(s.name)){t.add(s.name);var l=s.glsl;r.test(l)&&(e.has("rotate2D")?l=l.replace(r,""):e.add("rotate2D")),a.push(l)}}}catch(u){i.e(u)}finally{i.f()}return a.join(`
`)}function fc(){return cs(Array.from(Ga.values()).map(function(n){return n.shape}))}function gc(n){var a=Array.from(Ga.entries());if(a.length===0)return`
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;var e=a.map(function(t,r){var i=oe(t,2),o=i[0],s=i[1].shape,l=za(s,"uv","size",function(u){var d=u.name.replace(/^a_/,"");return n!=null&&n.has(d)?"g_".concat(d):ds(s,u)});return"    case ".concat(r,": return ").concat(l,"; // ").concat(o)}).join(`
`);return`
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(e,`
    default: return length(uv) - size;
  }
}
`)}function Gr(n){return cs(n)}function Hn(n){return J(new Map(n.flatMap(function(a){return a.uniforms}).map(function(a){return[a.name,a]})).values())}function pc(n,a){if(n.length===0)return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;var e=function(c){return za(c,"uv","size")},t=function(c){var h,f;return(h=c.inradiusFactorGLSL)!==null&&h!==void 0?h:_e((f=c.inradiusFactor)!==null&&f!==void 0?f:1)};if(n.length===1){var r=n[0];return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = `.concat(e(r),`;
  context.inradiusFactor = `).concat(t(r),`;
}
`)}var i=n.map(function(d,c){return"    case ".concat(c,": // ").concat(d.name,`
      context.sdf = `).concat(e(d),`;
      context.inradiusFactor = `).concat(t(d),`;
      break;`)}).join(`
`),o=n[0],s="",l="shapeId";if(a&&a.length>1){var u=a.map(function(d,c){return"    case ".concat(d,": return ").concat(c,"; // ").concat(n[c].name)}).join(`
`);s=`
int globalToLocalShapeId(int globalId) {
  switch (globalId) {
`.concat(u,`
    default: return 0;
  }
}
`),l="globalToLocalShapeId(shapeId)"}return"".concat(s,`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  switch (`).concat(l,`) {
`).concat(i,`
    default:
      context.sdf = `).concat(e(o),`;
      context.inradiusFactor = `).concat(t(o),`;
  }
}
`)}var cn={right:0,left:1,above:2,below:3,over:4},hn=5,zr=3,hs=`
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`,$n=`
mat2 rotate2D(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}
`,fs=`
vec2 getLabelDirection(float positionMode) {
  if (positionMode < 0.5) return vec2(1.0, 0.0);   // Right
  if (positionMode < 1.5) return vec2(-1.0, 0.0);  // Left
  if (positionMode < 2.5) return vec2(0.0, -1.0);  // Above
  if (positionMode < 3.5) return vec2(0.0, 1.0);   // Below
  return vec2(0.0);                                 // Over (centered)
}
`,vc=`
float sdfBox(vec2 p, vec2 halfSize) {
  vec2 d = abs(p) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
`,mc=`
float sdfRotatedBox(vec2 p, vec2 halfSize, float angle) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfBox(rotatedP, halfSize);
}
`,bc=`
float sdfRoundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}
`,yc=`
float sdfRoundedRotatedBox(vec2 p, vec2 halfSize, float angle, float radius) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfRoundedBox(rotatedP, halfSize, radius);
}
`,gs=`
vec2 labelBoxCenter(float positionMode, float labelStart, vec2 halfSize, float textHalfY) {
  if (positionMode < 0.5) return vec2(labelStart + halfSize.x, 0.0);    // right
  if (positionMode < 1.5) return vec2(-(labelStart + halfSize.x), 0.0); // left
  if (positionMode < 2.5) return vec2(0.0, -(labelStart + textHalfY));  // above
  if (positionMode < 3.5) return vec2(0.0, labelStart + textHalfY);     // below
  return vec2(0.0);                                                     // over
}
`,Nr=2,ht=`
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Nr,`;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Nt=`
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Nr,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),_c=`
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Nr,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 texel = texelFetch(nodeDataTexture, coord, 0);
  float r = floor(texel.b / 65536.0);
  float g = floor(mod(texel.b, 65536.0) / 256.0);
  float b = mod(texel.b, 256.0);
  return vec4(r / 255.0, g / 255.0, b / 255.0, texel.a);
}
`),fn=`
vec4 readFrameTexel(sampler2D frameTexture, int frameTextureWidth, int index) {
  ivec2 coord = ivec2(index % frameTextureWidth, index / frameTextureWidth);
  return texelFetch(frameTexture, coord, 0);
}
`;function xc(n,a){var e=function(o){return za(o,"uv","size")};if(n.length===1)return{code:Jo(e(n[0])),multiShape:!1};var t=n.map(function(i,o){return"    case ".concat(a?a[o]:o,": return ").concat(e(i),";")}).join(`
`),r=`
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(t,`
    default: return `).concat(e(n[0]),`;
  }
}
int g_shapeId;
`).concat(Jo("queryShapeSDF(g_shapeId, uv, size)"),`
`);return{code:r,multiShape:!0}}function Jo(n){return`
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(n,` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`)}function Tc(n,a){for(;!{}.hasOwnProperty.call(n,a)&&(n=It(n))!==null;);return n}function kr(){return kr=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(n,a,e){var t=Tc(n,a);if(t){var r=Object.getOwnPropertyDescriptor(t,a);return r.get?r.get.call(arguments.length<3?n:e):r.value}},kr.apply(null,arguments)}function Ee(n,a,e,t){var r=kr(It(1&t?n.prototype:n),a,e);return 2&t&&typeof r=="function"?function(i){return r.apply(e,i)}:r}var Ec=1024,Sc=1.5,Rc=4096,ps=-1,Na=(function(){function n(a,e){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:Ec;re(this,n),w(this,"texture",null),w(this,"dirty",!1),w(this,"dirtyRangeStart",1/0),w(this,"dirtyRangeEnd",-1),w(this,"indexMap",new Map),w(this,"freeIndices",[]),w(this,"nextIndex",0),this.gl=a,this.TEXELS_PER_ITEM=e,this.capacity=this.roundUpToPowerOfTwo(t);var r=this.computeTextureDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.data=new Float32Array(this.textureWidth*this.textureHeight*4),this.createTexture()}return ie(n,[{key:"computeTextureDimensions",value:function(e){var t=e*this.TEXELS_PER_ITEM,r=Math.min(t,Rc),i=Math.ceil(t/r);return{width:r,height:i}}},{key:"roundUpToPowerOfTwo",value:function(e){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,e))))}},{key:"createTexture",value:function(){var e=this.gl;this.texture=e.createTexture(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,this.textureWidth,this.textureHeight,0,e.RGBA,e.FLOAT,this.data),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null)}},{key:"resize",value:function(e){if(!(e<=this.capacity)){var t=this.roundUpToPowerOfTwo(Math.ceil(e*Sc)),r=this.gl,i=this.computeTextureDimensions(t),o=new Float32Array(i.width*i.height*4);o.set(this.data),this.texture&&r.deleteTexture(this.texture),this.data=o,this.capacity=t,this.textureWidth=i.width,this.textureHeight=i.height,this.createTexture(),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.nextIndex}}},{key:"allocate",value:function(e){var t=this.indexMap.get(e);if(t!==void 0)return t;var r;return this.freeIndices.length>0?r=this.freeIndices.pop():(r=this.nextIndex++,r>=this.capacity&&this.resize(r+1)),this.indexMap.set(e,r),r}},{key:"free",value:function(e){var t=this.indexMap.get(e);if(t!==void 0){this.indexMap.delete(e),this.freeIndices.push(t);for(var r=t*this.TEXELS_PER_ITEM*4,i=0;i<this.TEXELS_PER_ITEM*4;i++)this.data[r+i]=0;this.markDirty(t)}}},{key:"getIndex",value:function(e){var t;return(t=this.indexMap.get(e))!==null&&t!==void 0?t:-1}},{key:"has",value:function(e){return this.indexMap.has(e)}},{key:"markDirty",value:function(e){this.dirty=!0,this.dirtyRangeStart=Math.min(this.dirtyRangeStart,e),this.dirtyRangeEnd=Math.max(this.dirtyRangeEnd,e+1)}},{key:"upload",value:function(){if(!(!this.dirty||!this.texture)){var e=this.gl,t=this.textureWidth;e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.texture);var r=this.dirtyRangeStart*this.TEXELS_PER_ITEM,i=Math.min(this.dirtyRangeEnd*this.TEXELS_PER_ITEM,this.capacity*this.TEXELS_PER_ITEM);if(r<i)for(var o=Math.floor(r/t),s=Math.floor((i-1)/t),l=o;l<=s;l++){var u=l*t,d=Math.min(u+t,this.capacity*this.TEXELS_PER_ITEM),c=Math.max(r,u),h=Math.min(i,d);if(c<h){var f=c-u,g=h-c,b=this.data.subarray(c*4,h*4);e.texSubImage2D(e.TEXTURE_2D,0,f,l,g,1,e.RGBA,e.FLOAT,b)}}e.bindTexture(e.TEXTURE_2D,null),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}}},{key:"bind",value:function(e){var t=this.gl;t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getCapacity",value:function(){return this.capacity}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"getTexelsPerItem",value:function(){return this.TEXELS_PER_ITEM}},{key:"getCount",value:function(){return this.indexMap.size}},{key:"getHighWaterMark",value:function(){return this.nextIndex}},{key:"isDirty",value:function(){return this.dirty}},{key:"clear",value:function(){this.indexMap.clear(),this.freeIndices=[],this.nextIndex=0,this.data.fill(0),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.capacity}},{key:"restore",value:function(){this.createTexture(),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"kill",value:function(){this.texture&&(this.gl.deleteTexture(this.texture),this.texture=null),this.indexMap.clear(),this.freeIndices=[]}}])})();function qe(n){var a={},e={},t=0,r=H(n),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=H(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var u=l.value,d=u.name.replace(/^a_/,"");d in a||(a[d]=t,e[d]=u,t+=u.size)}}catch(c){s.e(c)}finally{s.f()}}}catch(c){r.e(c)}finally{r.f()}return{floatsPerItem:t,texelsPerItem:Math.max(1,Math.ceil(t/4)),offsets:a,specs:e}}var Oa=(function(n){function a(e,t,r){var i;return re(this,a),i=me(this,a,[e,t.texelsPerItem,r]),i.floatsPerItem=t.floatsPerItem,i}return be(a,n),ie(a,[{key:"updateAllAttributes",value:function(t,r){var i=this.indexMap.get(t);i===void 0&&(i=this.allocate(t));for(var o=i*this.TEXELS_PER_ITEM*4,s=Math.min(r.length,this.floatsPerItem),l=0;l<s;l++)this.data[o+l]=r[l];this.markDirty(i)}},{key:"updateAllAttributesAtRow",value:function(t,r){t>=this.capacity&&this.resize(t+1);for(var i=t*this.TEXELS_PER_ITEM*4,o=Math.min(r.length,this.floatsPerItem),s=0;s<o;s++)this.data[i+s]=r[s];this.markDirty(t)}}])})(Na);function Ma(n,a,e){for(var t=[],r=new Set,i=0;i<n.length;i++){var o=n[i],s=H(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var u=l.value,d=u.name.replace(/^a_/,"");if(!r.has(d)){r.add(d);var c=a.offsets[d];if(c!==void 0){var h=e?.get(i);t.push({sourceKey:u.source||d,packedOffset:c,size:u.size,isColor:u.size===4&&!!u.normalized,defaultNum:typeof u.defaultValue=="number"?u.defaultValue:u.defaultValue===!0?1:0,defaultColor:typeof u.defaultValue=="string"?u.defaultValue:"",sourceIndex:i,hasLifecycleHook:!!(h!=null&&h.getAttributeData)})}}}}catch(f){s.e(f)}finally{s.f()}}return t}function Wa(n,a,e,t,r,i){e.fill(0);for(var o=0,s=n.length;o<s;o++){var l=n[o],u=l.packedOffset,d=void 0;if(l.hasLifecycleHook){var c=r.get(l.sourceIndex-i);d=c.getAttributeData(a,l.sourceKey),d===null&&(d=a[l.sourceKey])}else d=a[l.sourceKey];if(l.isColor){var h=typeof d=="string"?d:l.defaultColor||t,f=xt(h),g=oe(f,4),b=g[0],m=g[1],p=g[2],v=g[3];e[u]=b/255,e[u+1]=m/255,e[u+2]=p/255,e[u+3]=v/255}else if(l.size===1)e[u]=typeof d=="number"?d:typeof d=="boolean"?d?1:0:l.defaultNum;else{var y=Array.isArray(d)?d:null;if(y)for(var T=0;T<l.size;T++){var _;e[u+T]=(_=y[T])!==null&&_!==void 0?_:0}}}}var La=["r","g","b","a"];function dn(n,a){var e=n.offsets,t=n.specs,r=n.texelsPerItem,i=n.floatsPerItem,o=Object.keys(e);if(o.length===0||i===0)return{fetchCode:"",varyingAssignments:""};var s=a.varPrefix,l=a.baseTexelExpr,u=a.textureWidthUniform,d=a.textureSamplerUniform,c=a.outputPrefix,h=c===void 0?"v_":c,f=[];f.push("  int ".concat(s,"BaseTexel = ").concat(l,";")),f.push("");for(var g=0;g<r;g++)f.push("  ivec2 ".concat(s,"Coord").concat(g," = ivec2((").concat(s,"BaseTexel + ").concat(g,") % ").concat(u,", (").concat(s,"BaseTexel + ").concat(g,") / ").concat(u,");")),f.push("  vec4 ".concat(s,"Texel").concat(g," = texelFetch(").concat(d,", ").concat(s,"Coord").concat(g,", 0);"));f.push("");for(var b=[],m=function(){var T=v[p],_=t[T],E=e[T],A=Math.floor(E/4),R=E%4,S="".concat(s,"Texel").concat(A),L="".concat(s,"Texel").concat(A+1),N="".concat(s,"Fetched_").concat(T);if(_.size===1)f.push("  float ".concat(N," = ").concat(S,".").concat(La[R],";"));else if(_.size===4&&R===0)f.push("  vec4 ".concat(N," = ").concat(S,";"));else{var C=R+_.size;if(C<=4){var I="vec".concat(_.size),k=La.slice(R,C).join("");f.push("  ".concat(I," ").concat(N," = ").concat(S,".").concat(k,";"))}else{var z=_.size===4?"vec4":"vec".concat(_.size),B=La.slice(R).map(function(F){return"".concat(S,".").concat(F)}),G=La.slice(0,C-4).map(function(F){return"".concat(L,".").concat(F)}),x=[].concat(J(B),J(G)).join(", ");f.push("  ".concat(z," ").concat(N," = ").concat(z,"(").concat(x,");"))}}b.push("  ".concat(h).concat(T," = ").concat(N,";"))},p=0,v=o;p<v.length;p++)m();return{fetchCode:f.join(`
`),varyingAssignments:b.join(`
`)}}function Or(n,a,e){if(!(!a||e.type==="sampler2D"))switch(e.type){case"float":n.uniform1f(a,e.value);break;case"int":case"bool":n.uniform1i(a,e.value);break;case"vec2":n.uniform2fv(a,e.value);break;case"vec3":n.uniform3fv(a,e.value);break;case"vec4":n.uniform4fv(a,e.value);break;case"mat3":n.uniformMatrix3fv(a,!1,e.value);break;case"mat4":n.uniformMatrix4fv(a,!1,e.value);break}}var Ac=w(w(w(w(w(w(w(w({},WebGL2RenderingContext.BOOL,1),WebGL2RenderingContext.BYTE,1),WebGL2RenderingContext.UNSIGNED_BYTE,1),WebGL2RenderingContext.SHORT,2),WebGL2RenderingContext.UNSIGNED_SHORT,2),WebGL2RenderingContext.INT,4),WebGL2RenderingContext.UNSIGNED_INT,4),WebGL2RenderingContext.FLOAT,4);function ka(n){var a=n.match(/^(#version[^\n]*\n)/);return a?a[1]+`#define PICKING_MODE
`+n.slice(a[1].length):`#define PICKING_MODE
`+n}var Ot=(function(){function n(a,e,t){re(this,n),w(this,"floats",new Float32Array),w(this,"ints",new Uint32Array),w(this,"constantArray",new Float32Array),w(this,"capacity",0),w(this,"verticesCount",0),w(this,"bufferGeneration",0),w(this,"uploadedGeneration",new Map),w(this,"constantBufferGeneration",0),w(this,"uploadedConstantGeneration",new Map),w(this,"renderOffset",0),w(this,"renderCount",-1),w(this,"debugStats",{drawCalls:0,verticesDrawn:0,bufferUploadBytes:0}),w(this,"shadersLogged",!1),w(this,"pickProgram",null);var r=this.getDefinition();if(this.VERTICES=r.VERTICES,this.VERTEX_SHADER_SOURCE=r.VERTEX_SHADER_SOURCE,this.FRAGMENT_SHADER_SOURCE=r.FRAGMENT_SHADER_SOURCE,this.UNIFORMS=r.UNIFORMS,this.ATTRIBUTES=r.ATTRIBUTES,this.METHOD=r.METHOD,this.CONSTANT_ATTRIBUTES="CONSTANT_ATTRIBUTES"in r?r.CONSTANT_ATTRIBUTES:[],this.CONSTANT_DATA="CONSTANT_DATA"in r?r.CONSTANT_DATA:[],this.isInstanced="CONSTANT_ATTRIBUTES"in r,this.ATTRIBUTES_ITEMS_COUNT=Lr(this.ATTRIBUTES),this.STRIDE=this.VERTICES*this.ATTRIBUTES_ITEMS_COUNT,this.renderer=t,this.normalProgram=this.getProgramInfo("normal",a,r.VERTEX_SHADER_SOURCE,r.FRAGMENT_SHADER_SOURCE,null),this.pickProgram=this.getProgramInfo("pick",a,ka(r.VERTEX_SHADER_SOURCE),ka(r.FRAGMENT_SHADER_SOURCE),null),this.isInstanced){var i=Lr(this.CONSTANT_ATTRIBUTES);if(this.CONSTANT_DATA.length!==this.VERTICES)throw new Error("Program: error while getting constant data (expected ".concat(this.VERTICES," items, received ").concat(this.CONSTANT_DATA.length," instead)"));this.constantArray=new Float32Array(this.CONSTANT_DATA.length*i);for(var o=0;o<this.CONSTANT_DATA.length;o++){var s=this.CONSTANT_DATA[o];if(s.length!==i)throw new Error("Program: error while getting constant data (one vector has ".concat(s.length," items instead of ").concat(i,")"));for(var l=0;l<s.length;l++)this.constantArray[o*i+l]=s[l]}this.STRIDE=this.ATTRIBUTES_ITEMS_COUNT}}return ie(n,[{key:"kill",value:function(){Qo(this.normalProgram),this.pickProgram&&Qo(this.pickProgram)}},{key:"resetDebugStats",value:function(){this.debugStats.drawCalls=0,this.debugStats.verticesDrawn=0,this.debugStats.bufferUploadBytes=0}},{key:"getProgramInfo",value:function(e,t,r,i,o){var s=t.createBuffer();if(s===null)throw new Error("Program: error while creating the WebGL buffer.");var l=Pr(t,r),u=Fr(t,i),d=Ir(t,[l,u]),c={};this.UNIFORMS.forEach(function(g){var b=t.getUniformLocation(d,g);b&&(c[g]=b)});var h={};this.ATTRIBUTES.forEach(function(g){h[g.name]=t.getAttribLocation(d,g.name)});var f;if(this.isInstanced&&(this.CONSTANT_ATTRIBUTES.forEach(function(g){h[g.name]=t.getAttribLocation(d,g.name)}),f=t.createBuffer(),f===null))throw new Error("Program: error while creating the WebGL constant buffer.");return{name:e,program:d,gl:t,frameBuffer:o,buffer:s,constantBuffer:f||{},uniformLocations:c,attributeLocations:h,isPicking:e==="pick",vertexShader:l,fragmentShader:u}}},{key:"bindProgram",value:function(e){var t=this,r=0,i=e.gl,o=e.buffer;if(this.isInstanced){if(i.bindBuffer(i.ARRAY_BUFFER,e.constantBuffer),r=0,this.CONSTANT_ATTRIBUTES.forEach(function(d){return r+=t.bindAttribute(d,e,r,!1)}),this.uploadedConstantGeneration.get(e.constantBuffer)!==this.constantBufferGeneration){var l;i.bufferData(i.ARRAY_BUFFER,this.constantArray,i.STATIC_DRAW),this.uploadedConstantGeneration.set(e.constantBuffer,this.constantBufferGeneration),(l=this.renderer)!==null&&l!==void 0&&l.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.constantArray.byteLength)}if(i.bindBuffer(i.ARRAY_BUFFER,e.buffer),r=this.renderOffset*this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT,this.ATTRIBUTES.forEach(function(d){return r+=t.bindAttribute(d,e,r,!0)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var u;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(u=this.renderer)!==null&&u!==void 0&&u.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}}else if(i.bindBuffer(i.ARRAY_BUFFER,o),r=0,this.ATTRIBUTES.forEach(function(d){return r+=t.bindAttribute(d,e,r)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var s;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(s=this.renderer)!==null&&s!==void 0&&s.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}i.bindBuffer(i.ARRAY_BUFFER,null)}},{key:"unbindProgram",value:function(e){var t=this;this.isInstanced?(this.CONSTANT_ATTRIBUTES.forEach(function(r){return t.unbindAttribute(r,e,!1)}),this.ATTRIBUTES.forEach(function(r){return t.unbindAttribute(r,e,!0)})):this.ATTRIBUTES.forEach(function(r){return t.unbindAttribute(r,e)})}},{key:"bindAttribute",value:function(e,t,r,i){var o=Ac[e.type];if(typeof o!="number")throw new Error('Program.bind: yet unsupported attribute type "'.concat(e.type,'"'));var s=t.attributeLocations[e.name],l=t.gl;if(s!==-1){l.enableVertexAttribArray(s);var u=this.isInstanced?(i?this.ATTRIBUTES_ITEMS_COUNT:Lr(this.CONSTANT_ATTRIBUTES))*Float32Array.BYTES_PER_ELEMENT:this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT;l.vertexAttribPointer(s,e.size,e.type,e.normalized||!1,u,r),this.isInstanced&&i&&l.vertexAttribDivisor(s,1)}return e.size*o}},{key:"unbindAttribute",value:function(e,t,r){var i=t.attributeLocations[e.name],o=t.gl;i!==-1&&(o.disableVertexAttribArray(i),this.isInstanced&&r&&o.vertexAttribDivisor(i,0))}},{key:"reallocate",value:function(e){e!==this.capacity&&(this.capacity=e,this.verticesCount=this.VERTICES*e,this.floats=new Float32Array(this.isInstanced?this.capacity*this.ATTRIBUTES_ITEMS_COUNT:this.verticesCount*this.ATTRIBUTES_ITEMS_COUNT),this.ints=new Uint32Array(this.floats.buffer),this.invalidateBuffers())}},{key:"invalidateBuffers",value:function(){this.bufferGeneration++,this.constantBufferGeneration++}},{key:"hasNothingToRender",value:function(){return this.verticesCount===0}},{key:"setTypedUniform",value:function(e,t){var r;Or(t.gl,(r=t.uniformLocations[e.name])!==null&&r!==void 0?r:null,e)}},{key:"renderProgram",value:function(e,t){var r=t.gl,i=t.program,o=t.isPicking;o?r.disable(r.BLEND):r.enable(r.BLEND),r.useProgram(i),this.setUniforms(e,t),this.drawWebGL(this.METHOD,t)}},{key:"render",value:function(e,t,r){var i;if(!this.shadersLogged&&(i=this.renderer)!==null&&i!==void 0&&i.getSetting("DEBUG_logShaders")&&(this.shadersLogged=!0,console.log("[sigma] DEBUG_logShaders: ".concat(this.constructor.name),{normal:{vertexShaderSource:this.VERTEX_SHADER_SOURCE,fragmentShaderSource:this.FRAGMENT_SHADER_SOURCE},pick:{vertexShaderSource:ka(this.VERTEX_SHADER_SOURCE),fragmentShaderSource:ka(this.FRAGMENT_SHADER_SOURCE)}})),!this.hasNothingToRender()){this.renderOffset=t??0,this.renderCount=r??-1;var o=this.normalProgram.gl;if(o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,e.width*e.pixelRatio,e.height*e.pixelRatio),this.bindProgram(this.normalProgram),this.renderProgram(e,this.normalProgram),this.unbindProgram(this.normalProgram),this.pickProgram&&e.pickingFrameBuffer){var s=Math.ceil(e.width*e.pixelRatio/e.downSizingRatio),l=Math.ceil(e.height*e.pixelRatio/e.downSizingRatio);o.bindFramebuffer(o.FRAMEBUFFER,e.pickingFrameBuffer),o.viewport(0,0,s,l),this.bindProgram(this.pickProgram),this.renderProgram(e,this.pickProgram),this.unbindProgram(this.pickProgram),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,e.width*e.pixelRatio,e.height*e.pixelRatio)}}}},{key:"drawWebGL",value:function(e,t){var r,i=t.gl,o=this.renderCount>=0?this.renderCount:this.capacity;(r=this.renderer)!==null&&r!==void 0&&r.getSetting("DEBUG_logRenderStats")&&(this.debugStats.drawCalls++,this.debugStats.verticesDrawn+=o*this.VERTICES),this.isInstanced?i.drawArraysInstanced(e,0,this.VERTICES,o):i.drawArrays(e,this.renderOffset*this.VERTICES,o*this.VERTICES)}}])})(),At=2,qn=7,vs={below:0,above:1,left:2,right:3};function wc(){var n=`#version 300 es
precision highp float;

uniform mat3 u_matrix;
uniform vec2 u_resolution;
uniform float u_labelPixelSnapping;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;

uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;

// Atlas size is fixed at 2048\xD72048 \u2014 matches AttachmentManager.ATLAS_SIZE.
uniform sampler2D u_atlasTexture;
const vec2 u_atlasSize = vec2(2048.0);

// Per-instance
in float a_nodeIndex;           // node-data texture index
in vec4 a_atlasRect;            // x, y, width, height in atlas pixels
in vec2 a_attachmentSize;       // attachment dimensions (CSS px)
in float a_positionMode;        // label position: 0=right 1=left 2=above 3=below 4=over
in float a_attachmentPlacement; // 0=below 1=above 2=left 3=right (relative to label)
in float a_labelWidth;          // label width (CSS px)
in float a_labelHeight;         // label height: font line box (CSS px)
in float a_textHeight;          // actual glyph height (CSS px)
in float a_labelAngle;          // label rotation angle (radians)

// Per-vertex (constant)
in vec2 a_quadCorner;           // [-1,-1], [1,-1], [-1,1], [1,1]

out vec2 v_texCoord;

`.concat(ht,`
`).concat(Nt,`
`).concat(fn,`
`).concat(gs,`
`).concat($n,`

void main() {
  int nodeIdx = int(a_nodeIndex);

  // Node data: (x, y, size, shapeId).
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePos = nodeData.xy;
  float nodeSize = nodeData.z;

  // Normalized edge distance from the shared frame texture (the frame-pass ran
  // the SDF search once; we just read the result).
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  vec3 nodeClip = u_matrix * vec3(nodePos, 1.0);

  // Node radius in physical pixels (matches label/background).
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
  float nodeRadiusPixels = nodeRadiusGraphSpace * matrixScaleX * u_resolution.x / 2.0;

  // CSS-px inputs -> physical px, scaled by the zoom-dependent label ratio, so
  // the attachment stays glued to the label box exactly as the label scales.
  float zoomScale = u_zoomLabelSizeRatio;
  vec2 labelHalf = vec2(a_labelWidth, a_labelHeight) * 0.5 * zoomScale * u_pixelRatio;
  vec2 attachHalf = a_attachmentSize * 0.5 * zoomScale * u_pixelRatio;
  float gap = `).concat(At.toFixed(1),` * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;

  // Graph-aligned labels add the camera angle so the attachment orbits with the box.
  mat2 labelRotMat = rotate2D(a_labelAngle - labelRotation * u_cameraAngle);

  // Label box center relative to the node center (pre-rotation). The shape-aware
  // edge distance comes from the frame texture, so placement matches the label.
  vec2 boxCenter = vec2(0.0);
  if (a_positionMode < 4.0) {
    float labelStart = nodeRadiusPixels * edgeDist + labelMargin;
    float textHalf = a_textHeight * 0.5 * zoomScale * u_pixelRatio;
    boxCenter = labelBoxCenter(a_positionMode, labelStart, labelHalf, textHalf);
  }

  // Horizontal anchor of below/above attachments tracks the label position, so
  // the attachment hangs from the label edge nearest the node (or is centered
  // when the label itself is node-centered): right->left, left->right, else center.
  float anchorX = 0.0;
  if (a_positionMode < 0.5) anchorX = -labelHalf.x + attachHalf.x;       // right label
  else if (a_positionMode < 1.5) anchorX = labelHalf.x - attachHalf.x;   // left label

  // Attachment center relative to the box (pre-rotation, Y-down). This offset
  // depends only on the box, the gap and the attachment size \u2014 never the shape.
  vec2 attachCenter;
  if (a_attachmentPlacement < 0.5) {
    // below
    attachCenter = boxCenter + vec2(anchorX, labelHalf.y + gap + attachHalf.y);
  } else if (a_attachmentPlacement < 1.5) {
    // above
    attachCenter = boxCenter + vec2(anchorX, -(labelHalf.y + gap + attachHalf.y));
  } else if (a_attachmentPlacement < 2.5) {
    // left, top-aligned
    attachCenter = boxCenter + vec2(-(labelHalf.x + gap + attachHalf.x), -labelHalf.y + attachHalf.y);
  } else {
    // right, top-aligned
    attachCenter = boxCenter + vec2(labelHalf.x + gap + attachHalf.x, -labelHalf.y + attachHalf.y);
  }

  // Rotate the whole assembly by the label angle, around the node center.
  vec2 rotatedCenter = labelRotMat * attachCenter;
  vec2 cornerOffset = labelRotMat * (a_quadCorner * attachHalf);

  // Node center in screen px (Y-down).
  vec2 nodeScreen = vec2(
    (nodeClip.x + 1.0) * u_resolution.x,
    (1.0 - nodeClip.y) * u_resolution.y
  ) * 0.5;

  // Snap node center to the pixel grid so label/backdrop/attachment move as one.
  vec2 snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  // Snap the quad's top-left to integer pixels so atlas texels map 1:1.
  vec2 centerScreen = nodeScreen + rotatedCenter + snapDelta;
  vec2 topLeft = centerScreen - attachHalf;
  topLeft = mix(topLeft, round(topLeft), u_labelPixelSnapping);
  centerScreen = topLeft + attachHalf;

  vec2 vertexScreen = centerScreen + cornerOffset;
  gl_Position = vec4(
    vertexScreen.x * 2.0 / u_resolution.x - 1.0,
    1.0 - vertexScreen.y * 2.0 / u_resolution.y,
    0.0, 1.0
  );

  vec2 texOrigin = a_atlasRect.xy / u_atlasSize;
  vec2 texSize = a_atlasRect.zw / u_atlasSize;
  vec2 uv = (a_quadCorner + 1.0) / 2.0;
  v_texCoord = texOrigin + uv * texSize;
}
`);return n}var Dc=`#version 300 es
precision highp float;

uniform sampler2D u_atlasTexture;

in vec2 v_texCoord;

layout(location = 0) out vec4 fragColor;
#ifdef PICKING_MODE
layout(location = 1) out vec4 pickColor;
#endif

void main() {
  // Canvas textures are premultiplied; output directly for (ONE, 1-SRC_ALPHA) blending
  vec4 color = texture(u_atlasTexture, v_texCoord);
  if (color.a < 0.01) discard;
  fragColor = color;
#ifdef PICKING_MODE
  pickColor = vec4(0.0); // Attachments are not pickable
#endif
}
`;function Cc(n,a,e,t){var r,i,o=t.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:hn,u=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},d=wc(),c=Dc,h=(function(f){function g(){var b;re(this,g);for(var m=arguments.length,p=new Array(m),v=0;v<m;v++)p[v]=arguments[v];return b=me(this,g,[].concat(p)),w(b,"totalCount",0),w(b,"bufferCapacity",0),b}return be(g,f),ie(g,[{key:"getDefinition",value:function(){var m=WebGL2RenderingContext,p=m.FLOAT,v=m.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:d,FRAGMENT_SHADER_SOURCE:c,METHOD:v,UNIFORMS:["u_matrix","u_resolution","u_labelPixelSnapping","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_atlasTexture"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:p},{name:"a_atlasRect",size:4,type:p},{name:"a_attachmentSize",size:2,type:p},{name:"a_positionMode",size:1,type:p},{name:"a_attachmentPlacement",size:1,type:p},{name:"a_labelWidth",size:1,type:p},{name:"a_labelHeight",size:1,type:p},{name:"a_textHeight",size:1,type:p},{name:"a_labelAngle",size:1,type:p}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:p}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processAttachment",value:function(m,p){var v=this.floats,y=m*this.STRIDE;v[y++]=p.nodeIndex,v[y++]=p.atlasX,v[y++]=p.atlasY,v[y++]=p.atlasW,v[y++]=p.atlasH,v[y++]=p.attachWidth,v[y++]=p.attachHeight,v[y++]=p.positionMode,v[y++]=p.attachmentPlacement,v[y++]=p.labelWidth,v[y++]=p.labelHeight,v[y++]=p.textHeight,v[y++]=p.labelAngle}},{key:"setUniforms",value:function(m,p){var v=p.gl,y=p.uniformLocations;v.uniformMatrix3fv(y.u_matrix,!1,m.matrix),v.uniform2f(y.u_resolution,m.width*m.pixelRatio,m.height*m.pixelRatio),v.uniform1f(y.u_labelPixelSnapping,m.labelPixelSnapping),v.uniform1f(y.u_sizeRatio,m.sizeRatio),v.uniform1f(y.u_correctionRatio,m.correctionRatio),v.uniform1f(y.u_cameraAngle,m.cameraAngle),v.uniform1f(y.u_pixelRatio,m.pixelRatio),v.uniform1f(y.u_labelMargin,g.labelMargin),v.uniform1f(y.u_zoomLabelSizeRatio,1/u(m.zoomRatio)),v.uniform1i(y.u_nodeDataTexture,m.nodeDataTextureUnit),v.uniform1i(y.u_nodeDataTextureWidth,m.nodeDataTextureWidth),v.uniform1i(y.u_nodeFrameTexture,m.nodeFrameTextureUnit),v.uniform1i(y.u_nodeFrameTextureWidth,m.nodeFrameTextureWidth),v.uniform1i(y.u_atlasTexture,qn)}},{key:"reallocateAttachments",value:function(m){this.totalCount=m,m>this.bufferCapacity&&(this.bufferCapacity=Math.max(m,Math.ceil(this.bufferCapacity*1.5)||10),Ee(g,"reallocate",this,3)([this.bufferCapacity]))}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(m,p){var v=p.gl;this.totalCount!==0&&v.drawArraysInstanced(m,0,this.VERTICES,this.totalCount)}}])})(Ot);return w(h,"labelMargin",l),new h(n,a,e)}var St=5;function Ba(n,a){return[].concat(J(a),J(n.map(function(e){var t;return{attributes:(t=e.attributes)!==null&&t!==void 0?t:[]}})))}function gn(n,a){var e=qe(Ba(n,a)),t=new Set(n.flatMap(function(u){var d;return(d=u.attributes)!==null&&d!==void 0?d:[]}).map(function(u){return u.name.replace(/^a_/,"")})),r={},i={},o=H(t),s;try{for(o.s();!(s=o.n()).done;){var l=s.value;r[l]=e.offsets[l],i[l]=e.specs[l]}}catch(u){o.e(u)}finally{o.f()}return $($({},e),{},{offsets:r,specs:i})}function Lc(n,a){var e=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pickingPadding","u_nodeDataTexture","u_layerAttributeTexture"]),t=new Set,r=n.flatMap(function(f){return f.uniforms}).filter(function(f){return e.has(f.name)||t.has(f.name)?!1:(t.add(f.name),!0)}).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),i=a.flatMap(function(f){return f.uniforms}).filter(function(f){return e.has(f.name)||t.has(f.name)?!1:(t.add(f.name),!0)}).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),o=Ba(n,a),s=new Set,l=o.flatMap(function(f){return f.attributes}).filter(function(f){var g=f.name.replace(/^a_/,"");return s.has(g)?!1:(s.add(g),!0)}).map(function(f){var g=f.name.replace(/^a_/,""),b=f.size===1?"float":"vec".concat(f.size);return"out ".concat(b," v_").concat(g,";")}).join(`
`),u=dn(qe(o),{varPrefix:"layer",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),d=u.fetchCode,c=u.varyingAssignments,h=`#version 300 es

// Standard node attributes (per instance) - minimal buffer usage
in float a_nodeIndex;  // Index into node data texture AND layer attribute texture
in vec4 a_id;          // Node ID for picking
in float a_opacity;    // Node opacity, applied once to the final fragment

// Constant attributes (per vertex, same for all instances)
in vec2 a_quadCorner;  // (-1,-1), (1,-1), (1,1), (-1,1) for quad corners

// Standard uniforms
uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;

// Layer attribute texture uniforms
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;

`.concat(r,`
`).concat(i,`

// Standard varyings
out vec2 v_uv;                    // Normalized coordinates [-1, 1]
out vec4 v_id;
out float v_opacity;
out float v_antialiasingWidth;    // Width for antialiasing in UV space
out float v_pixelSize;            // Node size in pixels (for pixel-mode borders)
out float v_pixelToUV;            // Conversion factor: multiply by this to convert screen pixels to UV units
out float v_shapeId;              // Shape ID for multi-shape programs

// Layer varyings
`).concat(l,`

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(ht,`
`).concat(Nt,`

void main() {
  // Fetch node geometry: vec4(x, y, size, shapeId).
  int nodeIdx = int(a_nodeIndex);

  // Hidden nodes are flagged with a negative row by NodeProgram.process(). Push
  // the whole quad outside the clip volume: every vertex lands at the same
  // out-of-range position, so the primitive is fully clipped and rasterizes
  // nothing \u2014 neither to the frame buffer nor to the picking buffer.
  if (nodeIdx < 0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_id = vec4(0.0);
    return;
  }

  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 a_position = nodeData.xy;
  float a_size = nodeData.z;
  v_shapeId = nodeData.w;  // Pass shape ID to fragment shader

  // Per-node rotation alignment: 0 = viewport (screen-upright), 1 = graph.
  float nodeRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).r;

`).concat(d,`

  // Calculate the actual size in pixels
  float size = a_size * u_correctionRatio / u_sizeRatio * 2.0;

  // In PICKING_MODE, inflate the quad by nodePickingPadding pixels on each side
  #ifdef PICKING_MODE
    float paddedSize = size + u_pickingPadding * u_correctionRatio;
    vec2 offset = a_quadCorner * paddedSize;
  #else
    vec2 offset = a_quadCorner * size;
  #endif
  // Counter-rotate the quad offset so viewport-aligned nodes stay upright as the
  // camera turns. Graph-aligned nodes (nodeRotation=1) skip it and turn with the
  // camera. The angle scales by (1 - nodeRotation) so both fall out of one path.
  {
    float ca = u_cameraAngle * (1.0 - nodeRotation);
    float c = cos(ca);
    float s = sin(ca);
    offset = mat2(c, s, -s, c) * offset;
  }
  vec2 position = a_position + offset;

  gl_Position = vec4(
    (u_matrix * vec3(position, 1)).xy,
    0,
    1
  );

  // In PICKING_MODE, UV is scaled beyond [-1, 1] to match the inflated quad
  #ifdef PICKING_MODE
    v_uv = a_quadCorner * (paddedSize / size);
  #else
    v_uv = a_quadCorner;
  #endif

  // Pass ID to fragment shader
  v_id = a_id;
  v_opacity = a_opacity;

  // Pass pixel size for layers that need pixel-mode calculations
  // Multiply by 2 because 'size' is half-width (offset from center), not full diameter
  v_pixelSize = size * 2.0;

  // Conversion factor from screen pixels to UV units
  // Same derivation as v_antialiasingWidth which represents ~1 pixel in UV space
  // P pixels in UV space = P * u_correctionRatio / size
  v_pixelToUV = u_correctionRatio / size;

  // We use an antialiasing width of 1px (so v_pixelToUV)
  v_antialiasingWidth = v_pixelToUV;

  // Pass layer attributes to fragment shader (fetched from texture)
`).concat(c,`
}
`);return h}function kc(n,a,e){var t=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,r=a.map(function(g,b){var m="layer_".concat(g.name),p=[].concat(J(g.attributes.map(function(v){return"v_".concat(v.name.replace(/^a_/,""))})),J(g.uniforms.map(function(v){return v.name}))).join(", ");return"  // Layer ".concat(b+1,": ").concat(g.name,`
  color = blendOver(color, `).concat(m,"(").concat(p,"));")}).join(`

`),i=new Set(["u_correctionRatio"]),o=new Set,s=n.flatMap(function(g){return g.uniforms}).filter(function(g){return i.has(g.name)||o.has(g.name)?!1:(o.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),l=a.flatMap(function(g){return g.uniforms}).filter(function(g){return i.has(g.name)||o.has(g.name)?!1:(o.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),u=new Set,d=Ba(n,a).flatMap(function(g){return g.attributes}).filter(function(g){var b=g.name.replace(/^a_/,"");return u.has(b)?!1:(u.add(b),!0)}).map(function(g){var b=g.name.replace(/^a_/,""),m=g.size===1?"float":"vec".concat(g.size);return"in ".concat(m," v_").concat(b,";")}).join(`
`),c=Gr(n),h=pc(n,e),f=`#version 300 es
precision highp float;

// Standard varyings
in vec2 v_uv;
in vec4 v_id;
in float v_opacity;
in float v_antialiasingWidth;
in float v_pixelSize;
in float v_pixelToUV;
in float v_shapeId;  // Shape ID for multi-shape programs

// Standard uniforms (needed for some layer calculations like pixel-mode borders)
uniform float u_correctionRatio;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif

// Shape uniforms
`.concat(s,`

// Layer uniforms
`).concat(l,`

// Layer varyings
`).concat(d,`

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

// LayerContext struct - provides rendering context to all layers
struct LayerContext {
  float sdf;             // Signed distance from shape boundary (negative inside)
  vec2 uv;               // UV coordinates [-1, 1], center at (0,0)
  float shapeSize;       // Effective shape size (~diameter) in UV space (1.0 - aaWidth)
  float shapeHalfSize;   // Effective shape half size (~radius) in UV space
  float pixelSize;       // Node full size (~diameter) in screen pixels
  float aaWidth;         // Anti-aliasing width for smooth transitions
  float correctionRatio; // Scaling factor for consistent rendering across zoom levels
  float pixelToUV;       // Conversion factor: multiply screen pixels by this to get UV units
  float inradiusFactor;  // Ratio of inradius to circumradius (shape depth factor)
};

LayerContext context;  // Global instance, populated before layer calls

// Alpha "over" compositing for layer blending
vec4 blendOver(vec4 bg, vec4 fg) {
  float a = fg.a;
  return vec4(mix(bg.rgb, fg.rgb, a), bg.a + a * (1.0 - bg.a));
}

// SDF shape functions
`).concat(c,`

// Shape selector function (sets context.sdf and context.inradiusFactor)
`).concat(h,`

// Layer functions
`).concat(a.map(function(g){return g.glsl}).join(`

`),`

void main() {
  // 1. Setup LayerContext (available to all layer functions)
  context.shapeSize = 1.0 - v_antialiasingWidth;
  context.shapeHalfSize = context.shapeSize * 0.5;
  context.pixelSize = v_pixelSize;
  context.uv = v_uv;
  context.aaWidth = v_antialiasingWidth;
  context.correctionRatio = u_correctionRatio;
  context.pixelToUV = v_pixelToUV;

  // Query shape SDF based on shapeId (sets context.sdf and context.inradiusFactor)
  queryNodeSDF(int(v_shapeId), v_uv, context.shapeSize);

  // 2. Early discard for pixels fully outside the shape (with AA margin)
  // In PICKING_MODE, allow extra fragments up to the picking padding distance
  #ifdef PICKING_MODE
    if (context.sdf > u_pickingPadding * v_pixelToUV + context.aaWidth) discard;
  #else
    if (context.sdf > context.aaWidth) discard;
  #endif

  // 3. Apply layers sequentially with "over" compositing
  vec4 color = vec4(0.0);

`).concat(r,`

  #ifdef PICKING_MODE
    // Picking pass: output node ID for pixels within the picking area.
    if (context.sdf > u_pickingPadding * v_pixelToUV) discard;
    fragColor = v_id;
  #else
`).concat(t?`    // Visual pass: apply antialiasing at shape boundary, node opacity once
    // smoothstep provides smooth transition from opaque to transparent
    float alpha = smoothstep(context.aaWidth, -context.aaWidth, context.sdf) * v_opacity;`:`    // Visual pass: hard-edged (no anti-aliasing gradient) shape boundary, node opacity applied once
    float alpha = (context.sdf < 0.0 ? 1.0 : 0.0) * v_opacity;`,`
    // Mix with transparent to fade both color AND alpha together (avoids bright halo)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);return f}function Pc(n,a){var e=new Set;return e.add("u_matrix"),e.add("u_sizeRatio"),e.add("u_correctionRatio"),e.add("u_cameraAngle"),e.add("u_pickingPadding"),e.add("u_nodeDataTexture"),e.add("u_nodeDataTextureWidth"),e.add("u_layerAttributeTexture"),e.add("u_layerAttributeTextureWidth"),e.add("u_layerAttributeTexelsPerNode"),n.forEach(function(t){t.uniforms.forEach(function(r){return e.add(r.name)})}),a.forEach(function(t){t.uniforms.forEach(function(r){return e.add(r.name)})}),Array.from(e)}function Fc(n){var a=WebGL2RenderingContext,e=a.UNSIGNED_BYTE,t=a.FLOAT;return[{name:"a_nodeIndex",size:1,type:t},{name:"a_id",size:4,type:e,normalized:!0},{name:"a_opacity",size:1,type:t}]}function es(n){var a=n.shapes,e=n.layers,t=n.shapeGlobalIds,r=n.antialias,i=r===void 0?!0:r;return{vertexShader:Lc(a,e),fragmentShader:kc(a,e,t,i),uniforms:Pc(a,e),attributes:Fc()}}function ms(n,a,e){var t=gn(n,a),r=t.specs;return Object.keys(r).map(function(i){return"flat ".concat(e," ").concat(r[i].size===1?"float":"vec".concat(r[i].size)," v_").concat(i,";")}).join(`
`)}function Ic(n){var a,e,t=n.shapes,r=n.layers,i=n.shapeGlobalIds,o=dn(gn(t,r),{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),s=t.length===1?"float inradiusFactor = ".concat(_e((a=t[0].inradiusFactor)!==null&&a!==void 0?a:1),";"):"float inradiusFactor = ".concat(_e((e=t[0].inradiusFactor)!==null&&e!==void 0?e:1),`;
  switch (int(shapeId)) {
`).concat(t.map(function(u,d){var c,h=i?i[d]:d;return"    case ".concat(h,": inradiusFactor = ").concat(_e((c=u.inradiusFactor)!==null&&c!==void 0?c:1),"; break;")}).join(`
`),`
    default: break;
  }`),l=`#version 300 es

in float a_nodeIndex;
in float a_labelWidth;
in float a_labelHeight;
in float a_textHeight;
in float a_positionMode;
in float a_labelAngle;
in vec4 a_backdropColor;
in vec4 a_backdropShadowColor;
in float a_backdropShadowBlur;
in float a_backdropPadding;
in vec4 a_backdropBorderColor;
in vec4 a_backdropExtra; // [borderWidth, cornerRadius, labelPadding, area]
in vec2 a_labelBoxOffset;
in vec2 a_quadCorner;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;

out vec2 v_uv;
out vec2 v_nodeCenter;
out float v_nodeRadius;
out vec2 v_labelCenter;
out vec2 v_labelHalfSize;
out float v_aaWidth;
out float v_shapeId;
out float v_nodeRotation;
out float v_labelAngle;
out vec4 v_backdropColor;
out vec4 v_backdropShadowColor;
out float v_backdropShadowBlur;
out float v_backdropPadding;
out vec4 v_backdropBorderColor;
out float v_backdropBorderWidth;
out float v_backdropCornerRadius;
out float v_backdropArea;
`.concat(ms(t,r,"out"),`

`).concat(ht,`
`).concat(Nt,`
`).concat(fn,`

void main() {
  int nodeIdx = int(a_nodeIndex);
`).concat(o.fetchCode,`
`).concat(o.varyingAssignments,`

  // Node data: (x, y, size, shapeId). shapeId (global) is forwarded to the
  // fragment shader, which keeps the shape SDF for the outline.
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePosition = nodeData.xy;
  float nodeSize = nodeData.z;
  float shapeId = nodeData.w;

  // Per-node rotation alignment (0 = viewport, 1 = graph). nodeRotation drives
  // the fragment's shape outline; labelRotation turns the label box with camera.
  vec4 nodeFlags = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  float nodeRotation = nodeFlags.r;
  float labelRotation = nodeFlags.g;
  v_nodeRotation = nodeRotation;

  `).concat(hs,`
  // CSS pixel attributes are multiplied by u_pixelRatio to match nodeRadiusPixels,
  // which is already in physical pixels (nodeRadiusNDC * u_resolution.x / 2.0).
  float padding = a_backdropPadding * u_pixelRatio;
  float shadowBlur = a_backdropShadowBlur * u_pixelRatio;
  // Unpack a_backdropExtra: [borderWidth, cornerRadius, labelPadding, area]
  float borderWidth = a_backdropExtra.x * u_pixelRatio;
  float cornerRadius = a_backdropExtra.y * u_pixelRatio;
  float labelPad = a_backdropExtra.z * u_pixelRatio;
  float backdropArea = a_backdropExtra.w;
  // Use 2x shadowBlur so the Gaussian fully decays before the quad edge
  float totalExpansion = shadowBlur * 2.0 + borderWidth;
  float enlargedRadius = nodeRadiusPixels + padding;

  // Circumscribed radius for the quad bounds. Non-circular shapes reach past
  // their inradius out to their circumradius (= enlargedRadius / inradiusFactor),
  // in any direction once rotated. The axis-aligned quad must contain that, or
  // the fill/shadow gets clipped (square corners, triangle tip, etc.).
  `).concat(s,`
  float boundRadius = enlargedRadius / inradiusFactor;

  // Apply zoom-dependent label size scaling
  float zoomScale = u_zoomLabelSizeRatio;
  float labelW = a_labelWidth * zoomScale * u_pixelRatio;
  float labelH = a_labelHeight * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;

  // Only apply labelPad when a label is actually present
  float effectiveLabelPad = labelW > 0.0 ? labelPad : 0.0;
  vec2 labelHalfSize = vec2(labelW * 0.5 + effectiveLabelPad, labelH * 0.5 + effectiveLabelPad);
  vec2 labelOffset = vec2(0.0);

  // Effective label angle: intrinsic angle plus the camera angle when the label
  // is graph-aligned, so the box orbits the node in lockstep with the frame-pass.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);

  vec3 nodeClip = u_matrix * vec3(nodePosition, 1.0);
  vec2 snapDelta = vec2(0.0);

  if (labelW > 0.0) {
    // labelW > 0.0 means this node's label is displayed, so the frame-pass wrote
    // its edge distance this frame.
    float edgeDistPixels = nodeRadiusPixels * readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;
    // labelMargin matches the label shader's margin (gap from node edge to text)
    float labelStart = edgeDistPixels + labelMargin;
    // Above/below center on the actual glyph height, not the font line box, so
    // the box stays aligned with the rendered text (matches labelBoxCenter()).
    float textHalf = a_textHeight * zoomScale * u_pixelRatio * 0.5;

    // Snap node center to pixel grid so label/backdrop/attachment move as a unit
    vec2 nodeScreen = vec2(
      (nodeClip.x + 1.0) * u_resolution.x,
      (1.0 - nodeClip.y) * u_resolution.y
    ) * 0.5;
    snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

    if (a_positionMode < 0.5) {
      // Right: box spans from node center to text end + padding
      float boxRightEdge = labelStart + labelW + labelPad;
      labelOffset = vec2(boxRightEdge * 0.5, 0.0);
      labelHalfSize.x = boxRightEdge * 0.5;
    } else if (a_positionMode < 1.5) {
      // Left: mirror of right
      float boxLeftEdge = labelStart + labelW + labelPad;
      labelOffset = vec2(-boxLeftEdge * 0.5, 0.0);
      labelHalfSize.x = boxLeftEdge * 0.5;
    } else if (a_positionMode < 2.5) {
      // Above: text bottom at labelStart, centered horizontally
      labelOffset = vec2(0.0, -(labelStart + textHalf));
    } else if (a_positionMode < 3.5) {
      // Below: text top at labelStart, centered horizontally
      labelOffset = vec2(0.0, labelStart + textHalf);
    }
    // over (>=4): labelOffset stays (0,0) \u2014 text centered on the node.

    // The attachment-cover shift is in label space (like the attachment itself),
    // so rotate it together with the position offset \u2014 otherwise the box drifts
    // off the attachment as the label angle grows.
    labelOffset = labelRotMat * (labelOffset + a_labelBoxOffset * zoomScale * u_pixelRatio);
  }

  // For node-only mode, zero out label dimensions
  if (backdropArea > 0.5 && backdropArea < 1.5) {
    labelHalfSize = vec2(0.0);
    labelOffset = vec2(0.0);
  }

  vec2 minBound, maxBound;

  bool hasLabelBounds = labelW > 0.0 && (backdropArea > 1.5 || backdropArea < 0.5);

  if (hasLabelBounds) {
    // Union with label bounds (area=both) or label-only bounds (area=label)
    vec2 labelMin, labelMax;

    if (a_labelAngle != 0.0) {
      vec2 corner1 = labelOffset + labelRotMat * vec2(-labelHalfSize.x, -labelHalfSize.y);
      vec2 corner2 = labelOffset + labelRotMat * vec2(labelHalfSize.x, -labelHalfSize.y);
      vec2 corner3 = labelOffset + labelRotMat * vec2(labelHalfSize.x, labelHalfSize.y);
      vec2 corner4 = labelOffset + labelRotMat * vec2(-labelHalfSize.x, labelHalfSize.y);
      labelMin = min(min(corner1, corner2), min(corner3, corner4));
      labelMax = max(max(corner1, corner2), max(corner3, corner4));
    } else {
      labelMin = labelOffset - labelHalfSize;
      labelMax = labelOffset + labelHalfSize;
    }

    if (backdropArea > 1.5) {
      // Label-only: bounds from label rect only
      minBound = labelMin - totalExpansion;
      maxBound = labelMax + totalExpansion;
    } else {
      // Both: union of node + label
      minBound = min(-vec2(boundRadius), labelMin) - totalExpansion;
      maxBound = max(vec2(boundRadius), labelMax) + totalExpansion;
    }
  } else {
    // Node-only or no visible label
    float totalRadius = boundRadius + totalExpansion;
    minBound = -vec2(totalRadius);
    maxBound = vec2(totalRadius);
  }

  vec2 quadSize = maxBound - minBound;
  vec2 quadCenter = (minBound + maxBound) * 0.5;

  vec2 localPos = quadCenter + a_quadCorner * quadSize * 0.5 + snapDelta;
  vec2 ndcOffset = localPos * 2.0 / u_resolution;
  ndcOffset.y = -ndcOffset.y;

  gl_Position = vec4(nodeClip.xy + ndcOffset, 0.0, 1.0);

  v_uv = localPos;
  v_nodeCenter = vec2(0.0);
  v_nodeRadius = nodeRadiusPixels;
  v_labelCenter = labelOffset;
  v_labelHalfSize = labelHalfSize;
  v_aaWidth = 1.0;
  v_shapeId = shapeId;
  v_labelAngle = labelAngle;
  v_backdropColor = a_backdropColor;
  v_backdropShadowColor = a_backdropShadowColor;
  v_backdropShadowBlur = a_backdropShadowBlur;
  v_backdropPadding = a_backdropPadding;
  v_backdropBorderColor = a_backdropBorderColor;
  v_backdropBorderWidth = borderWidth;
  v_backdropCornerRadius = cornerRadius;
  v_backdropArea = backdropArea;
}
`);return l}function Gc(n){var a=n.shapes,e=n.layers,t=n.shapeGlobalIds,r=Gr(a),i=Hn(a).map(function(h){return"uniform ".concat(h.type," ").concat(h.name,";")}).join(`
`),o=function(f){return za(f,"nodeUV","1.0")},s;if(a.length===1)s="float nodeSdfNormalized = ".concat(o(a[0]),";");else{var l=a.map(function(h,f){var g=t?t[f]:f;return"    case ".concat(g,": nodeSdfNormalized = ").concat(o(h),"; break;")}).join(`
`),u=o(a[0]);s=`float nodeSdfNormalized;
  int shapeId = int(v_shapeId);
  switch (shapeId) {
`.concat(l,`
    default: nodeSdfNormalized = `).concat(u,`;
  }`)}var d=`float effectiveRadius = max(enlargedRadius - cornerRadius, 0.01);
  float ca = u_cameraAngle * v_nodeRotation;
  float ca_c = cos(ca);
  float ca_s = sin(ca);
  vec2 rotatedScreenUV = mat2(ca_c, -ca_s, ca_s, ca_c) * screenUV;
  vec2 nodeUV = vec2(rotatedScreenUV.x, -rotatedScreenUV.y) / effectiveRadius;`,c=`#version 300 es
precision highp float;

in vec2 v_uv;
in vec2 v_nodeCenter;
in float v_nodeRadius;
in vec2 v_labelCenter;
in vec2 v_labelHalfSize;
in float v_aaWidth;
in float v_shapeId;
in float v_nodeRotation;
in float v_labelAngle;
in vec4 v_backdropColor;
in vec4 v_backdropShadowColor;
in float v_backdropShadowBlur;
in float v_backdropPadding;
in vec4 v_backdropBorderColor;
in float v_backdropBorderWidth;
in float v_backdropCornerRadius;
in float v_backdropArea;
`.concat(ms(a,e,"in"),`

uniform float u_cameraAngle;
`).concat(i,`

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPicking;

`).concat(r,`
`).concat(vc,`
`).concat(mc,`
`).concat(bc,`
`).concat(yc,`

void main() {
  vec4 backdropColor = v_backdropColor;
  vec4 shadowColor = v_backdropShadowColor;
  float shadowBlur = v_backdropShadowBlur;
  float padding = v_backdropPadding;
  vec4 borderColor = v_backdropBorderColor;
  float borderWidth = v_backdropBorderWidth;
  float cornerRadius = v_backdropCornerRadius;

  float enlargedRadius = v_nodeRadius + padding;
  vec2 screenUV = v_uv - v_nodeCenter;
  `).concat(d,`

  // Query the correct shape SDF based on shapeId
  `).concat(s,`
  float nodeSdfPixels = nodeSdfNormalized * effectiveRadius - cornerRadius;

  // Label SDF with optional corner radius and rotation
  float labelSdfPixels;
  if (v_labelHalfSize.x > 0.0) {
    vec2 labelP = v_uv - v_labelCenter;
    labelSdfPixels = sdfRoundedRotatedBox(labelP, v_labelHalfSize, v_labelAngle, cornerRadius);
  } else {
    labelSdfPixels = 10000.0;
  }

  // Select area: 0=both, 1=node, 2=label
  float combinedSdf;
  if (v_backdropArea > 1.5) {
    combinedSdf = labelSdfPixels;
  } else if (v_backdropArea > 0.5) {
    combinedSdf = nodeSdfPixels;
  } else {
    combinedSdf = min(nodeSdfPixels, labelSdfPixels);
  }

  // Fill + border composite
  float outerEdge = smoothstep(v_aaWidth, -v_aaWidth, combinedSdf);
  vec4 background;
  if (borderWidth > 0.5) {
    float innerEdge = smoothstep(v_aaWidth, -v_aaWidth, combinedSdf + borderWidth);
    float fillAlpha = innerEdge * backdropColor.a;
    vec4 fill = vec4(backdropColor.rgb * fillAlpha, fillAlpha);
    float borderAlpha = (outerEdge - innerEdge) * borderColor.a;
    vec4 border = vec4(borderColor.rgb * borderAlpha, borderAlpha);
    background = fill + border * (1.0 - fill.a);
  } else {
    float fillAlpha = outerEdge * backdropColor.a;
    background = vec4(backdropColor.rgb * fillAlpha, fillAlpha);
  }

  // Gaussian-like shadow falloff (mimics canvas shadowBlur)
  vec4 shadow = vec4(0.0);
  float sigma = shadowBlur / 2.5;
  if (sigma > 0.001) {
    float shadowDist = max(0.0, combinedSdf);
    float shadowAlpha = exp(-(shadowDist * shadowDist) / (2.0 * sigma * sigma)) * shadowColor.a;
    shadow = vec4(shadowColor.rgb * shadowAlpha, shadowAlpha);
  }

  fragColor = background + shadow * (1.0 - background.a);
  fragPicking = vec4(0.0);
}
`);return c}function zc(n){var a=["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"],e=H(Hn(n)),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;a.includes(r.name)||a.push(r.name)}}catch(i){e.e(i)}finally{e.f()}return a}function Nc(n){return{vertexShader:Ic(n),fragmentShader:Gc(n),uniforms:zc(n.shapes)}}function Oc(n,a,e,t){var r,i,o=t.label,s=o===void 0?{}:o,l=t.shapes,u=t.layers,d=t.getAttributeTexture,c=t.shapeGlobalIds;if(l.length===0)throw new Error("createBackdropProgram: at least one shape must be provided in 'shapes'");var h=(r=s.margin)!==null&&r!==void 0?r:5,f=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},g={shapes:l,layers:u,shapeGlobalIds:c},b=Nc(g),m=(function(p){function v(){var y;re(this,v);for(var T=arguments.length,_=new Array(T),E=0;E<T;E++)_[E]=arguments[E];return y=me(this,v,[].concat(_)),w(y,"totalBackdropCount",0),w(y,"bufferCapacity",0),y}return be(v,p),ie(v,[{key:"getDefinition",value:function(){var T=WebGL2RenderingContext,_=T.FLOAT,E=T.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:b.vertexShader,FRAGMENT_SHADER_SOURCE:b.fragmentShader,METHOD:E,UNIFORMS:b.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:_},{name:"a_labelWidth",size:1,type:_},{name:"a_labelHeight",size:1,type:_},{name:"a_textHeight",size:1,type:_},{name:"a_positionMode",size:1,type:_},{name:"a_labelAngle",size:1,type:_},{name:"a_backdropColor",size:4,type:_},{name:"a_backdropShadowColor",size:4,type:_},{name:"a_backdropShadowBlur",size:1,type:_},{name:"a_backdropPadding",size:1,type:_},{name:"a_backdropBorderColor",size:4,type:_},{name:"a_backdropExtra",size:4,type:_},{name:"a_labelBoxOffset",size:2,type:_}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:_}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processBackdrop",value:function(T,_){var E=this.floats,A=this.STRIDE,R=T*A;E[R++]=_.nodeIndex,E[R++]=_.labelWidth,E[R++]=_.labelHeight,E[R++]=_.textHeight,E[R++]=cn[_.position],E[R++]=_.labelAngle,E[R++]=_.backdropColor[0],E[R++]=_.backdropColor[1],E[R++]=_.backdropColor[2],E[R++]=_.backdropColor[3],E[R++]=_.backdropShadowColor[0],E[R++]=_.backdropShadowColor[1],E[R++]=_.backdropShadowColor[2],E[R++]=_.backdropShadowColor[3],E[R++]=_.backdropShadowBlur,E[R++]=_.backdropPadding,E[R++]=_.backdropBorderColor[0],E[R++]=_.backdropBorderColor[1],E[R++]=_.backdropBorderColor[2],E[R++]=_.backdropBorderColor[3],E[R++]=_.backdropBorderWidth,E[R++]=_.backdropCornerRadius,E[R++]=_.backdropLabelPadding,E[R++]=_.backdropArea,E[R++]=_.labelBoxOffset[0],E[R++]=_.labelBoxOffset[1]}},{key:"setUniforms",value:function(T,_){var E=_.gl,A=_.uniformLocations;E.uniformMatrix3fv(A.u_matrix,!1,T.matrix),E.uniform1f(A.u_sizeRatio,T.sizeRatio),E.uniform1f(A.u_correctionRatio,T.correctionRatio),E.uniform1f(A.u_cameraAngle,T.cameraAngle),E.uniform2f(A.u_resolution,T.width*T.pixelRatio,T.height*T.pixelRatio),E.uniform1f(A.u_pixelRatio,T.pixelRatio),E.uniform1f(A.u_labelMargin,v.labelMargin),E.uniform1f(A.u_zoomLabelSizeRatio,1/f(T.zoomRatio)),E.uniform1f(A.u_labelPixelSnapping,T.labelPixelSnapping),E.uniform1i(A.u_nodeDataTexture,T.nodeDataTextureUnit),E.uniform1i(A.u_nodeDataTextureWidth,T.nodeDataTextureWidth),E.uniform1i(A.u_nodeFrameTexture,T.nodeFrameTextureUnit),E.uniform1i(A.u_nodeFrameTextureWidth,T.nodeFrameTextureWidth);var R=d();A.u_layerAttributeTexture&&R&&(R.bind(St),E.uniform1i(A.u_layerAttributeTexture,St),E.uniform1i(A.u_layerAttributeTextureWidth,R.getTextureWidth()),E.uniform1i(A.u_layerAttributeTexelsPerNode,R.getTexelsPerItem()));var S=H(Hn(l)),L;try{for(S.s();!(L=S.n()).done;){var N=L.value;this.setTypedUniform(N,_)}}catch(C){S.e(C)}finally{S.f()}}},{key:"hasNothingToRender",value:function(){return this.totalBackdropCount===0}},{key:"drawWebGL",value:function(T,_){var E=_.gl;this.totalBackdropCount!==0&&(this.isInstanced?E.drawArraysInstanced(T,0,this.VERTICES,this.totalBackdropCount):E.drawArrays(T,0,this.totalBackdropCount*this.VERTICES))}},{key:"reallocate",value:function(T){this.totalBackdropCount=T,T>this.bufferCapacity&&(this.bufferCapacity=Math.max(T,Math.ceil(this.bufferCapacity*1.5)||10),Ee(v,"reallocate",this,3)([this.bufferCapacity]))}}])})(Ot);return w(m,"labelMargin",h),new m(n,a,e)}var bs=(function(n){function a(){var e;re(this,a);for(var t=arguments.length,r=new Array(t),i=0;i<t;i++)r[i]=arguments[i];return e=me(this,a,[].concat(r)),w(e,"totalCharacterCount",0),w(e,"bufferCapacity",0),e}return be(a,n),ie(a,[{key:"processLabel",value:function(t,r,i){if(i.hidden||!i.text)return 0;for(var o=i.text,s=o.length,l=0;l<s;l++){var u=o[l];this.processCharacter(r+l,i,u,l)}return s}},{key:"hasNothingToRender",value:function(){return this.totalCharacterCount===0}},{key:"drawWebGL",value:function(t,r){var i=r.gl;this.totalCharacterCount!==0&&(this.isInstanced?i.drawArraysInstanced(t,0,this.VERTICES,this.totalCharacterCount):i.drawArrays(t,0,this.totalCharacterCount*this.VERTICES))}},{key:"reallocate",value:function(t){this.totalCharacterCount=t,t>this.bufferCapacity&&(this.bufferCapacity=Math.max(t,Math.ceil(this.bufferCapacity*1.5)||1e3),Ee(a,"reallocate",this,3)([this.bufferCapacity]))}}])})(Ot);function Mc(){var n=`#version 300 es

in float a_nodeIndex;
in vec4 a_id;
in vec4 a_color;
in float a_labelWidth;
in float a_labelHeight;
in float a_textHeight;
in float a_positionMode;
in float a_labelAngle;
in float a_padding;
in vec2 a_quadCorner;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_labelMargin;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform float u_pickingPadding;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;

out vec4 v_id;
out vec4 v_color;

`.concat(ht,`
`).concat(Nt,`
`).concat(fn,`
`).concat(gs,`

void main() {
  int nodeIdx = int(a_nodeIndex);

  // Node data: (x, y, size, shapeId).
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 nodePosition = nodeData.xy;
  float nodeSize = nodeData.z;

  // Shape-aware edge distance, read once from the shared frame texture.
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  `).concat(hs,`

  float zoomScale = u_zoomLabelSizeRatio;
  float labelW = a_labelWidth * zoomScale * u_pixelRatio;
  float labelH = a_labelHeight * zoomScale * u_pixelRatio;
  float labelMargin = u_labelMargin * zoomScale * u_pixelRatio;
#ifdef PICKING_MODE
  float padding = u_pickingPadding * u_pixelRatio;
#else
  float padding = a_padding * u_pixelRatio;
#endif

  if (labelW <= 0.0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_id = vec4(0.0);
    v_color = vec4(0.0);
    return;
  }

  vec2 labelHalfSize = vec2(labelW * 0.5 + padding, labelH * 0.5 + padding);
  vec2 labelOffset = vec2(0.0);

  // Graph-aligned labels add the camera angle so the rect orbits with the text.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);

  vec3 nodeClip = u_matrix * vec3(nodePosition, 1.0);
  vec2 nodeScreen = vec2(
    (nodeClip.x + 1.0) * u_resolution.x,
    (1.0 - nodeClip.y) * u_resolution.y
  ) * 0.5;
  vec2 snapDelta = (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  if (a_positionMode < 4.0) {
    float labelStart = nodeRadiusPixels * edgeDist + labelMargin;
    float textHalf = a_textHeight * zoomScale * u_pixelRatio * 0.5;
    // Box center uses the text half-size; the padding expands the quad below.
    labelOffset = labelRotMat * labelBoxCenter(a_positionMode, labelStart, vec2(labelW * 0.5, labelH * 0.5), textHalf);
  }

  // Rotate the rect with the label so it stays aligned with the (rotated) text.
  vec2 localPos = labelOffset + labelRotMat * (a_quadCorner * labelHalfSize);
  vec2 ndcOffset = (localPos + snapDelta) * 2.0 / u_resolution;
  ndcOffset.y = -ndcOffset.y;

  gl_Position = vec4(nodeClip.xy + ndcOffset, 0.0, 1.0);
  v_id = a_id;
  v_color = a_color;
}
`);return n}var Wc=`#version 300 es
precision highp float;

in vec4 v_id;
in vec4 v_color;

out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    fragColor = v_id;
  #else
    if (v_color.a <= 0.0) discard;
    // v_color is non-premultiplied RGBA (0-1); convert to premultiplied for blending
    fragColor = vec4(v_color.rgb * v_color.a, v_color.a);
  #endif
}
`;function Bc(n,a,e,t){var r,i,o=t.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:hn,u=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},d=Mc(),c=(function(h){function f(){var g;re(this,f);for(var b=arguments.length,m=new Array(b),p=0;p<b;p++)m[p]=arguments[p];return g=me(this,f,[].concat(m)),w(g,"totalCount",0),w(g,"bufferCapacity",0),g}return be(f,h),ie(f,[{key:"getDefinition",value:function(){var b=WebGL2RenderingContext,m=b.FLOAT,p=b.UNSIGNED_BYTE,v=b.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:d,FRAGMENT_SHADER_SOURCE:Wc,METHOD:v,UNIFORMS:["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_id",size:4,type:p,normalized:!0},{name:"a_color",size:4,type:p,normalized:!0},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_labelAngle",size:1,type:m},{name:"a_padding",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processLabelBackground",value:function(b,m){var p=this.floats,v=this.ints,y=b*this.STRIDE;p[y++]=m.nodeIndex,v[y++]=m.id,p[y++]=m.color,p[y++]=m.labelWidth,p[y++]=m.labelHeight,p[y++]=m.textHeight,p[y++]=m.positionMode,p[y++]=m.labelAngle,p[y++]=m.padding}},{key:"setUniforms",value:function(b,m){var p=m.gl,v=m.uniformLocations;p.uniformMatrix3fv(v.u_matrix,!1,b.matrix),p.uniform1f(v.u_sizeRatio,b.sizeRatio),p.uniform1f(v.u_correctionRatio,b.correctionRatio),p.uniform1f(v.u_cameraAngle,b.cameraAngle),p.uniform2f(v.u_resolution,b.width*b.pixelRatio,b.height*b.pixelRatio),p.uniform1f(v.u_pixelRatio,b.pixelRatio),p.uniform1f(v.u_labelMargin,f.labelMargin),p.uniform1f(v.u_zoomLabelSizeRatio,1/u(b.zoomRatio)),p.uniform1f(v.u_labelPixelSnapping,b.labelPixelSnapping),p.uniform1f(v.u_pickingPadding,b.labelPickingPadding),p.uniform1i(v.u_nodeDataTexture,b.nodeDataTextureUnit),p.uniform1i(v.u_nodeDataTextureWidth,b.nodeDataTextureWidth),p.uniform1i(v.u_nodeFrameTexture,b.nodeFrameTextureUnit),p.uniform1i(v.u_nodeFrameTextureWidth,b.nodeFrameTextureWidth)}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(b,m){var p=m.gl;this.totalCount!==0&&p.drawArraysInstanced(p.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(b){this.totalCount=b,b>this.bufferCapacity&&(this.bufferCapacity=Math.max(b,Math.ceil(this.bufferCapacity*1.5)||10),Ee(f,"reallocate",this,3)([this.bufferCapacity]))}}])})(Ot);return w(c,"labelMargin",l),new c(n,a,e)}var rt={fontSize:64,buffer:8,radius:24,cutoff:.25,maxTextureSize:2048,debounceTimeout:100},On=2,Wn=1e20;function Uc(n,a,e,t,r){var i=n+r*4,o=document.createElement("canvas");o.width=i,o.height=i;var s=o.getContext("2d",{willReadFrequently:!0});return s.font="".concat(t," ").concat(e," ").concat(n,"px ").concat(a),s.textBaseline="alphabetic",s.textAlign="left",s.fillStyle="black",{ctx:s,canvasSize:i,gridOuter:new Float64Array(i*i),gridInner:new Float64Array(i*i),f:new Float64Array(i),z:new Float64Array(i+1),v:new Uint16Array(i)}}function Hc(n,a,e,t,r){var i=n.ctx,o=n.canvasSize,s=i.measureText(a),l=s.width,u=s.actualBoundingBoxAscent,d=s.actualBoundingBoxDescent,c=s.actualBoundingBoxLeft,h=s.actualBoundingBoxRight,f=Math.ceil(u),g=Math.ceil(c),b=Math.max(0,Math.min(o-e,Math.ceil(c)+Math.ceil(h))),m=Math.min(o-e,f+Math.ceil(d)),p=b+2*e,v=m+2*e,y=Math.max(p*v,0),T=new Uint8ClampedArray(y),_={data:T,width:p,height:v,glyphWidth:b,glyphHeight:m,glyphTop:f,glyphLeft:g,glyphAdvance:l};if(b===0||m===0)return _;var E=n.gridInner,A=n.gridOuter;i.clearRect(e,e,b,m),i.fillText(a,e+g,e+f);var R=i.getImageData(e,e,b,m);A.fill(Wn,0,y),E.fill(0,0,y);for(var S=0;S<m;S++)for(var L=0;L<b;L++){var N=R.data[4*(S*b+L)+3]/255;if(N!==0){var C=(S+e)*p+L+e;if(N===1)A[C]=0,E[C]=Wn;else{var I=.5-N;A[C]=I>0?I*I:0,E[C]=I<0?I*I:0}}}ts(A,0,0,p,v,p,n.f,n.v,n.z),ts(E,e,e,b,m,p,n.f,n.v,n.z);for(var k=0;k<y;k++){var z=Math.sqrt(A[k])-Math.sqrt(E[k]);T[k]=Math.round(255-255*(z/t+r))}return _}function ts(n,a,e,t,r,i,o,s,l){for(var u=a;u<a+t;u++)ns(n,e*i+u,i,r,o,s,l);for(var d=e;d<e+r;d++)ns(n,d*i+a,1,t,o,s,l)}function ns(n,a,e,t,r,i,o){i[0]=0,o[0]=-Wn,o[1]=Wn,r[0]=n[a];for(var s=1,l=0,u=0;s<t;s++){r[s]=n[a+s*e];var d=s*s;do{var c=i[l];u=(r[s]-r[c]+d-c*c)/(s-c)/2}while(u<=o[l]&&--l>-1);l++,i[l]=s,o[l]=u,o[l+1]=Wn}for(var h=0,f=0;h<t;h++){for(;o[f+1]<h;)f++;var g=i[f],b=h-g;n[a+h*e]=r[g]+b*b}}var zt=(function(n){function a(){var e,t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return re(this,a),e=me(this,a),w(e,"fonts",new Map),w(e,"textures",[]),w(e,"cursor",{x:0,y:0,rowHeight:0,atlasIndex:0}),w(e,"pendingGlyphs",[]),w(e,"debounceTimer",null),e.options=$($({},rt),t),e.canvas=document.createElement("canvas"),e.canvas.width=e.options.maxTextureSize,e.canvas.height=e.options.maxTextureSize,e.ctx=e.canvas.getContext("2d",{willReadFrequently:!0}),e.measureCanvas=document.createElement("canvas"),e.measureCtx=e.measureCanvas.getContext("2d"),e.textures.push(e.ctx.getImageData(0,0,1,1)),e}return be(a,n),ie(a,[{key:"getFontKey",value:function(t){return"".concat(t.family,"-").concat(t.weight,"-").concat(t.style)}},{key:"registerFont",value:function(t){var r=this.getFontKey(t);if(this.fonts.has(r))return r;var i=Uc(this.options.fontSize,t.family,t.weight,t.style,this.options.buffer);return this.fonts.set(r,{descriptor:t,generator:i,glyphs:new Map}),r}},{key:"ensureGlyphs",value:function(t,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered. Call registerFont() first.'));var o=!1,s=H(t),l;try{for(s.s();!(l=s.n()).done;){var u=l.value,d=u.codePointAt(0);d!==void 0&&(i.glyphs.has(d)||(this.pendingGlyphs.push({fontKey:r,charCode:d}),o=!0))}}catch(c){s.e(c)}finally{s.f()}o&&this.scheduleTextureGeneration()}},{key:"measureText",value:function(t,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered.'));var o=i.descriptor,s=o.family,l=o.weight,u=o.style;return this.measureCtx.font="".concat(u," ").concat(l," ").concat(this.options.fontSize,"px ").concat(s),this.measureCtx.measureText(t).width}},{key:"getGlyph",value:function(t,r){var i=this.fonts.get(r);if(i)return i.glyphs.get(t)}},{key:"getTextures",value:function(){return this.textures}},{key:"getFontCount",value:function(){return this.fonts.size}},{key:"getGlyphCount",value:function(){var t=0,r=H(this.fonts.values()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;t+=o.glyphs.size}}catch(s){r.e(s)}finally{r.f()}return t}},{key:"hasPendingGlyphs",value:function(){return this.pendingGlyphs.length>0}},{key:"flush",value:function(){this.debounceTimer&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),this.generateTextures()}},{key:"destroy",value:function(){this.debounceTimer&&clearTimeout(this.debounceTimer),this.fonts.clear(),this.textures=[],this.pendingGlyphs=[],this.removeAllListeners()}},{key:"scheduleTextureGeneration",value:function(){var t=this;this.debounceTimer===null&&(this.options.debounceTimeout===null?this.generateTextures():this.debounceTimer=setTimeout(function(){t.debounceTimer=null,t.generateTextures()},this.options.debounceTimeout))}},{key:"generateTextures",value:function(){if(this.pendingGlyphs.length!==0){var t=this.options,r=t.maxTextureSize,i=t.buffer,o=t.radius,s=t.cutoff,l=H(this.pendingGlyphs),u;try{for(l.s();!(u=l.n()).done;){var d=u.value,c=d.fontKey,h=d.charCode,f=this.fonts.get(c);if(!(!f||f.glyphs.has(h))){var g=String.fromCodePoint(h),b=Hc(f.generator,g,i,o,s),m=b.width,p=b.height;this.cursor.x+m+On>r&&(this.cursor.x=0,this.cursor.y+=this.cursor.rowHeight+On,this.cursor.rowHeight=0),this.cursor.y+p+On>r&&(this.finalizeCurrentTexture(),this.cursor={x:0,y:0,rowHeight:0,atlasIndex:this.cursor.atlasIndex+1},this.ctx.clearRect(0,0,r,r));for(var v=b.data,y=new Uint8ClampedArray(m*p*4),T=0;T<v.length;T++){var _=T*4;y[_]=255,y[_+1]=255,y[_+2]=255,y[_+3]=v[T]}var E=new ImageData(y,m,p);this.ctx.putImageData(E,this.cursor.x,this.cursor.y);var A={charCode:h,width:b.glyphWidth,height:b.glyphHeight,bearingX:-b.glyphLeft-i,bearingY:b.glyphTop+i,advance:b.glyphAdvance,atlasX:this.cursor.x,atlasY:this.cursor.y,atlasWidth:m,atlasHeight:p,atlasIndex:this.cursor.atlasIndex};f.glyphs.set(h,A),this.cursor.x+=m+On,this.cursor.rowHeight=Math.max(this.cursor.rowHeight,p)}}}catch(R){l.e(R)}finally{l.f()}this.finalizeCurrentTexture(),this.pendingGlyphs=[],this.emit(a.ATLAS_UPDATED_EVENT,{textures:this.textures,glyphCount:this.getGlyphCount()})}}},{key:"finalizeCurrentTexture",value:function(){var t=this.options.maxTextureSize,r=this.cursor.y>0||this.cursor.rowHeight>0,i=Math.min(t,Math.max(this.cursor.x,r?t:1)),o=Math.min(t,this.cursor.y+this.cursor.rowHeight+On),s=this.ctx.getImageData(0,0,i,o);this.cursor.atlasIndex>=this.textures.length?this.textures.push(s):this.textures[this.cursor.atlasIndex]=s}}])})(ss.EventEmitter);w(zt,"ATLAS_UPDATED_EVENT","atlasUpdated");var $c=rt.fontSize;function qc(){var n=`  // -------------------------------------------------------------------------
  // Step 3: Calculate position offset from the shared edge distance
  // -------------------------------------------------------------------------
  vec2 positionOffset = vec2(0.0);

  if (a_positionMode < 4.0) {
    vec2 screenDir = getLabelDirection(a_positionMode);
    float boundaryDistPixels = nodeRadiusPixels * edgeDist;
    positionOffset = screenDir * (boundaryDistPixels + margin);
  }`,a=`#version 300 es

// ============================================================================
// Attributes
// ============================================================================

// Per-character (instanced)
in float a_nodeIndex;        // Index into node data texture
in vec2 a_charOffset;        // Character offset from label origin (pixels)
in vec2 a_charSize;          // Character dimensions (pixels)
in vec4 a_texCoords;         // Atlas coords: (x, y, width, height) in pixels
in vec4 a_color;             // Text color (RGBA)
in float a_margin;           // Gap between node edge and label (pixels)
in float a_positionMode;     // Position: 0=right, 1=left, 2=above, 3=below, 4=over
in float a_labelWidth;       // Total label width (pixels)
in float a_labelHeight;      // Label height (pixels)
in float a_verticalCenter;   // Vertical center offset from baseline (pixels)
in float a_textHeight;       // Actual text height: maxAscent + maxDescent (pixels)
in float a_labelAngle;       // Label rotation angle (radians)

// Per-vertex (constant quad corners)
in vec2 a_quadCorner;        // Quad corner: [-1,-1], [1,-1], [-1,1], [1,1]

// ============================================================================
// Uniforms
// ============================================================================

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform vec2 u_atlasSize;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_nodeFrameTexture;
uniform int u_nodeFrameTextureWidth;
uniform float u_zoomLabelSizeRatio;
uniform float u_labelPixelSnapping;
uniform float u_pixelRatio;

// ============================================================================
// Varyings
// ============================================================================

out vec2 v_texCoord;
out vec4 v_color;
out float v_fontScale;

// ============================================================================
// Constants
// ============================================================================

const float bias = 255.0 / 254.0;
const float ATLAS_FONT_SIZE = `.concat(_e($c),`;

// ============================================================================
// Helper Functions
// ============================================================================

`).concat(ht,`
`).concat(Nt,`
`).concat(fn,`
`).concat(fs,`

// ============================================================================
// Main
// ============================================================================

void main() {
  // -------------------------------------------------------------------------
  // Step 0: Fetch node data + shared edge distance from textures
  // -------------------------------------------------------------------------
  // Node-data texture format: vec4(x, y, size, shapeId)
  // 2D texture layout: texCoord = (index % width, index / width)
  int nodeIdx = int(a_nodeIndex);
  vec4 nodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  vec2 a_anchorPosition = nodeData.xy;
  float a_nodeSize = nodeData.z;

  // Normalized edge distance from the shared frame texture (the frame-pass ran
  // the SDF search once; the label just reads the result).
  float edgeDist = readFrameTexel(u_nodeFrameTexture, u_nodeFrameTextureWidth, nodeIdx).r;

  // Per-node label rotation alignment: 0 = viewport, 1 = label turns with camera.
  float labelRotation = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).g;

  // Apply zoom-dependent label size scaling
  // Positional values are in CSS pixels; multiply by u_pixelRatio to convert to
  // physical pixels, which is what the NDC conversion (/ u_resolution) expects.
  float zoomScale = u_zoomLabelSizeRatio;
  float margin = a_margin * zoomScale * u_pixelRatio;
  vec2 charOffset = a_charOffset * zoomScale * u_pixelRatio;
  vec2 charSize = a_charSize * zoomScale * u_pixelRatio;
  float labelWidth = a_labelWidth * zoomScale * u_pixelRatio;
  float labelHeight = a_labelHeight * zoomScale;

  // Font scale: ratio of CSS label size to the base atlas font size.
  // Divided by u_pixelRatio because the atlas is generated at ATLAS_FONT_SIZE * pixelRatio,
  // which cancels out the u_pixelRatio in the fragment shader's gamma formula and keeps
  // the anti-aliasing band width consistent across pixel densities.
  v_fontScale = a_labelHeight * zoomScale / (ATLAS_FONT_SIZE * u_pixelRatio);

  // -------------------------------------------------------------------------
  // Step 1: Transform node position to clip space
  // -------------------------------------------------------------------------
  vec3 anchorClip = u_matrix * vec3(a_anchorPosition, 1.0);

  // -------------------------------------------------------------------------
  // Step 2: Convert node size to screen pixels
  // -------------------------------------------------------------------------
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float nodeRadiusGraphSpace = a_nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
  float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
  float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;

`).concat(n,`

  // -------------------------------------------------------------------------
  // Step 4: Calculate final vertex position
  // -------------------------------------------------------------------------
  vec2 cornerOffset = (a_quadCorner + 1.0) * 0.5;
  vec2 charPixelPos = positionOffset + charOffset + cornerOffset * charSize;

  // Apply text alignment based on position mode
  float verticalCenter = a_verticalCenter * zoomScale * u_pixelRatio;
  float textHeight = a_textHeight * zoomScale * u_pixelRatio;
  float baselineToDescent = textHeight / 2.0 - verticalCenter;
  float baselineToAscent = textHeight / 2.0 + verticalCenter;

  if (a_positionMode < 0.5) {
    // Right: vertically center
    charPixelPos.y += verticalCenter;
  } else if (a_positionMode < 1.5) {
    // Left: right-align and vertically center
    charPixelPos.x -= labelWidth;
    charPixelPos.y += verticalCenter;
  } else if (a_positionMode < 2.5) {
    // Above: center horizontally, bottom of text at anchor
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y -= baselineToDescent;
  } else if (a_positionMode < 3.5) {
    // Below: center horizontally, top of text at anchor
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y += baselineToAscent;
  } else {
    // Over: center both
    charPixelPos.x -= labelWidth * 0.5;
    charPixelPos.y += verticalCenter;
  }

  // Apply label angle rotation. Graph-aligned labels add the camera angle so the
  // whole label orbits the node in lockstep with the frame-pass edge distance.
  float labelAngle = a_labelAngle - labelRotation * u_cameraAngle;
  float la_c = cos(labelAngle);
  float la_s = sin(labelAngle);
  mat2 labelRotMat = mat2(la_c, -la_s, la_s, la_c);
  charPixelPos = labelRotMat * charPixelPos;

  // Snap node center to pixel grid so label/backdrop/attachment move as a unit
  vec2 nodeScreen = vec2(
    (anchorClip.x + 1.0) * u_resolution.x,
    (1.0 - anchorClip.y) * u_resolution.y
  ) * 0.5;
  charPixelPos += (round(nodeScreen) - nodeScreen) * u_labelPixelSnapping;

  // Convert to NDC (flip Y: screen Y-down -> clip Y-up)
  vec2 ndcOffset = vec2(charPixelPos.x, -charPixelPos.y) * 2.0 / u_resolution;
  gl_Position = vec4(anchorClip.xy + ndcOffset, 0.0, 1.0);

  // -------------------------------------------------------------------------
  // Step 5: Texture coordinates
  // -------------------------------------------------------------------------
  v_texCoord = (a_texCoords.xy + cornerOffset * a_texCoords.zw) / u_atlasSize;

  // -------------------------------------------------------------------------
  // Step 6: Pass color
  // -------------------------------------------------------------------------
  v_color = a_color;
  v_color.a *= bias;
}
`);return a}function Vc(){var n=`#version 300 es
precision highp float;

in vec2 v_texCoord;
in vec4 v_color;
in float v_fontScale;

uniform sampler2D u_atlas;
uniform float u_gamma;
uniform float u_sdfBuffer;
uniform float u_pixelRatio;

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    // Labels are not pickable - discard all fragments in picking mode
    fragColor = vec4(0.0);
    discard;
  #else
    // Sample SDF value from atlas (high = inside glyph, low = outside)
    float sdfValue = texture(u_atlas, v_texCoord).a;

    // Edge threshold: 1.0 - cutoff = 0.75 for default cutoff=0.25
    // This is where the glyph edge is located in the SDF
    float edgeThreshold = 1.0 - u_sdfBuffer;

    // Gamma controls the anti-aliasing band width.
    // Scale inversely with font scale so small labels get a wider AA band
    // (smoother) and large labels get a tighter band (sharper).
    float gamma = u_gamma / (u_pixelRatio * v_fontScale);

    // Pure gamma-based anti-aliasing using smoothstep
    // The AA band extends from (threshold - gamma) to (threshold + gamma)
    float alpha = smoothstep(edgeThreshold - gamma, edgeThreshold + gamma, sdfValue);

    // Premultiplied alpha output for correct blending
    float finalAlpha = v_color.a * alpha;
    fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);
  #endif
}
`;return n}function jc(){return["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_pixelRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_zoomLabelSizeRatio","u_labelPixelSnapping"]}function Xc(){return{vertexShader:qc(),fragmentShader:Vc(),uniforms:jc()}}function Yc(n,a,e,t){var r,i,o=t.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:hn,u=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},d=Xc(),c=(function(h){function f(g,b,m){var p,v,y,T;if(re(this,f),T=me(this,f,[g,b,m]),w(T,"atlasTexture",null),w(T,"atlasNeedsUpdate",!1),w(T,"labelGlyphCache",new Map),T.atlasFontSize=rt.fontSize*Nn(),T.atlasManager=new zt({fontSize:T.atlasFontSize}),T.gamma=.025,T.sdfBuffer=rt.cutoff,T.atlasTexture=g.createTexture(),!T.atlasTexture)throw new Error("NodeLabelProgram: failed to create atlas texture");g.bindTexture(g.TEXTURE_2D,T.atlasTexture),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR),g.bindTexture(g.TEXTURE_2D,null),T.atlasManager.on(zt.ATLAS_UPDATED_EVENT,function(){T.atlasNeedsUpdate=!0});var _={family:((p=s.font)===null||p===void 0?void 0:p.family)||"sans-serif",weight:((v=s.font)===null||v===void 0?void 0:v.weight)||"normal",style:((y=s.font)===null||y===void 0?void 0:y.style)||"normal"};return T.defaultFontKey=T.atlasManager.registerFont(_),T}return be(f,h),ie(f,[{key:"getDefinition",value:function(){var b=WebGL2RenderingContext,m=b.FLOAT,p=b.UNSIGNED_BYTE,v=b.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:d.vertexShader,FRAGMENT_SHADER_SOURCE:d.fragmentShader,METHOD:v,UNIFORMS:d.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_charOffset",size:2,type:m},{name:"a_charSize",size:2,type:m},{name:"a_texCoords",size:4,type:m},{name:"a_color",size:4,type:p,normalized:!0},{name:"a_margin",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_verticalCenter",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_labelAngle",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(b,m){if(m.hidden||!m.text){this.labelGlyphCache.delete(b);return}var p=m.text,v=m.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(p,v);var y=[],T=[],_=0,E=0,A=0,R=H(p),S;try{for(R.s();!(S=R.n()).done;){var L=S.value,N=L.codePointAt(0);if(N===void 0){y.push(void 0),T.push(_);continue}var C=this.atlasManager.getGlyph(N,v);y.push(C),T.push(_),C&&(_+=C.advance,E=Math.max(E,C.bearingY),A=Math.max(A,C.atlasHeight-C.bearingY))}}catch(I){R.e(I)}finally{R.f()}this.labelGlyphCache.set(b,{glyphs:y,xOffsets:T,totalWidth:_,totalHeight:E+A,verticalCenterOffset:(E-A)/2})}},{key:"processCharacter",value:function(b,m,p,v){var y=this.floats,T=this.STRIDE,_=b*T,E=this.labelGlyphCache.get(m.parentKey);if(!E||!E.glyphs[v]){for(var A=0;A<T;A++)y[_+A]=0;return}var R=E.glyphs[v],S=E.xOffsets[v],L=m.size/this.atlasFontSize,N=He(m.color),C=_;y[C++]=m.nodeIndex,y[C++]=(S+R.bearingX)*L,y[C++]=-R.bearingY*L,y[C++]=R.atlasWidth*L,y[C++]=R.atlasHeight*L,y[C++]=R.atlasX,y[C++]=R.atlasY,y[C++]=R.atlasWidth,y[C++]=R.atlasHeight,y[C++]=N,y[C++]=m.margin,y[C++]=cn[m.position],y[C++]=E.totalWidth*L,y[C++]=m.size,y[C++]=E.verticalCenterOffset*L,y[C++]=E.totalHeight*L,y[C++]=m.labelAngle}},{key:"processLabel",value:function(b,m,p){return this.prepareLabelGlyphs(b,p),Ee(f,"processLabel",this,3)([b,m,p])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var b=this.normalProgram.gl,m=this.atlasManager.getTextures();if(m.length!==0){var p=m[0];b.bindTexture(b.TEXTURE_2D,this.atlasTexture),b.texImage2D(b.TEXTURE_2D,0,b.RGBA,p.width,p.height,0,b.RGBA,b.UNSIGNED_BYTE,p.data),b.bindTexture(b.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(b,m){var p=m.gl,v=m.uniformLocations;p.uniformMatrix3fv(v.u_matrix,!1,b.matrix),p.uniform1f(v.u_sizeRatio,b.sizeRatio),p.uniform1f(v.u_correctionRatio,b.correctionRatio),p.uniform1f(v.u_cameraAngle,b.cameraAngle),p.uniform2f(v.u_resolution,b.width*b.pixelRatio,b.height*b.pixelRatio);var y=this.atlasManager.getTextures();y.length>0?p.uniform2f(v.u_atlasSize,y[0].width,y[0].height):p.uniform2f(v.u_atlasSize,1,1),p.activeTexture(p.TEXTURE0),p.bindTexture(p.TEXTURE_2D,this.atlasTexture),p.uniform1i(v.u_atlas,0),v.u_nodeDataTexture!==void 0&&p.uniform1i(v.u_nodeDataTexture,b.nodeDataTextureUnit),v.u_nodeDataTextureWidth!==void 0&&p.uniform1i(v.u_nodeDataTextureWidth,b.nodeDataTextureWidth),p.uniform1i(v.u_nodeFrameTexture,b.nodeFrameTextureUnit),p.uniform1i(v.u_nodeFrameTextureWidth,b.nodeFrameTextureWidth),p.uniform1f(v.u_gamma,this.gamma),p.uniform1f(v.u_sdfBuffer,this.sdfBuffer),p.uniform1f(v.u_pixelRatio,b.pixelRatio),p.uniform1f(v.u_zoomLabelSizeRatio,1/f.zoomToLabelSizeRatioFunction(b.zoomRatio)),p.uniform1f(v.u_labelPixelSnapping,b.labelPixelSnapping)}},{key:"renderProgram",value:function(b,m){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),Ee(f,"renderProgram",this,3)([b,m])}},{key:"registerFont",value:function(b){var m=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",p=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:b,weight:m,style:p})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"measureLabel",value:function(b,m,p){var v=p||this.defaultFontKey;this.atlasManager.ensureGlyphs(b,v),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var y=0,T=0,_=0,E=H(b),A;try{for(E.s();!(A=E.n()).done;){var R=A.value,S=R.codePointAt(0);if(S!==void 0){var L=this.atlasManager.getGlyph(S,v);L&&(y+=L.advance,T=Math.max(T,L.bearingY),_=Math.max(_,L.atlasHeight-L.bearingY))}}}catch(C){E.e(C)}finally{E.f()}var N=m/this.atlasFontSize;return{width:y*N,height:m,textHeight:(T+_)*N}}},{key:"ensureGlyphsReady",value:function(b,m){var p=m||this.defaultFontKey,v=H(b),y;try{for(v.s();!(y=v.n()).done;){var T=y.value;this.atlasManager.ensureGlyphs(T,p)}}catch(_){v.e(_)}finally{v.f()}this.atlasManager.flush()}},{key:"kill",value:function(){var b=this.normalProgram.gl;this.atlasTexture&&(b.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),Ee(f,"kill",this,3)([])}}])})(bs);return w(c,"labelMargin",l),w(c,"zoomToLabelSizeRatioFunction",u),new c(n,a,e)}var Kc=`#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;function Zc(n,a,e){var t=Gr(n),r=Hn(n).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),i=xc(n,e),o=i.code,s=i.multiShape,l=gn(n,a),u=Object.keys(l.specs).map(function(g){return"float v_".concat(g,";")}).join(`
`),d=dn(l,{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),c=d.fetchCode,h=d.varyingAssignments,f=`#version 300 es
precision highp float;

uniform float u_cameraAngle;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform float u_frameTextureWidth;
uniform float u_frameTextureHeight;
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;
`.concat(r,`

in float a_nodeIndex;     // node-data texture index (also the target frame texel)
in float a_positionMode;  // 0=right 1=left 2=above 3=below 4=over
in float a_labelAngle;    // intrinsic label angle (radians)

out float v_edgeDist;

// Shape attributes (plain globals: this pass is vertex-only)
`).concat(u,`

`).concat(ht,`
`).concat(Nt,`
`).concat(t,`
`).concat(o,`
`).concat(fs,`

void main() {
  int nodeIdx = int(a_nodeIndex);
`).concat(c,`
`).concat(h,`
  `).concat(s?`// Multi-shape: the shape id lives in the node-data texture's .w channel:
  g_shapeId = int(readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx).w);`:"// Single-shape mode, shape id not needed",`

  // Per-node rotation alignment (0 = viewport, 1 = graph).
  vec4 nodeFlags = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, nodeIdx);
  float nodeRotation = nodeFlags.r;
  float labelRotation = nodeFlags.g;

  // Effective angle: intrinsic (style-given) plus the camera angle when the label
  // is graph-aligned. The companions place the box at this same angle.
  float effectiveAngle = a_labelAngle - labelRotation * u_cameraAngle;

  // The "over" mode (4) sits on the node center, so it has no edge distance.
  float edgeDist = 0.0;
  if (a_positionMode < 4.0) {
    vec2 screenDir = getLabelDirection(a_positionMode);
    // Rotate by the effective label angle. Inlined rather than via rotate2D()
    // because the shape SDFs (getShapeGLSLForShapes) already define that helper
    // for multi-shape programs, and redefining it would be a GLSL error.
    float ea_c = cos(effectiveAngle);
    float ea_s = sin(effectiveAngle);
    vec2 rotatedScreenDir = mat2(ea_c, -ea_s, ea_s, ea_c) * screenDir;
    // Screen (Y-down) -> SDF (Y-up).
    vec2 sdfDir = vec2(rotatedScreenDir.x, -rotatedScreenDir.y);
    // Counter-rotate into the shape's local frame for graph-aligned nodes, so the
    // boundary is queried against the shape's actual on-screen orientation.
    float nodeCa = -u_cameraAngle * nodeRotation;
    float nc = cos(nodeCa), ns = sin(nodeCa);
    sdfDir = mat2(nc, -ns, ns, nc) * sdfDir;
    edgeDist = findEdgeDistance(sdfDir, 1.0);
  }
  v_edgeDist = edgeDist;

  // Scatter to this node's texel center in the frame texture.
  float x = mod(a_nodeIndex, u_frameTextureWidth);
  float y = floor(a_nodeIndex / u_frameTextureWidth);
  vec2 ndc = (vec2(x, y) + 0.5) / vec2(u_frameTextureWidth, u_frameTextureHeight) * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`);return f}var ys=(function(){function n(a,e){re(this,n),w(this,"uniformLocations",{});var t=e.shapes,r=e.layers,i=e.shapeGlobalIds;if(t.length===0)throw new Error("NodeLabelFramePass: at least one shape must be provided");this.gl=a,this.shapeUniforms=Hn(t),this.hasAttributeData=Object.keys(gn(t,r).offsets).length>0,this.vertexShader=Pr(a,Zc(t,r,i)),this.fragmentShader=Fr(a,Kc),this.program=Ir(a,[this.vertexShader,this.fragmentShader]);var o=["u_cameraAngle","u_nodeDataTexture","u_nodeDataTextureWidth","u_frameTextureWidth","u_frameTextureHeight","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"].concat(J(this.shapeUniforms.map(function(p){return p.name}))),s=H(o),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;this.uniformLocations[u]=a.getUniformLocation(this.program,u)}}catch(p){s.e(p)}finally{s.f()}var d=n.FLOATS_PER_POINT*4;this.vao=a.createVertexArray(),this.buffer=a.createBuffer(),a.bindVertexArray(this.vao),a.bindBuffer(a.ARRAY_BUFFER,this.buffer);var c=H([["a_nodeIndex",0],["a_positionMode",4],["a_labelAngle",8]]),h;try{for(c.s();!(h=c.n()).done;){var f=oe(h.value,2),g=f[0],b=f[1],m=a.getAttribLocation(this.program,g);m>=0&&(a.enableVertexAttribArray(m),a.vertexAttribPointer(m,1,a.FLOAT,!1,d,b))}}catch(p){c.e(p)}finally{c.f()}a.bindVertexArray(null)}return ie(n,[{key:"run",value:function(e,t,r,i,o){if(t!==0){var s=this.gl;s.useProgram(this.program),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferData(s.ARRAY_BUFFER,e.subarray(0,t*n.FLOATS_PER_POINT),s.DYNAMIC_DRAW);var l=this.uniformLocations;s.uniform1f(l.u_cameraAngle,i.cameraAngle),s.uniform1i(l.u_nodeDataTexture,i.nodeDataTextureUnit),s.uniform1i(l.u_nodeDataTextureWidth,i.nodeDataTextureWidth),s.uniform1f(l.u_frameTextureWidth,r.getTextureWidth()),s.uniform1f(l.u_frameTextureHeight,r.getTextureHeight()),this.hasAttributeData&&o&&(o.bind(St),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,St),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var u=H(this.shapeUniforms),d;try{for(u.s();!(d=u.n()).done;){var c=d.value;Or(s,this.uniformLocations[c.name],c)}}catch(h){u.e(h)}finally{u.f()}r.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,t),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var e=this.gl;e.deleteProgram(this.program),e.deleteShader(this.vertexShader),e.deleteShader(this.fragmentShader),e.deleteBuffer(this.buffer),e.deleteVertexArray(this.vao)}}])})();w(ys,"FLOATS_PER_POINT",3);function _s(n,a,e,t,r){var i,o=t.label,s=o===void 0?{}:o,l=t.shapes;if(l.length===0)throw new Error("createNodeProgram: at least one shape must be provided in 'shapes'");var u={},d=[],c;l.forEach(function(A,R){var S=hc(A);R===0&&(c=S),u[A.name]=R,d[R]=Un(S)});var h=J(t.layers),f=es({shapes:l,layers:h,shapeGlobalIds:l.length>1?d:void 0,antialias:r}),g=Yc(n,null,e,{label:s}),b=Oc(n,null,e,{shapes:l,layers:h,getAttributeTexture:function(){return E.getAttributeTexture()},label:s,shapeGlobalIds:l.length>1?d:void 0}),m=Bc(n,a,e,{label:s}),p=t.labelAttachments&&Object.keys(t.labelAttachments).length>0?Cc(n,null,e,{label:s}):null,v=new ys(n,{shapes:l,layers:h,shapeGlobalIds:l.length>1?d:void 0}),y=Ba(l,h),T=qe(y),_=(i=(function(A){function R(S,L,N){var C;re(this,R),C=me(this,R,[S,L,N]),w(C,"layerLifecycles",new Map),w(C,"layersNeedingRegeneration",new Set),w(C,"attrDescriptors",[]),C._pickingBuffer=L;var I=_.layerTextures.get(S);I||(I=new Oa(S,T),_.layerTextures.set(S,I)),C.layerAttributeTexture=I;var k=_.textureRefCounts.get(S)||0;_.textureRefCounts.set(S,k+1),C.packedAttributeData=new Float32Array(T.floatsPerItem),h.forEach(function(B,G){if(B.lifecycle){var x={gl:S,renderer:{refresh:function(){return N.refresh()}},getUniformLocation:function(O){return S.getUniformLocation(C.normalProgram.program,O)},requestShaderRegeneration:function(){C.layersNeedingRegeneration.add(G)},requestRefresh:function(){N.refresh()}},F=B.lifecycle(x);C.layerLifecycles.set(G,F)}}),C.layerLifecycles.forEach(function(B){var G;(G=B.init)===null||G===void 0||G.call(B)});var z=new Map;return C.layerLifecycles.forEach(function(B,G){B.getAttributeData&&z.set(G,B)}),C.attrDescriptors=Ma(y,T,z),C}return be(R,A),ie(R,[{key:"getDefinition",value:function(){var L=WebGL2RenderingContext,N=L.FLOAT,C=L.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:f.vertexShader,FRAGMENT_SHADER_SOURCE:f.fragmentShader,METHOD:C,UNIFORMS:f.uniforms,ATTRIBUTES:f.attributes,CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:N}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"maybeRegenerateShaders",value:function(){var L=this;if(this.layersNeedingRegeneration.size!==0){h=h.map(function(G,x){if(L.layersNeedingRegeneration.has(x)){var F=L.layerLifecycles.get(x);if(F!=null&&F.regenerate){var U=F.regenerate();return $($({},U),{},{lifecycle:G.lifecycle})}}return G}),this.layersNeedingRegeneration.clear(),f=es({shapes:l,layers:h,shapeGlobalIds:l.length>1?d:void 0,antialias:this.renderer.getSetting("antialiasNodes")});var N=this.normalProgram.gl,C=this.normalProgram,I=C.program,k=C.buffer,z=C.vertexShader,B=C.fragmentShader;N.deleteProgram(I),N.deleteBuffer(k),N.deleteShader(z),N.deleteShader(B),this.normalProgram=this.getProgramInfo("normal",N,f.vertexShader,f.fragmentShader,this._pickingBuffer)}}},{key:"allocateNode",value:function(L){this.layerAttributeTexture.allocate(L)}},{key:"freeNode",value:function(L){this.layerAttributeTexture.free(L)}},{key:"getAttributeTexture",value:function(){return this.layerAttributeTexture}},{key:"uploadLayerTexture",value:function(){this.layerAttributeTexture.upload()}},{key:"process",value:function(L,N,C,I,k){var z=N*this.STRIDE;if(C.visibility==="hidden"){for(var B=z+this.STRIDE;z<B;z++)this.floats[z]=0;this.floats[N*this.STRIDE]=ps;return}this.processVisibleItem(rn(L),z,C,I,k)}},{key:"processVisibleItem",value:function(L,N,C,I,k){var z,B=this.floats,G=this.ints;if(B[N++]=I,G[N++]=L,B[N++]=(z=C.opacity)!==null&&z!==void 0?z:1,T.floatsPerItem!==0){var x=this.packedAttributeData;Wa(this.attrDescriptors,C,x,C.color,this.layerLifecycles,0),this.layerAttributeTexture.updateAllAttributes(k,x)}}},{key:"setUniforms",value:function(L,N){var C=this,I=N.gl,k=N.uniformLocations;k.u_matrix&&I.uniformMatrix3fv(k.u_matrix,!1,L.matrix),k.u_sizeRatio&&I.uniform1f(k.u_sizeRatio,L.sizeRatio),k.u_correctionRatio&&I.uniform1f(k.u_correctionRatio,L.correctionRatio),k.u_pickingPadding&&I.uniform1f(k.u_pickingPadding,L.nodePickingPadding),k.u_cameraAngle&&I.uniform1f(k.u_cameraAngle,L.cameraAngle),k.u_nodeDataTexture&&I.uniform1i(k.u_nodeDataTexture,L.nodeDataTextureUnit),k.u_nodeDataTextureWidth&&I.uniform1i(k.u_nodeDataTextureWidth,L.nodeDataTextureWidth),k.u_layerAttributeTexture&&(this.layerAttributeTexture.bind(St),I.uniform1i(k.u_layerAttributeTexture,St)),k.u_layerAttributeTextureWidth&&I.uniform1i(k.u_layerAttributeTextureWidth,this.layerAttributeTexture.getTextureWidth()),k.u_layerAttributeTexelsPerNode&&I.uniform1i(k.u_layerAttributeTexelsPerNode,this.layerAttributeTexture.getTexelsPerItem()),l.forEach(function(z){z.uniforms.forEach(function(B){C.setTypedUniform(B,N)})}),h.forEach(function(z){z.uniforms.forEach(function(B){C.setTypedUniform(B,N)})})}},{key:"render",value:function(L,N,C){this.maybeRegenerateShaders(),Ee(R,"render",this,3)([L,N,C])}},{key:"renderProgram",value:function(L,N){var C=N.gl,I=N.program;C.useProgram(I),N===this.normalProgram&&this.layerLifecycles.forEach(function(k){var z;(z=k.beforeRender)===null||z===void 0||z.call(k)}),Ee(R,"renderProgram",this,3)([L,N])}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(C){var I;(I=C.kill)===null||I===void 0||I.call(C)}),this.layerLifecycles.clear();var L=this.normalProgram.gl,N=(_.textureRefCounts.get(L)||1)-1;N<=0?(this.layerAttributeTexture.kill(),_.layerTextures.delete(L),_.textureRefCounts.delete(L)):_.textureRefCounts.set(L,N),Ee(R,"kill",this,3)([])}}])})(Ot),w(i,"layerTextures",new WeakMap),w(i,"textureRefCounts",new WeakMap),i),E=new _(n,null,e);return{nodeProgram:E,labelProgram:g,backdropProgram:b,labelBackgroundProgram:m,attachmentProgram:p,framePass:v,shapeSlug:c,shapeNameToIndex:l.length>1?u:void 0,shapeGlobalIds:l.length>1?d:void 0}}var Rt=6;function Vn(n){var a=n.offsets,e=n.specs,t=n.floatsPerItem,r=Object.keys(a);if(r.length===0||t===0)return{uniformDeclarations:"",uniformNames:[],vertexVaryingDeclarations:"",fragmentVaryingDeclarations:"",fetchCode:"",varyingAssignments:""};var i=`
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`,o=["u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"],s=r.map(function(f){var g=e[f].size===1?"float":"vec".concat(e[f].size);return"".concat(g," v_").concat(f,";")}),l=s.map(function(f){return"out ".concat(f)}).join(`
`),u=s.map(function(f){return"in ".concat(f)}).join(`
`),d=dn(n,{varPrefix:"attr",baseTexelExpr:"edgeIdx * u_edgeAttributeTexelsPerEdge",textureWidthUniform:"u_edgeAttributeTextureWidth",textureSamplerUniform:"u_edgeAttributeTexture"}),c=d.fetchCode,h=d.varyingAssignments;return{uniformDeclarations:i,uniformNames:o,vertexVaryingDeclarations:l,fragmentVaryingDeclarations:u,fetchCode:c,varyingAssignments:h}}function Qc(n){return`
float findSourceClampT_`.concat(n,`(vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  float lo = 0.0, hi = 0.5;
  float nodeExtent = sourceSize * u_correctionRatio / u_sizeRatio * 2.0;
  float effectiveSize = 1.0 - u_correctionRatio / nodeExtent;

  // Counter-rotate the query point so viewport-aligned nodes (rotateAlign=0) are
  // clamped against their on-screen orientation; graph-aligned nodes skip it.
  float ca = u_cameraAngle * (1.0 - sourceRotateAlign);
  float rc = cos(ca), rs = sin(ca);
  mat2 rot = mat2(rc, -rs, rs, rc);

  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 pos = path_`).concat(n,`_position(mid, source, target);
    vec2 localPos = rot * ((pos - source) / nodeExtent);
    float sdf = querySDF(sourceShapeId, localPos, effectiveSize);
    if (sdf < 0.0) lo = mid;
    else hi = mid;
  }

  float pathLen = path_`).concat(n,`_length(source, target);
  float marginT = (margin * u_correctionRatio / u_sizeRatio) / pathLen;
  return (lo + hi) * 0.5 + marginT;
}
`)}function Jc(n){return`
float findTargetClampT_`.concat(n,`(vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  float lo = 0.5, hi = 1.0;
  float nodeExtent = targetSize * u_correctionRatio / u_sizeRatio * 2.0;
  float effectiveSize = 1.0 - u_correctionRatio / nodeExtent;

  // See findSourceClampT_ for the rotation rationale.
  float ca = u_cameraAngle * (1.0 - targetRotateAlign);
  float rc = cos(ca), rs = sin(ca);
  mat2 rot = mat2(rc, -rs, rs, rc);

  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 pos = path_`).concat(n,`_position(mid, source, target);
    vec2 localPos = rot * ((pos - target) / nodeExtent);
    float sdf = querySDF(targetShapeId, localPos, effectiveSize);
    if (sdf < 0.0) hi = mid;
    else lo = mid;
  }

  float pathLen = path_`).concat(n,`_length(source, target);
  float marginT = (margin * u_correctionRatio / u_sizeRatio) / pathLen;
  return (lo + hi) * 0.5 - marginT;
}
`)}function xs(n){return`
// Auto-generated numerical tangent (from position via finite differences)
vec2 path_`.concat(n,`_tangent(float t, vec2 source, vec2 target) {
  float epsilon = 0.001;
  float t1 = max(0.0, t - epsilon);
  float t2 = min(1.0, t + epsilon);
  vec2 p1 = path_`).concat(n,`_position(t1, source, target);
  vec2 p2 = path_`).concat(n,`_position(t2, source, target);
  return normalize(p2 - p1);
}

// Auto-generated normal (perpendicular to tangent)
vec2 path_`).concat(n,`_normal(float t, vec2 source, vec2 target) {
  vec2 tangent = path_`).concat(n,`_tangent(t, source, target);
  return vec2(-tangent.y, tangent.x);
}
`)}function eh(n){return`
// Auto-generated path length (samples position 16 times)
float path_`.concat(n,`_length(vec2 source, vec2 target) {
  float len = 0.0;
  vec2 prev = path_`).concat(n,`_position(0.0, source, target);
  for (int i = 1; i <= 16; i++) {
    float t = float(i) / 16.0;
    vec2 curr = path_`).concat(n,`_position(t, source, target);
    len += length(curr - prev);
    prev = curr;
  }
  return len;
}
`)}function th(n){return`
// Auto-generated closest_t (coarse sample + ternary search)
float path_`.concat(n,`_closest_t(vec2 p, vec2 source, vec2 target) {
  // Coarse search: find best among 10 samples
  float bestT = 0.0;
  float bestDist = 1e10;
  for (int i = 0; i <= 10; i++) {
    float t = float(i) / 10.0;
    vec2 pos = path_`).concat(n,`_position(t, source, target);
    float d = length(p - pos);
    if (d < bestDist) {
      bestDist = d;
      bestT = t;
    }
  }

  // Refine with ternary search
  float lo = max(0.0, bestT - 0.1);
  float hi = min(1.0, bestT + 0.1);
  for (int i = 0; i < 10; i++) {
    float mid1 = lo + (hi - lo) / 3.0;
    float mid2 = hi - (hi - lo) / 3.0;
    float d1 = length(p - path_`).concat(n,`_position(mid1, source, target));
    float d2 = length(p - path_`).concat(n,`_position(mid2, source, target));
    if (d1 < d2) {
      hi = mid2;
    } else {
      lo = mid1;
    }
  }
  return (lo + hi) * 0.5;
}
`)}function nh(n){return`
// Auto-generated signed distance (via closest_t + normal)
float path_`.concat(n,`_distance(vec2 p, vec2 source, vec2 target) {
  float closestT = path_`).concat(n,`_closest_t(p, source, target);
  vec2 closest = path_`).concat(n,`_position(closestT, source, target);
  vec2 diff = p - closest;
  float dist = length(diff);
  if (dist < 0.0001) return 0.0;

  // Get normal at closest point
  vec2 normal = path_`).concat(n,`_normal(closestT, source, target);
  return dist * sign(dot(diff, normal));
}
`)}function ah(n){return`
// Auto-generated t_at_distance (binary search)
float path_`.concat(n,`_t_at_distance(float targetDist, vec2 source, vec2 target) {
  if (targetDist <= 0.0) return 0.0;

  float totalLen = path_`).concat(n,`_length(source, target);
  if (targetDist >= totalLen) return 1.0;

  // Binary search for t
  float lo = 0.0, hi = 1.0;
  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;

    // Compute arc length from 0 to mid
    float arcLen = 0.0;
    vec2 prev = path_`).concat(n,`_position(0.0, source, target);
    for (int j = 1; j <= 8; j++) {
      float t = mid * float(j) / 8.0;
      vec2 curr = path_`).concat(n,`_position(t, source, target);
      arcLen += length(curr - prev);
      prev = curr;
    }

    if (arcLen < targetDist) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return (lo + hi) * 0.5;
}
`)}function Pa(n,a){var e=new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(a,"\\s*\\("));return e.test(n)}function Ts(n,a){var e=[];return Pa(a,"path_".concat(n,"_length"))||e.push(eh(n)),Pa(a,"path_".concat(n,"_closest_t"))||e.push(th(n)),Pa(a,"path_".concat(n,"_distance"))||e.push(nh(n)),Pa(a,"path_".concat(n,"_t_at_distance"))||e.push(ah(n)),e.length>0?`
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(e.join(`
`)):""}function Es(n){var a,e,t,r=n.paths,i=n.layers,o=(a=n.extremities)!==null&&a!==void 0?a:[];if(r.length===0)throw new Error("At least one path is required in 'paths'");if(i.length===0)throw new Error("At least one layer is required in 'layers'");var s=(e=n.defaultHead)!==null&&e!==void 0?e:"none",l=(t=n.defaultTail)!==null&&t!==void 0?t:"none";return{paths:r,extremities:o,layers:i,path:r[0],layer:i[0],defaultHead:s,defaultTail:l}}var Ss=WebGL2RenderingContext,Bn=Ss.FLOAT,as=Ss.UNSIGNED_BYTE;function rh(n,a,e){var t=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"]),r=new Set(t);return n.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),a.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),e.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),Array.from(r)}function Mr(n){var a=new Set,e=[],t=H(n),r;try{for(t.s();!(r=t.n()).done;){var i=r.value;a.has(i.name)||(a.add(i.name),e.push("// Path: ".concat(i.name)),e.push(i.glsl),e.push(xs(i.name)),e.push(Ts(i.name,i.glsl)))}}catch(o){t.e(o)}finally{t.f()}return e.join(`

`)}function ih(n){var a=[],e=H(n),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;a.push("// Extremity: ".concat(r.name)),a.push(r.glsl)}}catch(i){e.e(i)}finally{e.f()}return a.join(`

`)}var oh=[{queryName:"queryPathPosition",pathFunc:"position",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathTangent",pathFunc:"tangent",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathNormal",pathFunc:"normal",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathLength",pathFunc:"length",returnType:"float",params:"vec2 source, vec2 target",args:"source, target"},{queryName:"queryPathClosestT",pathFunc:"closest_t",returnType:"float",params:"vec2 p, vec2 source, vec2 target",args:"p, source, target"}];function sh(n,a){var e=a.queryName,t=a.pathFunc,r=a.returnType,i=a.params,o=a.args;if(n.length===1)return"".concat(r," ").concat(e,"(int pathId, ").concat(i,`) {
  return path_`).concat(n[0].name,"_").concat(t,"(").concat(o,`);
}`);var s=n.map(function(l,u){return"    case ".concat(u,": return path_").concat(l.name,"_").concat(t,"(").concat(o,");")}).join(`
`);return"".concat(r," ").concat(e,"(int pathId, ").concat(i,`) {
  switch (pathId) {
`).concat(s,`
    default: return path_`).concat(n[0].name,"_").concat(t,"(").concat(o,`);
  }
}`)}function Wr(n){return oh.map(function(a){return sh(n,a)}).join(`

`)}function lh(n){if(n.length===1)return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  return extremity_`.concat(n[0].name,`(uv, lengthRatio, widthRatio);
}`);var a=n.map(function(e,t){return"    case ".concat(t,": return extremity_").concat(e.name,"(uv, lengthRatio, widthRatio);")}).join(`
`);return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  switch (extremityId) {
`.concat(a,`
    default: return extremity_`).concat(n[0].name,`(uv, lengthRatio, widthRatio);
  }
}`)}function uh(n){var a=[],e=H(n),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;a.push(Qc(r.name)),a.push(Jc(r.name))}}catch(s){e.e(s)}finally{e.f()}if(n.length===1)a.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  return findSourceClampT_`.concat(n[0].name,`(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  return findTargetClampT_`).concat(n[0].name,`(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
}`));else{var i=n.map(function(s,l){return"    case ".concat(l,": return findSourceClampT_").concat(s.name,"(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);")}).join(`
`),o=n.map(function(s,l){return"    case ".concat(l,": return findTargetClampT_").concat(s.name,"(source, target, targetSize, targetShapeId, targetRotateAlign, margin);")}).join(`
`);a.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  switch (pathId) {
`.concat(i,`
    default: return findSourceClampT_`).concat(n[0].name,`(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
  }
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  switch (pathId) {
`).concat(o,`
    default: return findTargetClampT_`).concat(n[0].name,`(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
  }
}`))}return a.join(`

`)}function dh(n,a,e,t,r){var i=qe([].concat(J(n),J(e))),o=Vn(i),s=gn(t,r),l=Object.keys(s.offsets),u=function(A){var R=s.specs[A].size;return R===1?"float":"vec".concat(R)},d=l.map(function(E){return"".concat(u(E)," v_source_").concat(E,`;
`).concat(u(E)," v_target_").concat(E,";")}).join(`
`),c=dn(s,{varPrefix:"srcNodeAttr",baseTexelExpr:"srcIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_source_"}),h=dn(s,{varPrefix:"tgtNodeAttr",baseTexelExpr:"tgtIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_target_"}),f=l.map(function(E){return"".concat(u(E)," g_").concat(E,";")}).join(`
`),g=l.map(function(E){return"  g_".concat(E," = v_source_").concat(E,";")}).join(`
`),b=l.map(function(E){return"  g_".concat(E," = v_target_").concat(E,";")}).join(`
`),m=new Set,p=[],v=function(A){m.has(A.name)||(m.add(A.name),p.push("uniform ".concat(A.type," ").concat(A.name,";")))};n.forEach(function(E){return E.uniforms.forEach(v)}),a.forEach(function(E){return E.uniforms.forEach(v)});var y=a.map(function(E){return _e(E.widthFactor)}).join(", "),T=Math.max.apply(Math,J(n.map(function(E){return E.minBodyLengthRatio||0}))),_=`#version 300 es

// Node and edge data textures
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;

// Edge attribute texture (for path-specific attributes like curvature)
`.concat(o.uniformDeclarations,`

// Node attribute texture (for node shape attributes)
uniform sampler2D u_layerAttributeTexture;
uniform int u_layerAttributeTextureWidth;
uniform int u_layerAttributeTexelsPerNode;

// Render params needed for clamping
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
uniform float u_minEdgeThickness;

// Edge-frame texture dimensions, for scattering each point to its texel
uniform float u_frameTextureWidth;
uniform float u_frameTextureHeight;

// Custom path/extremity uniforms
`).concat(p.join(`
`),`

// Path attribute varyings \u2014 assigned so path functions can read them as globals
`).concat(o.vertexVaryingDeclarations,`

// Node size varyings \u2014 read by path functions like loop
out float v_sourceNodeSize;
out float v_targetNodeSize;

// Node shape attributes per endpoint, and the ones querySDF reads
`).concat(d,`
`).concat(f,`

// Scattered output written to the edge-frame texel: [tStart, tEnd, straightenFactor, pathLength]
out vec4 v_clamp;

// Extremity width factor array (needed for extremityScale computation)
const float EXTREMITY_WIDTH_FACTORS[`).concat(a.length,"] = float[](").concat(y,`);

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(ht,`
`).concat(Nt,`

// Shape SDFs for node boundary clamping
`).concat(fc(),`
`).concat(gc(new Set(l)),`

// Path functions
`).concat(Mr(n),`
`).concat(Wr(n),`
`).concat(uh(n),`

void main() {
  // One point per edge-data row; the row index is the edge-frame texel target.
  int edgeIdx = gl_VertexID;
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float a_thickness = edgeData0.z;
  float a_headLengthRatio = edgeData1.x;
  float a_tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);
  int extremityPacked = int(edgeData1.w);
  int headId = extremityPacked >> 4;
  int tailId = extremityPacked & 15;

  // Fetch path/layer attributes and assign to path-function globals
`).concat(o.fetchCode,`
`).concat(o.varyingAssignments,`

  // Fetch node shape attributes for both endpoints
`).concat(c.fetchCode,`
`).concat(c.varyingAssignments,`
`).concat(h.fetchCode,`
`).concat(h.varyingAssignments,`

  // Fetch node geometry (texel 0) and rotation flags (texel 1).
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 a_source = srcNodeData.xy;
  vec2 a_target = tgtNodeData.xy;
  float a_sourceSize = srcNodeData.z;
  float a_targetSize = tgtNodeData.z;
  float a_sourceShapeId = srcNodeData.w;
  float a_targetShapeId = tgtNodeData.w;
  // Per-node rotation alignment (0 = viewport, 1 = graph), for boundary clamping.
  float a_sourceRotateAlign = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx).r;
  float a_targetRotateAlign = readNodeFlags(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx).r;

  v_sourceNodeSize = a_sourceSize;
  v_targetNodeSize = a_targetSize;

  float headLengthRatio = a_headLengthRatio;
  float tailLengthRatio = a_tailLengthRatio;
  float headWidthFactor = EXTREMITY_WIDTH_FACTORS[headId];
  float tailWidthFactor = EXTREMITY_WIDTH_FACTORS[tailId];
  float minBodyLengthRatio = `).concat(_e(T),`;

  // Thickness in WebGL units (needed to compute clamping margin and extremity lengths)
  float pixelsThickness = max(a_thickness, u_minEdgeThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // SDF clamping: find where the edge body meets the node boundaries. Always
  // searched (ungated) so labels get a true boundary clamp; the body re-applies
  // its extremity gating in-shader.
`).concat(g,`
  float tStart = queryFindSourceClampT(pathId, a_source, a_sourceSize, int(a_sourceShapeId), a_sourceRotateAlign, a_target, 0.0);
`).concat(b,`
  float tEnd = queryFindTargetClampT(pathId, a_source, a_target, a_targetSize, int(a_targetShapeId), a_targetRotateAlign, 0.0);

  // straightenFactor (frame .z) is consumed only by the body, which runs to the
  // node center when an extremity is absent. Derive the straightening math from
  // these gated clamps \u2014 not the ungated boundary ones above \u2014 so it matches the
  // geometry it drives. The ungated tStart/tEnd remain what labels read.
  float bodyTStart = tailLengthRatio > 0.0 ? tStart : 0.0;
  float bodyTEnd = headLengthRatio > 0.0 ? tEnd : 1.0;

  // Path length and zone boundaries (needed for straightening check)
  float pathLength = queryPathLength(pathId, a_source, a_target);
  float visibleLength = pathLength * (bodyTEnd - bodyTStart);

  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float minBodyLength = minBodyLengthRatio * webGLThickness;

  float totalNeededLength = headLength + tailLength + minBodyLength;
  float extremityScale = 1.0;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  float headLengthT = pathLength > 0.0001 ? headLength / pathLength : 0.0;
  float tailLengthT = pathLength > 0.0001 ? tailLength / pathLength : 0.0;

  float tTailEnd = bodyTStart + tailLengthT;
  float tHeadStart = bodyTEnd - headLengthT;
  if (tTailEnd > tHeadStart) {
    float mid = (bodyTStart + bodyTEnd) * 0.5;
    tTailEnd = mid;
    tHeadStart = mid;
  }

  // Straighten factor: blend toward straight line when path twists in extremity zones
  float straightenFactor = 0.0;
  {
    float maxDeviation = 0.0;
    if (tailLengthT > 0.0001) {
      vec2 tailTang = queryPathTangent(pathId, tTailEnd, a_source, a_target);
      vec2 tailChord = queryPathPosition(pathId, bodyTStart, a_source, a_target)
                     - queryPathPosition(pathId, tTailEnd, a_source, a_target);
      float tailChordLen = length(tailChord);
      if (tailChordLen > 0.0001) {
        maxDeviation = max(maxDeviation, 1.0 - dot(-tailTang, tailChord / tailChordLen));
      }
    }
    if (headLengthT > 0.0001) {
      vec2 headTang = queryPathTangent(pathId, tHeadStart, a_source, a_target);
      vec2 headChord = queryPathPosition(pathId, bodyTEnd, a_source, a_target)
                     - queryPathPosition(pathId, tHeadStart, a_source, a_target);
      float headChordLen = length(headChord);
      if (headChordLen > 0.0001) {
        maxDeviation = max(maxDeviation, 1.0 - dot(headTang, headChord / headChordLen));
      }
    }
    straightenFactor = smoothstep(0.035, 0.5, maxDeviation);
  }

  // When straightening, blend the ungated tStart/tEnd (the label-facing clamps)
  // toward straight-line clamp positions.
  if (straightenFactor > 0.001) {
    if (tailLengthRatio > 0.0) {
`).concat(g,`
      float srcExtent = a_sourceSize * u_correctionRatio / u_sizeRatio * 2.0;
      float srcEffective = 1.0 - u_correctionRatio / srcExtent;
      float srcCa = u_cameraAngle * (1.0 - a_sourceRotateAlign);
      mat2 srcRot = mat2(cos(srcCa), -sin(srcCa), sin(srcCa), cos(srcCa));
      float lo = 0.0, hi = 0.5;
      for (int i = 0; i < 12; i++) {
        float mid = (lo + hi) * 0.5;
        vec2 pos = mix(a_source, a_target, mid);
        vec2 localPos = srcRot * ((pos - a_source) / srcExtent);
        float sdf = querySDF(int(a_sourceShapeId), localPos, srcEffective);
        if (sdf < 0.0) lo = mid; else hi = mid;
      }
      tStart = mix(tStart, (lo + hi) * 0.5, straightenFactor);
    }
    if (headLengthRatio > 0.0) {
`).concat(b,`
      float tgtExtent = a_targetSize * u_correctionRatio / u_sizeRatio * 2.0;
      float tgtEffective = 1.0 - u_correctionRatio / tgtExtent;
      float tgtCa = u_cameraAngle * (1.0 - a_targetRotateAlign);
      mat2 tgtRot = mat2(cos(tgtCa), -sin(tgtCa), sin(tgtCa), cos(tgtCa));
      float lo = 0.5, hi = 1.0;
      for (int i = 0; i < 12; i++) {
        float mid = (lo + hi) * 0.5;
        vec2 pos = mix(a_source, a_target, mid);
        vec2 localPos = tgtRot * ((pos - a_target) / tgtExtent);
        float sdf = querySDF(int(a_targetShapeId), localPos, tgtEffective);
        if (sdf < 0.0) hi = mid; else lo = mid;
      }
      tEnd = mix(tEnd, (lo + hi) * 0.5, straightenFactor);
    }
  }

  v_clamp = vec4(tStart, tEnd, straightenFactor, pathLength);

  // Scatter this point to its edge's texel center in the frame texture.
  float x = mod(float(edgeIdx), u_frameTextureWidth);
  float y = floor(float(edgeIdx) / u_frameTextureWidth);
  vec2 ndc = (vec2(x, y) + 0.5) / vec2(u_frameTextureWidth, u_frameTextureHeight) * 2.0 - 1.0;
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = 1.0;
}
`);return _}var Fa=0,rs=1,Ia=2;function ch(n,a,e){var t=[];e&&(t.push([Fa,0,-1],[Fa,0,1]),t.push([Fa,1,-1],[Fa,1,1]));for(var r=0;r<=n;r++){var i=r/n;t.push([rs,i,-1],[rs,i,1])}return a&&(t.push([Ia,0,-1],[Ia,0,1]),t.push([Ia,1,-1],[Ia,1,1])),{data:t,attributes:[{name:"a_zone",size:1,type:Bn},{name:"a_zoneT",size:1,type:Bn},{name:"a_side",size:1,type:Bn}],verticesPerEdge:t.length}}function hh(n,a,e,t){var r=qe([].concat(J(n),J(e))),i=Vn(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture"]),s=new Set,l=[],u=function(p){!o.has(p.name)&&!s.has(p.name)&&(s.add(p.name),l.push("uniform ".concat(p.type," ").concat(p.name,";")))};n.forEach(function(m){return m.uniforms.forEach(u)}),a.forEach(function(m){return m.uniforms.forEach(u)}),e.forEach(function(m){return m.uniforms.forEach(u)});var d=t.map(function(m){var p=m.size===1?"float":"vec".concat(m.size);return"in ".concat(p," ").concat(m.name,";")}).join(`
`),c=a.map(function(m){return _e(m.widthFactor)}).join(", "),h=Math.max.apply(Math,J(n.map(function(m){return m.minBodyLengthRatio||0}))),f=e.some(function(m){return m.needsNodeColors}),g=n.some(function(m){return m.needsNodeSize}),b=`#version 300 es

// Constant attributes (per vertex)
`.concat(d,`

// Per-edge attributes
// Edge data (source/target indices, thickness, extremity ratios, path/extremity IDs)
// is fetched from edge data texture via edge index
in float a_edgeIndex;   // Index into edge data texture
in vec4 a_color;        // Edge color
in vec4 a_id;           // Edge ID for picking
in float a_opacity;     // Edge opacity

// Standard uniforms
uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_zoomRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;
uniform float u_minEdgeThickness;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;
uniform sampler2D u_edgeFrameTexture;
uniform int u_edgeFrameTextureWidth;

// Edge path attribute texture uniforms
`).concat(i.uniformDeclarations,`

// Custom uniforms
`).concat(l.join(`
`),`

// Standard varyings
out vec4 v_color;
out float v_opacity;
out vec4 v_id;
out float v_thickness;       // Edge body thickness (in consistent units)
out float v_t;
out float v_tStart;
out float v_tEnd;
out float v_side;
out float v_antialiasingWidth;  // Anti-aliasing width (normalized: u_correctionRatio / thickness)
out vec2 v_source;
out vec2 v_target;
out float v_edgeLength;
`).concat(g?`
out float v_sourceNodeSize;  // Source node size (mirrored in labels/generator.ts as plain float)
out float v_targetNodeSize;  // Target node size (mirrored in labels/generator.ts as plain float)`:"",`
`).concat(f?`
out vec4 v_sourceColor;
out vec4 v_targetColor;`:"",`
// Zone varyings
out float v_zone;            // 0=tail, 1=body, 2=head
out float v_zoneT;           // Position within zone [0,1]
out float v_headLengthRatio; // Head length as ratio of thickness
out float v_tailLengthRatio; // Tail length as ratio of thickness
out float v_headWidthRatio;  // Head width factor
out float v_tailWidthRatio;  // Tail width factor

// Multi-path/extremity varyings
flat out int v_pathId;
flat out int v_headId;
flat out int v_tailId;

// Path/layer attribute varyings (fetched from edge attribute texture)
`).concat(i.vertexVaryingDeclarations,`

const float bias = 255.0 / 254.0;

// Width factor array for extremities (shared pool for head/tail)
const float EXTREMITY_WIDTH_FACTORS[`).concat(a.length,"] = float[](").concat(c,`);

// All path functions
`).concat(Mr(n),`

// Path selector functions
`).concat(Wr(n),`

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(ht,`
`).concat(f?_c:"",`
// Per-edge clamp from the frame-pass (tStart, tEnd, straightenFactor, pathLength)
`).concat(fn,`

void main() {
  // Fetch edge data from edge texture (2 texels per edge)
  // Texel 0: sourceNodeIndex, targetNodeIndex, thickness, reserved
  // Texel 1: headLengthRatio, tailLengthRatio, pathId, (headId << 4) | tailId
  int edgeIdx = int(a_edgeIndex);

  // Hidden edges are flagged with a negative row by EdgeProgram.process(). Push
  // the whole primitive outside the clip volume: every vertex lands at the same
  // out-of-range position, so it is fully clipped and rasterizes nothing \u2014
  // neither to the frame buffer nor to the picking buffer.
  if (edgeIdx < 0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_color = vec4(0.0);
    v_id = vec4(0.0);
    return;
  }

  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  // Unpack edge data
  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float a_thickness = edgeData0.z;
  // edgeData0.w is now reserved (curvature moved to path attribute texture)
  float a_headLengthRatio = edgeData1.x;
  float a_tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);
  int extremityPacked = int(edgeData1.w);
  int headId = extremityPacked >> 4;
  int tailId = extremityPacked & 15;

  // Fetch path/layer attributes from edge attribute texture
`).concat(i.fetchCode,`

  // Assign path/layer attribute varyings
`).concat(i.varyingAssignments,`

  // Fetch source and target node geometry (texel 0 of the two-texel node stride)
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 a_source = srcNodeData.xy;
  vec2 a_target = tgtNodeData.xy;
`).concat(g?`
  // Assign node size varyings early (path functions like loops need them during clamping)
  v_sourceNodeSize = srcNodeData.z;
  v_targetNodeSize = tgtNodeData.z;`:"",`
`).concat(f?`
  v_sourceColor = readNodeColor(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  v_targetColor = readNodeColor(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);`:"",`

  // Convert thickness to WebGL units
  float minThickness = u_minEdgeThickness;
  float pixelsThickness = max(a_thickness, minThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // Extremity parameters from ID lookups (shared pool)
  float headLengthRatio = a_headLengthRatio;
  float tailLengthRatio = a_tailLengthRatio;
  float headWidthFactor = EXTREMITY_WIDTH_FACTORS[headId];
  float tailWidthFactor = EXTREMITY_WIDTH_FACTORS[tailId];
  float minBodyLengthRatio = `).concat(_e(h),`;

  // Per-edge values from the frame-pass texture (read by edge index).
  // tStart/tEnd are the ungated boundary clamps: re-apply the body's extremity
  // gating here (no extremity \u2192 body runs to the node center, 0/1).
  vec4 frameClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  float tStart           = a_tailLengthRatio > 0.0 ? frameClamp.x : 0.0;
  float tEnd             = a_headLengthRatio > 0.0 ? frameClamp.y : 1.0;
  float straightenFactor = frameClamp.z;
  float pathLength       = frameClamp.w;

  // Anti-aliasing width (~1 pixel, normalized by thickness)
  float antialiasingWidth = u_correctionRatio / webGLThickness;

  float visibleLength = pathLength * (tEnd - tStart);

  // Compute extremity lengths in world units
  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float minBodyLength = minBodyLengthRatio * webGLThickness;

  // Handle short edges: scale down extremities if needed
  float totalNeededLength = headLength + tailLength + minBodyLength;
  float extremityScale = 1.0;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  // Convert lengths to t-values
  float headLengthT = pathLength > 0.0001 ? headLength / pathLength : 0.0;
  float tailLengthT = pathLength > 0.0001 ? tailLength / pathLength : 0.0;

  // Zone boundaries in t-space
  float tTailEnd = tStart + tailLengthT;
  float tHeadStart = tEnd - headLengthT;

  // Ensure body has non-negative length
  if (tTailEnd > tHeadStart) {
    float mid = (tStart + tEnd) * 0.5;
    tTailEnd = mid;
    tHeadStart = mid;
  }

  // Convert to webGL units for geometry expansion
  float aaWidthWebGL = antialiasingWidth * webGLThickness;

  // Extra geometry width for picking padding (0 in visual mode)
  #ifdef PICKING_MODE
    float pickingPaddingWebGL = u_pickingPadding * u_correctionRatio;
  #else
    float pickingPaddingWebGL = 0.0;
  #endif

  // Straight-line direction and normal (for blending when straightenFactor > 0)
  vec2 straightDir = length(a_target - a_source) > 0.0001
    ? normalize(a_target - a_source) : vec2(1.0, 0.0);
  vec2 straightNormal = vec2(-straightDir.y, straightDir.x);

  // Zone-based vertex processing using path selectors
  vec2 position;
  vec2 normal;
  float t;
  float zone = a_zone;
  float zoneT = a_zoneT;
  float side = a_side;

  // Scaled extremity width factors (geometry must be at least as wide as body)
  float scaledTailWidth = max(tailWidthFactor * extremityScale, 1.0);
  float scaledHeadWidth = max(headWidthFactor * extremityScale, 1.0);

  if (zone < 0.5) {
    // TAIL ZONE: rectangular quad with scaled width
    vec2 tang = queryPathTangent(pathId, tTailEnd, a_source, a_target);
    normal = vec2(-tang.y, tang.x);
    vec2 centerPos = mix(queryPathPosition(pathId, tStart, a_source, a_target),
                         queryPathPosition(pathId, tTailEnd, a_source, a_target), zoneT);
    float halfWidth = webGLThickness * scaledTailWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = centerPos + normal * side * halfWidth;
    t = mix(tStart, tTailEnd, zoneT);

  } else if (zone < 1.5) {
    // BODY ZONE: follows path curvature with width = 1.0
    t = mix(tTailEnd, tHeadStart, zoneT);
    normal = queryPathNormal(pathId, t, a_source, a_target);
    float halfWidth = webGLThickness * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = queryPathPosition(pathId, t, a_source, a_target) + normal * side * halfWidth;

  } else {
    // HEAD ZONE: rectangular quad with scaled width
    vec2 tang = queryPathTangent(pathId, tHeadStart, a_source, a_target);
    normal = vec2(-tang.y, tang.x);
    vec2 centerPos = mix(queryPathPosition(pathId, tHeadStart, a_source, a_target),
                         queryPathPosition(pathId, tEnd, a_source, a_target), zoneT);
    float halfWidth = webGLThickness * scaledHeadWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    position = centerPos + normal * side * halfWidth;
    t = mix(tHeadStart, tEnd, zoneT);
  }

  // Blend toward straight line based on path twist in extremity zones
  if (straightenFactor > 0.001) {
    float zoneWidth = zone < 0.5 ? webGLThickness * scaledTailWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL :
                      zone < 1.5 ? webGLThickness * 0.5 + aaWidthWebGL + pickingPaddingWebGL :
                      webGLThickness * scaledHeadWidth * 0.5 + aaWidthWebGL + pickingPaddingWebGL;
    vec2 straightPos = mix(a_source, a_target, t) + straightNormal * side * zoneWidth;
    position = mix(position, straightPos, straightenFactor);
  }

  gl_Position = vec4((u_matrix * vec3(position, 1.0)).xy, 0.0, 1.0);

  // Pass varyings to fragment shader
  v_color = a_color;
  v_color.a *= bias;
  v_opacity = a_opacity;
  v_id = a_id;
  v_thickness = webGLThickness;
  v_t = t;
  v_tStart = tStart;
  v_tEnd = tEnd;
  v_side = side;
  v_antialiasingWidth = antialiasingWidth;
  v_source = a_source;
  v_target = a_target;
  v_edgeLength = pathLength;

  // Zone varyings
  v_zone = zone;
  v_zoneT = zoneT;
  v_headLengthRatio = headLengthRatio * extremityScale;
  v_tailLengthRatio = tailLengthRatio * extremityScale;
  // Scale extremity width proportionally with length when crushed
  v_headWidthRatio = headWidthFactor * extremityScale;
  v_tailWidthRatio = tailWidthFactor * extremityScale;

  // Multi-path varyings
  v_pathId = pathId;
  v_headId = headId;
  v_tailId = tailId;
}
`);return b}function fh(n,a,e,t){var r=qe([].concat(J(n),J(e))),i=Vn(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding"]),s=new Set,l=[],u=function(v){!o.has(v.name)&&!s.has(v.name)&&(s.add(v.name),l.push("uniform ".concat(v.type," ").concat(v.name,";")))};n.forEach(function(p){return p.uniforms.forEach(u)}),a.forEach(function(p){return p.uniforms.forEach(u)}),e.forEach(function(p){return p.uniforms.forEach(u)});var d=a.map(function(p){var v;return _e((v=p.baseRatio)!==null&&v!==void 0?v:.5)}).join(", "),c=function(v){var y,T;return a.length>1?"EXTREMITY_BASE_RATIOS[".concat(v,"]"):_e((y=(T=a[0])===null||T===void 0?void 0:T.baseRatio)!==null&&y!==void 0?y:.5)},h=a.some(function(p){return Ke(p.length)?!0:p.length>0}),f=e.some(function(p){return p.needsNodeColors}),g=n.some(function(p){return p.needsNodeSize}),b=e.map(function(p,v){return"  // Layer ".concat(v+1,": ").concat(p.name,`
  color = blendOver(color, layer_`).concat(p.name,"(context));")}).join(`

`),m=`#version 300 es
precision highp float;

// Standard varyings
in vec4 v_color;
in float v_opacity;
in vec4 v_id;
in float v_thickness;       // Edge body thickness
in float v_t;
in float v_tStart;
in float v_tEnd;
in float v_side;
in float v_antialiasingWidth;  // Anti-aliasing width (normalized: u_correctionRatio / thickness)
in vec2 v_source;
in vec2 v_target;
in float v_edgeLength;
`.concat(g?`
in float v_sourceNodeSize;   // Source node size (mirrored in labels/generator.ts as plain float)
in float v_targetNodeSize;   // Target node size (mirrored in labels/generator.ts as plain float)`:"",`
`).concat(f?`
in vec4 v_sourceColor;
in vec4 v_targetColor;`:"",`
// Zone varyings
in float v_zone;            // 0=tail, 1=body, 2=head
in float v_zoneT;           // Position within zone [0,1]
in float v_headLengthRatio; // Head length as ratio of thickness (scaled for short edges)
in float v_tailLengthRatio; // Tail length as ratio of thickness (scaled for short edges)
in float v_headWidthRatio;  // Head width factor
in float v_tailWidthRatio;  // Tail width factor

// Multi-path/extremity varyings
flat in int v_pathId;
flat in int v_headId;
flat in int v_tailId;

// Path/layer attribute varyings (from vertex shader texture fetch)
`).concat(i.fragmentVaryingDeclarations,`

// Standard uniforms (needed by some path types)
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_cameraAngle;
#ifdef PICKING_MODE
uniform float u_pickingPadding;
#endif

// Custom uniforms
`).concat(l.join(`
`),`

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

`).concat(a.length>1?`// Base ratio array for extremities (shared pool for head/tail)
const float EXTREMITY_BASE_RATIOS[`.concat(a.length,"] = float[](").concat(d,");"):"",`

// EdgeContext struct
struct EdgeContext {
  float t;                   // Position along path [0, 1]
  float sdf;                 // Signed distance from centerline
  vec2 position;             // World position
  vec2 tangent;              // Path tangent
  vec2 normal;               // Path normal
  float thickness;           // Edge thickness
  float aaWidth;             // Anti-aliasing width
  float edgeLength;          // Total path length
  float tStart;              // Clamped start t
  float tEnd;                // Clamped end t
  float distanceFromSource;  // Arc distance from source
  float distanceToTarget;    // Arc distance to target
};

EdgeContext context;

// Alpha "over" compositing for layer blending
vec4 blendOver(vec4 bg, vec4 fg) {
  float a = fg.a;
  return vec4(mix(bg.rgb, fg.rgb, a), bg.a + a * (1.0 - bg.a));
}

// All path functions
`).concat(Mr(n),`

// Path selector functions
`).concat(Wr(n),`

// All extremity functions
`).concat(ih(a),`

// Extremity SDF selector (shared pool for head/tail)
`).concat(lh(a),`

// Layer functions
`).concat(e.map(function(p){return p.glsl}).join(`

`),`

// Helper: Compute arc length using path selector
float computeArcLengthMulti(int pathId, float t0, float t1, vec2 source, vec2 target, int samples) {
  float arcLen = 0.0;
  vec2 prev = queryPathPosition(pathId, t0, source, target);
  for (int i = 1; i <= samples; i++) {
    float t = t0 + (t1 - t0) * float(i) / float(samples);
    vec2 curr = queryPathPosition(pathId, t, source, target);
    arcLen += length(curr - prev);
    prev = curr;
  }
  return arcLen;
}

void main() {
  // Compute normalized t within visible edge (0 = start, 1 = end)
  float tNorm = (v_t - v_tStart) / max(v_tEnd - v_tStart, 0.0001);

  // Edge body half-thickness
  float halfThickness = v_thickness * 0.5;

  // Convert normalized AA width to webGL units (~1 pixel)
  float aaWidthWebGL = v_antialiasingWidth * v_thickness;

  // Distance from centerline based on v_side interpolation
  float zoneWidthFactor = v_zone < 0.5 ? v_tailWidthRatio :
                          v_zone < 1.5 ? 1.0 :
                          v_headWidthRatio;
  // In PICKING_MODE, inflate halfGeometryWidth to match the inflated vertex geometry
  #ifdef PICKING_MODE
    float halfGeometryWidth = halfThickness * zoneWidthFactor + aaWidthWebGL + u_pickingPadding * aaWidthWebGL;
  #else
    float halfGeometryWidth = halfThickness * zoneWidthFactor + aaWidthWebGL;
  #endif
  float distFromCenter = abs(v_side) * halfGeometryWidth;

  // Populate EdgeContext (for layer functions)
  context.t = tNorm;
  context.sdf = distFromCenter - halfThickness;
  context.position = queryPathPosition(v_pathId, v_t, v_source, v_target);
  context.tangent = queryPathTangent(v_pathId, v_t, v_source, v_target);
  context.normal = vec2(-context.tangent.y, context.tangent.x);
  context.thickness = v_thickness;
  context.aaWidth = aaWidthWebGL;
  context.edgeLength = v_edgeLength;
  context.tStart = v_tStart;
  context.tEnd = v_tEnd;

  // Compute arc distances
  float visibleLength = v_edgeLength * (v_tEnd - v_tStart);
  float pathT = v_t;
  float pathTNorm = tNorm;
`).concat(n.every(function(p){return p.linearParameterization})?`  // All paths have linear parameterization: t maps directly to arc distance
  context.distanceFromSource = pathTNorm * visibleLength;
  context.distanceToTarget = (1.0 - pathTNorm) * visibleLength;`:n.every(function(p){return!p.linearParameterization})?`  // No paths have linear parameterization: use numerical integration
  context.distanceFromSource = computeArcLengthMulti(v_pathId, v_tStart, pathT, v_source, v_target, 16);
  context.distanceToTarget = computeArcLengthMulti(v_pathId, pathT, v_tEnd, v_source, v_target, 16);`:`  // Mixed parameterization: use analytical for linear paths, numerical for others
  if (`.concat(n.filter(function(p){return p.linearParameterization}).map(function(p){return"v_pathId == ".concat(n.indexOf(p))}).join(" || "),`) {
    context.distanceFromSource = pathTNorm * visibleLength;
    context.distanceToTarget = (1.0 - pathTNorm) * visibleLength;
  } else {
    context.distanceFromSource = computeArcLengthMulti(v_pathId, v_tStart, pathT, v_source, v_target, 16);
    context.distanceToTarget = computeArcLengthMulti(v_pathId, pathT, v_tEnd, v_source, v_target, 16);
  }`),`

  // Compute SDF based on zone using extremity selector (shared pool)
  float bodySDF = distFromCenter - halfThickness;
  float finalSDF;

`).concat(h?`  // Base ratios, from baseRatioLookup
  float headBaseRatio = `.concat(c("v_headId"),`;
  float tailBaseRatio = `).concat(c("v_tailId"),`;

  if (v_zone < 0.5) {
    // TAIL ZONE: v_zoneT goes 0 (tip) to 1 (base)
    vec2 uv = vec2((1.0 - v_zoneT) * v_tailLengthRatio, v_side * v_tailWidthRatio * 0.5);
    float tailSDF = queryExtremitySDF(v_tailId, uv, v_tailLengthRatio, v_tailWidthRatio) * v_thickness;

    // Apply union only near base (v_zoneT > 1 - baseRatio)
    if (v_zoneT > 1.0 - tailBaseRatio) {
      finalSDF = min(tailSDF, bodySDF);
    } else {
      finalSDF = tailSDF;
    }
  } else if (v_zone < 1.5) {
    // BODY ZONE: distance from centerline
    finalSDF = bodySDF;
  } else {
    // HEAD ZONE: v_zoneT goes 0 (base) to 1 (tip)
    vec2 uv = vec2(v_zoneT * v_headLengthRatio, v_side * v_headWidthRatio * 0.5);
    float headSDF = queryExtremitySDF(v_headId, uv, v_headLengthRatio, v_headWidthRatio) * v_thickness;

    // Apply union only near base (v_zoneT < baseRatio)
    if (v_zoneT < headBaseRatio) {
      finalSDF = min(headSDF, bodySDF);
    } else {
      finalSDF = headSDF;
    }
  }`):`  // No extremity draws tail/head geometry, so every vertex is body zone.
  finalSDF = bodySDF;`,`

  #ifdef PICKING_MODE
    // Picking pass: output edge ID for pixels within the picking area
    if (finalSDF > u_pickingPadding * aaWidthWebGL) discard;
    fragColor = v_id;
  #else
`).concat(t?`    // Visual pass: anti-aliased edge with layers, edge opacity applied once
    float alpha = smoothstep(aaWidthWebGL, -aaWidthWebGL, finalSDF) * v_opacity;`:`    // Visual pass: hard-edged (no anti-aliasing gradient) edge with layers, edge opacity applied once
    float alpha = (finalSDF < 0.0 ? 1.0 : 0.0) * v_opacity;`,`
    if (alpha < 0.01) discard;

    // Apply layers sequentially with "over" compositing
    vec4 color = vec4(0.0);

`).concat(b,`

    // Mix with transparent to fade both color AND alpha (pre-multiplied alpha for correct blending)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);return m}function gh(n,a,e){var t=Ke(a.length)?!0:a.length>0,r=Ke(e.length)?!0:e.length>0;if(n.generateConstantData){var i=n.generateConstantData();return{data:i.data,attributes:i.attributes,verticesPerEdge:i.verticesPerEdge}}return ch(n.segments,t,r)}function is(n){var a,e=Es(n),t=e.paths,r=e.extremities,i=e.layers,o=(a=n.antialias)!==null&&a!==void 0?a:!0,s=new Map,l=new Map,u=new Map,d=H(t),c;try{for(d.s();!(c=d.n()).done;){var h=c.value,f=H(r),g;try{for(f.s();!(g=f.n()).done;){var b=g.value,m=H(r),p;try{for(m.s();!(p=m.n()).done;){var v=p.value,y="".concat(h.name,":").concat(b.name,":").concat(v.name),T=gh(h,b,v);s.set(y,T.verticesPerEdge),l.set(y,T.data);var _=H(T.attributes),E;try{for(_.s();!(E=_.n()).done;){var A=E.value;u.has(A.name)||u.set(A.name,A)}}catch(V){_.e(V)}finally{_.f()}}}catch(V){m.e(V)}finally{m.f()}}}catch(V){f.e(V)}finally{f.f()}}}catch(V){d.e(V)}finally{d.f()}var R=Array.from(u.values()),S={};R.forEach(function(V,ee){S[V.name]=ee});var L=0,N="",C=H(s),I;try{for(C.s();!(I=C.n()).done;){var k=oe(I.value,2),z=k[0],B=k[1];B>L&&(L=B,N=z)}}catch(V){C.e(V)}finally{C.f()}var G=l.get(N)||[],x=N.split(":"),F=oe(x,1),U=F[0],O=t.find(function(V){return V.name===U}),D=[];O!=null&&O.generateConstantData?D=O.generateConstantData().attributes:D=[{name:"a_zone"},{name:"a_zoneT"},{name:"a_side"}];var j=G.map(function(V){var ee=new Array(R.length).fill(0);return D.forEach(function(Se,ce){var Q=S[Se.name];Q!==void 0&&ce<V.length&&(ee[Q]=V[ce])}),ee});return{vertexShader:hh(t,r,i,R),fragmentShader:fh(t,r,i,o),uniforms:rh(t,r,i),attributes:ph(),verticesPerEdge:L,constantData:j,constantAttributes:R,vertexCountsPerCombination:s,constantDataPerCombination:l}}function ph(n,a,e){return[{name:"a_edgeIndex",size:1,type:Bn},{name:"a_color",size:4,type:as,normalized:!0},{name:"a_id",size:4,type:as,normalized:!0},{name:"a_opacity",size:1,type:Bn}]}var vh=`#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`,mh=(function(){function n(a,e){re(this,n),w(this,"uniformLocations",{});var t=e.paths,r=e.extremities,i=e.layers,o=e.nodeShapes,s=e.nodeLayers;this.gl=a,this.hasAttributeData=qe([].concat(J(t),J(i))).floatsPerItem>0,this.hasNodeAttributeData=Object.keys(gn(o,s).offsets).length>0,this.vertexShader=Pr(a,dh(t,r,i,o,s)),this.fragmentShader=Fr(a,vh),this.program=Ir(a,[this.vertexShader,this.fragmentShader]);var l=new Set;this.customUniforms=[];for(var u=0,d=[].concat(J(t),J(r));u<d.length;u++){var c=d[u],h=H(c.uniforms),f;try{for(h.s();!(f=h.n()).done;){var g=f.value;l.has(g.name)||(l.add(g.name),this.customUniforms.push(g))}}catch(y){h.e(y)}finally{h.f()}}var b=["u_sizeRatio","u_correctionRatio","u_cameraAngle","u_minEdgeThickness","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode","u_frameTextureWidth","u_frameTextureHeight"].concat(J(this.customUniforms.map(function(y){return y.name}))),m=H(b),p;try{for(m.s();!(p=m.n()).done;){var v=p.value;this.uniformLocations[v]=a.getUniformLocation(this.program,v)}}catch(y){m.e(y)}finally{m.f()}this.vao=a.createVertexArray()}return ie(n,[{key:"run",value:function(e,t,r,i,o){if(r!==0){var s=this.gl,l=this.uniformLocations;s.useProgram(this.program),s.bindVertexArray(this.vao),l.u_sizeRatio&&s.uniform1f(l.u_sizeRatio,e.sizeRatio),l.u_correctionRatio&&s.uniform1f(l.u_correctionRatio,e.correctionRatio),l.u_cameraAngle&&s.uniform1f(l.u_cameraAngle,e.cameraAngle),l.u_minEdgeThickness&&s.uniform1f(l.u_minEdgeThickness,e.minEdgeThickness),l.u_nodeDataTexture&&s.uniform1i(l.u_nodeDataTexture,e.nodeDataTextureUnit),l.u_nodeDataTextureWidth&&s.uniform1i(l.u_nodeDataTextureWidth,e.nodeDataTextureWidth),l.u_edgeDataTexture&&s.uniform1i(l.u_edgeDataTexture,e.edgeDataTextureUnit),l.u_edgeDataTextureWidth&&s.uniform1i(l.u_edgeDataTextureWidth,e.edgeDataTextureWidth),l.u_frameTextureWidth&&s.uniform1f(l.u_frameTextureWidth,t.getTextureWidth()),l.u_frameTextureHeight&&s.uniform1f(l.u_frameTextureHeight,t.getTextureHeight()),this.hasAttributeData&&i&&(i.bind(Rt),l.u_edgeAttributeTexture&&s.uniform1i(l.u_edgeAttributeTexture,Rt),l.u_edgeAttributeTextureWidth&&s.uniform1i(l.u_edgeAttributeTextureWidth,i.getTextureWidth()),l.u_edgeAttributeTexelsPerEdge&&s.uniform1i(l.u_edgeAttributeTexelsPerEdge,i.getTexelsPerItem())),this.hasNodeAttributeData&&o&&(o.bind(St),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,St),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var u=H(this.customUniforms),d;try{for(u.s();!(d=u.n()).done;){var c=d.value;Or(s,this.uniformLocations[c.name],c)}}catch(h){u.e(h)}finally{u.f()}t.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,r),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var e=this.gl;e.deleteProgram(this.program),e.deleteShader(this.vertexShader),e.deleteShader(this.fragmentShader),e.deleteVertexArray(this.vao)}}])})();function Mn(n,a,e,t,r,i){if(n.length===1)return"".concat(t," ").concat(a,"(int pathId, ").concat(r,`) {
  return path_`).concat(n[0].name,"_").concat(e,"(").concat(i,`);
}`);var o=n.map(function(s,l){return"    case ".concat(l,": return path_").concat(s.name,"_").concat(e,"(").concat(i,");")}).join(`
`);return"".concat(t," ").concat(a,"(int pathId, ").concat(r,`) {
  switch (pathId) {
`).concat(o,`
    default: return path_`).concat(n[0].name,"_").concat(e,"(").concat(i,`);
  }
}`)}var bh=`
vec3 computeEdgeLabelBodyBounds(
  float tStart, float tEnd, float pathLength,
  float webGLThickness, float headLengthRatio, float tailLengthRatio
) {
  float visibleLength = pathLength * (tEnd - tStart);

  float headLength = headLengthRatio * webGLThickness;
  float tailLength = tailLengthRatio * webGLThickness;
  float totalNeededLength = headLength + tailLength;
  if (totalNeededLength > visibleLength && totalNeededLength > 0.0001) {
    float extremityScale = visibleLength / totalNeededLength;
    headLength *= extremityScale;
    tailLength *= extremityScale;
  }

  float bodyStartDist = tStart * pathLength + tailLength;
  float bodyEndDist = tEnd * pathLength - headLength;
  return vec3(bodyStartDist, bodyEndDist, max(bodyEndDist - bodyStartDist, 0.0));
}
`;function yh(n,a){var e=_e(n),t=_e(a);return`
float computeEdgeLabelAlpha(float bodyLength, float textWidthWebGL) {
  float ratio = textWidthWebGL > 0.0001 ? min(bodyLength / textWidthWebGL, 1.0) : 1.0;
  if (ratio < `.concat(e,`) return 0.0;
  if (ratio < `).concat(t,") return (ratio - ").concat(e,") / (").concat(t," - ").concat(e,`);
  return 1.0;
}
`)}var _h=`
float computeEdgeLabelScreenDir(int pathId, float t, vec2 source, vec2 target, mat3 matrix) {
  vec2 tangent = queryPathTangent(pathId, t, source, target);
  return (matrix * vec3(tangent, 0.0)).x < 0.0 ? -1.0 : 1.0;
}
`,xh=`
float computeEdgeLabelPerpOffset(
  float positionMode,
  float halfThickness, float marginWebGL, float halfTextHeight,
  float readingSign, float screenDir
) {
  float magnitude = halfThickness + marginWebGL + halfTextHeight;
  if (positionMode == 1.0) return magnitude * readingSign;
  if (positionMode == 2.0) return -magnitude * readingSign;
  if (positionMode == 3.0) return magnitude * screenDir;
  return 0.0;
}
`;function Rs(n){var a=n.paths,e=n.minVisibilityThreshold,t=n.fullVisibilityThreshold,r=a.some(function(s){return s.hasSharpCorners}),i=a.map(function(s){return"// --- Path: ".concat(s.name,` ---
`).concat(s.glsl,`

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(s.analyticalTangentGlsl||xs(s.name),`

// Auto-generated fallbacks for any missing path functions
`).concat(Ts(s.name,s.glsl),`

// Corner skip helpers (for paths with sharp corners like step/taxi)
`).concat(s.cornerSkipGlsl||"",`
`)}).join(`
`),o=r?`// Corner function selectors (only some paths have sharp corners)
vec2 queryGetCornerTs(int pathId, vec2 source, vec2 target) {
  switch (pathId) {
`.concat(a.map(function(s,l){return s.hasSharpCorners?"    case ".concat(l,": return path_").concat(s.name,"_getCornerTs(source, target);"):"    case ".concat(l,": return vec2(-1.0, -1.0); // No corners for ").concat(s.name)}).join(`
`),`
    default: return vec2(-1.0, -1.0);
  }
}

vec2 queryGetCornerConcavity(int pathId, vec2 source, vec2 target, float perpOffset) {
  switch (pathId) {
`).concat(a.map(function(s,l){return s.hasSharpCorners?"    case ".concat(l,": return path_").concat(s.name,"_getCornerConcavity(source, target, perpOffset);"):"    case ".concat(l,": return vec2(0.0, 0.0); // No corners for ").concat(s.name)}).join(`
`),`
    default: return vec2(0.0, 0.0);
  }
}`):"";return`
// ============================================================================
// Node data fetch (geometry texel) and per-edge clamp fetch (edge-frame texture)
// ============================================================================

`.concat(ht,`
`).concat(fn,`

// ============================================================================
// Path Functions (one block per path)
// ============================================================================

`).concat(i,`

// ============================================================================
// Path Query Selectors (dispatch by pathId)
// ============================================================================

`).concat(Mn(a,"queryPathPosition","position","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Mn(a,"queryPathTangent","tangent","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Mn(a,"queryPathNormal","normal","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Mn(a,"queryPathLength","length","float","vec2 source, vec2 target","source, target"),`

`).concat(Mn(a,"queryPathTAtDistance","t_at_distance","float","float dist, vec2 source, vec2 target","dist, source, target"),`

`).concat(o,`

// ============================================================================
// Shared helpers (body bounds, alpha ramp, screen direction, perpendicular offset)
// ============================================================================

`).concat(bh,`
`).concat(yh(e,t),`
`).concat(_h,`
`).concat(xh,`
`)}var Th=rt.fontSize,Eh=new Map,As=24,os=(As+1)*2;function Sh(n){var a=n.paths,e=n.fontSizeMode,t=n.headLengthRatio,r=n.tailLengthRatio,i=n.minVisibilityThreshold,o=n.fullVisibilityThreshold,s=n.keepUpright,l=e==="scaled",u=at(),d=qe([].concat(J(a),[u])),c=Vn(d),h=`#version 300 es

// Per-instance attributes
in float a_edgeIndex;
in float a_edgeAttrIndex;
in float a_baseFontSize;
in float a_totalTextWidth;
in float a_positionMode;
in float a_margin;
in float a_padding;
in vec4 a_color;
in vec4 a_id;

// Per-vertex (constant) attribute: strip vertex index
in float a_vertexIndex;

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;
uniform vec2 u_resolution;
uniform sampler2D u_nodeDataTexture;
uniform int u_nodeDataTextureWidth;
uniform sampler2D u_edgeDataTexture;
uniform int u_edgeDataTextureWidth;
uniform sampler2D u_edgeFrameTexture; // Per-edge clamp (tStart, tEnd, straightenFactor, pathLength)
uniform int u_edgeFrameTextureWidth;
`.concat(l?"uniform float u_zoomSizeRatio;":"",`

`).concat(c.uniformDeclarations,`

out vec4 v_color;
out vec4 v_id;
out float v_alphaModifier;

const float ATLAS_FONT_SIZE = `).concat(_e(Th),`;
const float HEAD_RATIO = `).concat(_e(t),`;
const float TAIL_RATIO = `).concat(_e(r),`;
const int RIBBON_SEGMENTS = `).concat(As,`;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(c.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(Rs({paths:a,minVisibilityThreshold:i,fullVisibilityThreshold:o}),`

void main() {
  int vIdx = int(a_vertexIndex);
  int pairIdx = vIdx / 2;
  int side = vIdx - pairIdx * 2; // 0 = left/bottom, 1 = right/top

  // --- Fetch edge data (2 texels per edge) ---
  int edgeIdx = int(a_edgeIndex);
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 e0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 e1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, e0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, e1, 0);

  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float thickness = edgeData0.z;
  int pathId = int(edgeData1.z);

  // --- Fetch path attributes (curvature, etc.) ---
  {
    int edgeIdx = int(a_edgeAttrIndex);
`).concat(c.fetchCode,`
`).concat(c.varyingAssignments,`
  }

  // --- Fetch node data: geometry (texel 0) + rotation flags (texel 1) ---
  vec4 srcN = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtN = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 source = srcN.xy;
  vec2 target = tgtN.xy;
  float sourceSize = srcN.z;
  float targetSize = tgtN.z;
  v_sourceNodeSize = sourceSize;
  v_targetNodeSize = targetSize;

  // --- Pixel-to-graph conversion (fixed font mode) ---
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float pixelToGraph = 2.0 / (matrixScaleX * u_resolution.x);

  float webGLThickness = thickness * u_correctionRatio / u_sizeRatio;

  // --- Body bounds (shared with edge label shader) ---
  vec4 edgeClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  vec3 bodyBounds = computeEdgeLabelBodyBounds(
    edgeClamp.x, edgeClamp.y, edgeClamp.w,
    webGLThickness, HEAD_RATIO, TAIL_RATIO
  );
  float bodyStartDist = bodyBounds.x;
  float bodyEndDist = bodyBounds.y;
  float bodyLength = bodyBounds.z;

  // --- Text dimensions ---
  float baseFontSize = a_baseFontSize;
  `).concat(l?`float fontScale = baseFontSize / ATLAS_FONT_SIZE * u_zoomSizeRatio;
  float textWidthWebGL = a_totalTextWidth * fontScale * u_correctionRatio / u_sizeRatio;
  float halfTextHeight = baseFontSize * 0.35 * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;
  float marginWebGL = a_margin * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;`:`float fontScale = baseFontSize / ATLAS_FONT_SIZE;
  float textWidthWebGL = a_totalTextWidth * fontScale * pixelToGraph;
  float halfTextHeight = baseFontSize * 0.35 * pixelToGraph;
  float marginWebGL = a_margin * pixelToGraph;`,`
  float paddingWebGL = a_padding * pixelToGraph;

  // --- Alpha modifier (shared with edge label shader) ---
  float alphaModifier = computeEdgeLabelAlpha(bodyLength, textWidthWebGL);
  if (alphaModifier <= 0.0 || textWidthWebGL <= 0.0) {
    gl_Position = vec4(2.0, 0.0, 0.0, 1.0);
    v_color = vec4(0.0);
    v_id = vec4(0.0);
    v_alphaModifier = 0.0;
    return;
  }

  // --- Perpendicular offset (shared with edge label shader) ---
  float bodyCenterDist = (bodyStartDist + bodyEndDist) * 0.5;
  float centerT = queryPathTAtDistance(pathId, bodyCenterDist, source, target);
  float screenDir = computeEdgeLabelScreenDir(pathId, centerT, source, target, u_matrix);
  float readingSign = `).concat(s?"screenDir":"1.0",`;
  float halfThickness = webGLThickness * 0.5;
  float perpOffset = computeEdgeLabelPerpOffset(
    a_positionMode, halfThickness, marginWebGL, halfTextHeight, readingSign, screenDir
  );

  // --- Ribbon span (clipped to body) ---
  float halfTextWebGL = textWidthWebGL * 0.5;
  float labelStartDist = max(bodyCenterDist - halfTextWebGL, bodyStartDist);
  float labelEndDist = min(bodyCenterDist + halfTextWebGL, bodyEndDist);

  // Sample centerline at this pair, then apply perpendicular offset.
  // The ribbon follows the centerline path (simple & robust); for curved edges
  // this closely matches the offset path the characters sit on.
  float u = float(pairIdx) / float(RIBBON_SEGMENTS);
  float arcDist = mix(labelStartDist, labelEndDist, u);
  float t = queryPathTAtDistance(pathId, arcDist, source, target);
  vec2 pos = queryPathPosition(pathId, t, source, target);
  vec2 tan = queryPathTangent(pathId, t, source, target);
  vec2 perp = vec2(-tan.y, tan.x);

  vec2 centerPos = pos + perp * perpOffset;

  float halfRibbon = halfTextHeight + paddingWebGL;
  float sideSign = side == 0 ? -1.0 : 1.0;
  vec2 ribbonPos = centerPos + perp * (sideSign * halfRibbon);

  vec3 clipPos = u_matrix * vec3(ribbonPos, 1.0);
  gl_Position = vec4(clipPos.xy, 0.0, 1.0);

  v_color = a_color;
  v_id = a_id;
  v_alphaModifier = alphaModifier;
}
`);return h}var Rh=`#version 300 es
precision highp float;

in vec4 v_color;
in vec4 v_id;
in float v_alphaModifier;

out vec4 fragColor;

void main() {
#ifdef PICKING_MODE
  if (v_alphaModifier <= 0.0) discard;
  fragColor = v_id;
#else
  float alpha = v_color.a * v_alphaModifier;
  if (alpha <= 0.0) discard;
  fragColor = vec4(v_color.rgb * alpha, alpha);
#endif
}
`;function Ah(n,a,e,t){var r=t.shaderConfig,i=r.paths,o=r.fontSizeMode;if(i.length===0)throw new Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");var s=at(),l=qe([].concat(J(i),[s])),u=Ma([].concat(J(i),[s]),l),d=Sh(r),c=(function(h){function f(g,b,m){var p;return re(this,f),p=me(this,f,[g,b,m]),w(p,"totalCount",0),w(p,"bufferCapacity",0),w(p,"edgeAttributeTexture",null),p.edgeAttributeTexture=new Oa(g,l),p.packedAttributeData=new Float32Array(l.floatsPerItem),p}return be(f,h),ie(f,[{key:"getDefinition",value:function(){for(var b=WebGL2RenderingContext,m=b.FLOAT,p=b.UNSIGNED_BYTE,v=b.TRIANGLE_STRIP,y=[],T=0;T<os;T++)y.push([T]);var _=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_resolution","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth"];return o==="scaled"&&_.push("u_zoomSizeRatio"),l.floatsPerItem>0&&_.push("u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"),{VERTICES:os,VERTEX_SHADER_SOURCE:d,FRAGMENT_SHADER_SOURCE:Rh,METHOD:v,UNIFORMS:_,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:m},{name:"a_edgeAttrIndex",size:1,type:m},{name:"a_baseFontSize",size:1,type:m},{name:"a_totalTextWidth",size:1,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_margin",size:1,type:m},{name:"a_padding",size:1,type:m},{name:"a_color",size:4,type:p,normalized:!0},{name:"a_id",size:4,type:p,normalized:!0}],CONSTANT_ATTRIBUTES:[{name:"a_vertexIndex",size:1,type:m}],CONSTANT_DATA:y}}},{key:"processEdgeLabelBackground",value:function(b,m,p){var v=0;if(this.edgeAttributeTexture&&l.floatsPerItem>0){v=this.edgeAttributeTexture.allocate(m);var y=this.packedAttributeData;Wa(u,p.edgeAttributes,y,"",Eh,0),this.edgeAttributeTexture.updateAllAttributes(m,y)}var T=this.floats,_=this.ints,E=b*this.STRIDE;T[E++]=p.edgeIndex,T[E++]=v,T[E++]=p.baseFontSize,T[E++]=p.totalTextWidth,T[E++]=p.positionMode,T[E++]=p.margin,T[E++]=p.padding,T[E++]=p.color,_[E++]=p.id}},{key:"setUniforms",value:function(b,m){var p=m.gl,v=m.uniformLocations;if(p.uniformMatrix3fv(v.u_matrix,!1,b.matrix),p.uniform1f(v.u_sizeRatio,b.sizeRatio),p.uniform1f(v.u_correctionRatio,b.correctionRatio),p.uniform1f(v.u_pixelRatio,b.pixelRatio),p.uniform1f(v.u_cameraAngle,b.cameraAngle),p.uniform2f(v.u_resolution,b.width,b.height),v.u_nodeDataTexture!==void 0&&p.uniform1i(v.u_nodeDataTexture,b.nodeDataTextureUnit),v.u_nodeDataTextureWidth!==void 0&&p.uniform1i(v.u_nodeDataTextureWidth,b.nodeDataTextureWidth),v.u_edgeDataTexture!==void 0&&p.uniform1i(v.u_edgeDataTexture,b.edgeDataTextureUnit),v.u_edgeDataTextureWidth!==void 0&&p.uniform1i(v.u_edgeDataTextureWidth,b.edgeDataTextureWidth),v.u_edgeFrameTexture!==void 0&&p.uniform1i(v.u_edgeFrameTexture,b.edgeFrameTextureUnit),v.u_edgeFrameTextureWidth!==void 0&&p.uniform1i(v.u_edgeFrameTextureWidth,b.edgeFrameTextureWidth),o==="scaled"&&v.u_zoomSizeRatio!==void 0){var y=this.renderer.getSetting("zoomToSizeRatioFunction");p.uniform1f(v.u_zoomSizeRatio,1/y(b.zoomRatio))}this.edgeAttributeTexture&&l.floatsPerItem>0&&v.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Rt),p.uniform1i(v.u_edgeAttributeTexture,Rt),p.uniform1i(v.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),p.uniform1i(v.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()))}},{key:"renderProgram",value:function(b,m){this.edgeAttributeTexture&&l.floatsPerItem>0&&this.edgeAttributeTexture.upload(),Ee(f,"renderProgram",this,3)([b,m])}},{key:"kill",value:function(){this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Ee(f,"kill",this,3)([])}},{key:"drawWebGL",value:function(b,m){var p=m.gl;this.totalCount!==0&&p.drawArraysInstanced(p.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(b){this.totalCount=b,b>this.bufferCapacity&&(this.bufferCapacity=Math.max(b,Math.ceil(this.bufferCapacity*1.5)||10),Ee(f,"reallocate",this,3)([this.bufferCapacity]))}}])})(Ot);return new c(n,a,e)}function ws(n){var a,e,t,r,i,o;return{paths:n.paths,headLengthRatio:(a=n.headLengthRatio)!==null&&a!==void 0?a:0,tailLengthRatio:(e=n.tailLengthRatio)!==null&&e!==void 0?e:0,fontSizeMode:(t=n.fontSizeMode)!==null&&t!==void 0?t:"fixed",minVisibilityThreshold:(r=n.minVisibilityThreshold)!==null&&r!==void 0?r:.7,fullVisibilityThreshold:(i=n.fullVisibilityThreshold)!==null&&i!==void 0?i:.8,keepUpright:(o=n.keepUpright)!==null&&o!==void 0?o:!0}}var wh=rt.fontSize,Dh=17/64;function Ch(n){var a=n.paths,e=n.hasBorder,t=e===void 0?!1:e,r=n.fontSizeMode,i=r===void 0?"fixed":r,o=n.minVisibilityThreshold,s=o===void 0?.5:o,l=n.fullVisibilityThreshold,u=l===void 0?.6:l,d=n.keepUpright,c=d===void 0?!0:d,h=i==="scaled",f=a.some(function(v){return v.hasSharpCorners}),g=at(),b=qe([].concat(J(a),[g])),m=Vn(b),p=`#version 300 es

// ============================================================================
// Attributes - Per Character (Instanced)
// ============================================================================

// Edge geometry: indices for texture lookup
// Edge data (source/target node indices, thickness, head/tail ratios) is fetched from edge data texture
// Edge path attributes (curvature, etc.) are fetched from edge attribute texture
in float a_edgeIndex;       // Index into edge data texture
in float a_edgeAttrIndex;   // Index into edge attribute texture (for curvature, etc.)
in float a_baseFontSize;    // Base font size in pixels (per-label)

// Character metrics (in glyph units = atlas font size pixels)
in vec4 a_charMetrics;      // (charTextOffset, charAdvance, totalTextWidth, positionMode)
in vec4 a_charDims;         // (charSize.x, charSize.y, charOffset.x, charOffset.y)

// Atlas texture coordinates
in vec4 a_texCoords;        // (x, y, width, height) in atlas pixels

// Label parameters
in vec2 a_labelParams;      // (margin, unused)

// Appearance
in vec4 a_color;            // Character color (RGBA, normalized)
`.concat(t?"in vec4 a_borderColor;      // Border color (RGBA, normalized)":"",`

// ============================================================================
// Attributes - Per Vertex (Constant)
// ============================================================================

in vec2 a_quadCorner;       // Quad corner: (0,0), (1,0), (0,1), (1,1)

// ============================================================================
// Uniforms
// ============================================================================

uniform mat3 u_matrix;
uniform float u_sizeRatio;
uniform float u_correctionRatio;
uniform float u_pixelRatio;
uniform float u_cameraAngle;    // Required by node shape SDFs
// u_sdfBufferPixels kept for ABI compatibility but unused in shader
uniform float u_sdfBufferPixels;
uniform vec2 u_resolution;
uniform vec2 u_atlasSize;
uniform sampler2D u_nodeDataTexture; // Shared texture with node position/size/shape data
uniform int u_nodeDataTextureWidth;  // Width of 2D node data texture for coordinate calculation
uniform sampler2D u_edgeDataTexture; // Shared texture with edge data
uniform int u_edgeDataTextureWidth;  // Width of 2D edge data texture for coordinate calculation
uniform sampler2D u_edgeFrameTexture; // Per-edge clamp (tStart, tEnd, straightenFactor, pathLength)
uniform int u_edgeFrameTextureWidth;
`).concat(h?"uniform float u_zoomSizeRatio;  // Zoom-based size ratio from zoomToSizeRatioFunction":"",`

// Edge path attribute texture uniforms (for curvature and other path attributes)
`).concat(m.uniformDeclarations,`

// ============================================================================
// Varyings
// ============================================================================

out vec2 v_texCoord;
out vec4 v_color;
`).concat(t?"out vec4 v_borderColor;":"",`
out float v_edgeFade;  // 0 = fully visible, 1 = fully faded (outside body)
out float v_alphaModifier;  // 0-1 based on label visibility ratio
out float v_fontScale;  // Ratio of rendered font size to atlas font size
`).concat(t?"out float v_positionMode;  // Position mode for conditional border (0=over needs border)":"",`

// ============================================================================
// Constants
// ============================================================================

const float bias = 255.0 / 254.0;
const float FADE_WIDTH_PIXELS = 15.0;  // Width of fade gradient in pixels
const float ATLAS_FONT_SIZE = `).concat(_e(wh),`;  // Base font size used in SDF atlas
const float VERTICAL_CENTER_RATIO = `).concat(_e(Dh),`;  // Baseline to visual center ratio

// ============================================================================
// Path Attribute Variables (set in main, used by path functions)
// ============================================================================
// Path attributes are fetched from the edge attribute texture and stored in
// variables with v_ prefix (e.g., v_curvature) for path functions to access.
`).concat(m.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables (set in main, used by some path functions like loops).
// These mirror the v_sourceNodeSize / v_targetNodeSize varyings in generator.ts,
// but are plain floats here since the label shader is vertex-only.
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(Rs({paths:a,minVisibilityThreshold:s,fullVisibilityThreshold:u}),`

// ============================================================================
// Main
// ============================================================================

void main() {
  // -------------------------------------------------------------------------
  // Fetch edge data from edge texture (2 texels per edge)
  // -------------------------------------------------------------------------
  // Texel 0: sourceNodeIndex, targetNodeIndex, thickness, reserved
  // Texel 1: headLengthRatio, tailLengthRatio, pathId, extremityIds
  int edgeIdx = int(a_edgeIndex);
  int texel0Idx = edgeIdx * 2;
  int texel1Idx = edgeIdx * 2 + 1;
  ivec2 edgeTexCoord0 = ivec2(texel0Idx % u_edgeDataTextureWidth, texel0Idx / u_edgeDataTextureWidth);
  ivec2 edgeTexCoord1 = ivec2(texel1Idx % u_edgeDataTextureWidth, texel1Idx / u_edgeDataTextureWidth);
  vec4 edgeData0 = texelFetch(u_edgeDataTexture, edgeTexCoord0, 0);
  vec4 edgeData1 = texelFetch(u_edgeDataTexture, edgeTexCoord1, 0);

  // Unpack edge data
  int srcIdx = int(edgeData0.x);
  int tgtIdx = int(edgeData0.y);
  float thickness = edgeData0.z;
  // edgeData0.w is reserved
  float headLengthRatio = edgeData1.x;
  float tailLengthRatio = edgeData1.y;
  int pathId = int(edgeData1.z);  // Path type for multi-path support
  float baseFontSize = a_baseFontSize;

  // -------------------------------------------------------------------------
  // Fetch path attributes from edge attribute texture
  // -------------------------------------------------------------------------
  // Note: The fetch code uses 'edgeIdx' variable, so we set it to the attribute texture index
  {
    int edgeIdx = int(a_edgeAttrIndex);  // Use attribute texture index for path attributes
`).concat(m.fetchCode,`
`).concat(m.varyingAssignments,`
  }

  // -------------------------------------------------------------------------
  // Fetch node data from node texture (geometry texel + rotation-flags texel)
  // -------------------------------------------------------------------------
  vec4 srcNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, srcIdx);
  vec4 tgtNodeData = readNodeData(u_nodeDataTexture, u_nodeDataTextureWidth, tgtIdx);

  vec2 source = srcNodeData.xy;
  vec2 target = tgtNodeData.xy;
  float sourceSize = srcNodeData.z;
  float targetSize = tgtNodeData.z;
  v_sourceNodeSize = sourceSize;
  v_targetNodeSize = targetSize;
  float charTextOffset = a_charMetrics.x;
  float charAdvance = a_charMetrics.y;
  float totalTextWidth = a_charMetrics.z;
  float positionMode = a_charMetrics.w;
  vec2 charSize = a_charDims.xy;
  vec2 charOffset = a_charDims.zw;
  float margin = a_labelParams.x;

  // -------------------------------------------------------------------------
  // Compute pixel-to-graph conversion (for fixed font size mode)
  // -------------------------------------------------------------------------
  // This converts screen pixels to graph units such that N pixels on screen
  // becomes N pixels regardless of zoom level.
  // matrixScaleX is how much the matrix scales graph units to clip space
  float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
  float pixelToGraph = 2.0 / (matrixScaleX * u_resolution.x);

  // -------------------------------------------------------------------------
  // Step 1: Convert thickness to WebGL units
  // -------------------------------------------------------------------------
  float webGLThickness = thickness * u_correctionRatio / u_sizeRatio;

  // -------------------------------------------------------------------------
  // Step 2: Compute body bounds (truncated at node boundaries + extremities)
  // -------------------------------------------------------------------------
  vec4 edgeClamp = readFrameTexel(u_edgeFrameTexture, u_edgeFrameTextureWidth, edgeIdx);
  vec3 bodyBounds = computeEdgeLabelBodyBounds(
    edgeClamp.x, edgeClamp.y, edgeClamp.w,
    webGLThickness, headLengthRatio, tailLengthRatio
  );
  float bodyStartDist = bodyBounds.x;
  float bodyEndDist = bodyBounds.y;
  float bodyLength = bodyBounds.z;

  // -------------------------------------------------------------------------
  // Step 3: Compute font scale and text dimensions
  // -------------------------------------------------------------------------
  // Font size modes:
  // - "fixed": Constant pixel size regardless of zoom, using pixelToGraph conversion
  // - "scaled": Scales with zoom using zoomToSizeRatioFunction
  `).concat(h?`// Scaled mode: font scales with zoom
  float fontScale = baseFontSize / ATLAS_FONT_SIZE * u_zoomSizeRatio;
  // Convert glyph-unit metrics to WebGL units (scales with zoom)
  float textWidthWebGL = totalTextWidth * fontScale * u_correctionRatio / u_sizeRatio;
  float charOffsetWebGL = charTextOffset * fontScale * u_correctionRatio / u_sizeRatio;
  float charAdvanceWebGL = charAdvance * fontScale * u_correctionRatio / u_sizeRatio;`:`// Fixed mode: font stays constant in screen pixels
  float fontScale = baseFontSize / ATLAS_FONT_SIZE;
  // Convert glyph-unit metrics to graph units using pixelToGraph (zoom-independent)
  float textWidthWebGL = totalTextWidth * fontScale * pixelToGraph;
  float charOffsetWebGL = charTextOffset * fontScale * pixelToGraph;
  float charAdvanceWebGL = charAdvance * fontScale * pixelToGraph;`,`

  // Font scale varying for fragment shader gamma scaling.
  // Ratio of rendered font size to atlas font size \u2014 used to tighten the
  // anti-aliasing band for large labels so they stay sharp.
  v_fontScale = fontScale;

  // -------------------------------------------------------------------------
  // Step 4: Alpha modifier from how much of the label fits in the body
  // -------------------------------------------------------------------------
  float alphaModifier = computeEdgeLabelAlpha(bodyLength, textWidthWebGL);

  // -------------------------------------------------------------------------
  // Step 5: Compute character center offset (truncation check moved to after curvature adjustment)
  // -------------------------------------------------------------------------
  // Body center in arc distance
  float bodyCenterDist = (bodyStartDist + bodyEndDist) * 0.5;

  float centerT = queryPathTAtDistance(pathId, bodyCenterDist, source, target);
  float screenDir = computeEdgeLabelScreenDir(pathId, centerT, source, target, u_matrix);

  // Reversed labels lay their characters out from target to source
  float readingSign = `).concat(c?"screenDir":"1.0",`;

  // Character center position relative to label center (on centerline, before curvature adjustment)
  float charCenterOffset = readingSign * (charOffsetWebGL + charAdvanceWebGL * 0.5 - textWidthWebGL * 0.5);

  // -------------------------------------------------------------------------
  // Step 6: Compute perpendicular offset based on position mode
  // -------------------------------------------------------------------------
  // Position modes: 0=over, 1=above, 2=below, 3=auto
  // Needed early for curvature-adaptive character spacing in Step 7
  float halfThickness = webGLThickness * 0.5;
  `).concat(h?`// Scaled mode: margin and text height scale with zoom (same factor as font)
  float marginWebGL = margin * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;
  float halfTextHeight = baseFontSize * 0.35 * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;`:`// Fixed mode: margin and text height stay constant in screen pixels
  float marginWebGL = margin * pixelToGraph;
  float halfTextHeight = baseFontSize * 0.35 * pixelToGraph;`,`
  float perpOffset = computeEdgeLabelPerpOffset(
    positionMode, halfThickness, marginWebGL, halfTextHeight, readingSign, screenDir
  );

  // -------------------------------------------------------------------------
  // Step 7: Position character on path using offset path traversal
  // -------------------------------------------------------------------------
  // For "over" mode (perpOffset = 0), use simple centerline placement
  // For above/below modes, walk along the offset path to find correct position
  float charT;

  if (perpOffset == 0.0) {
    // Simple case: place on centerline
    float charArcDist = bodyCenterDist + charCenterOffset;
    charT = queryPathTAtDistance(pathId, charArcDist, source, target);
  } else {
    // Offset path traversal: walk along the offset curve to find character position
    // This ensures even character spacing regardless of curvature

    `).concat(f?`// -----------------------------------------------------------------------
    // Corner skip setup for step/taxi edges with above/below labels
    // -----------------------------------------------------------------------
    // At concave corners (inner side of the bend), characters would bunch up
    // because the offset path has near-zero arc length. We detect corner
    // crossings during the offset path traversal and add skip distance.

    // Get corner t values and concavity
    vec2 cornerTs = queryGetCornerTs(pathId, source, target);
    vec2 concavity = queryGetCornerConcavity(pathId, source, target, perpOffset);

    // Skip distance in graph units, proportional to on-screen font size
    // For fixed mode: use pixelToGraph so gap stays constant regardless of zoom
    // For scaled mode: use the same conversion as text width
    `.concat(h?"float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;":"float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * pixelToGraph;",`

    // Corner t values for detecting crossings during traversal
    float corner1T = cornerTs.x;
    float corner2T = cornerTs.y;
    bool corner1IsConcave = concavity.x > 0.5;
    bool corner2IsConcave = concavity.y > 0.5;`):"",`

    // Target distance along offset path from center
    float targetOffsetDist = abs(charCenterOffset);

    // Handle center character (charCenterOffset \u2248 0) - no search needed
    if (targetOffsetDist < 0.0001) {
      charT = centerT;
    } else {
      vec2 centerPos = queryPathPosition(pathId, centerT, source, target);
      vec2 centerNormal = queryPathNormal(pathId, centerT, source, target);
      vec2 offsetCenter = centerPos + centerNormal * perpOffset;

      float searchDir = charCenterOffset > 0.0 ? 1.0 : -1.0;

      // Search bounds (t values for body start and end)
      float tBodyStart = queryPathTAtDistance(pathId, bodyStartDist, source, target);
      float tBodyEnd = queryPathTAtDistance(pathId, bodyEndDist, source, target);

      // Walk along offset path to find character position
      float accumDist = 0.0;
      vec2 prevOffsetPos = offsetCenter;
      float prevT = centerT;
      float foundT = centerT;

      // Search range depends on direction
      float tSearchEnd = searchDir > 0.0 ? tBodyEnd : tBodyStart;

      `).concat(f?`// Track which concave corners we've crossed to add skip distance
      bool crossedCorner1 = false;
      bool crossedCorner2 = false;
      float effectiveTargetDist = targetOffsetDist;`:"",`

      const int STEPS = 32;
      for (int i = 1; i <= STEPS; i++) {
        // Step along centerline t, from center toward target
        float stepT = centerT + searchDir * float(i) * abs(tSearchEnd - centerT) / float(STEPS);

        `).concat(f?`// Check for concave corner crossings and add skip distance
        // Corner 1 crossing check
        if (corner1IsConcave && !crossedCorner1) {
          bool crossingCorner1 = (searchDir > 0.0)
            ? (prevT < corner1T && stepT >= corner1T)
            : (prevT > corner1T && stepT <= corner1T);
          if (crossingCorner1) {
            crossedCorner1 = true;
            effectiveTargetDist += skipDistGraph;
          }
        }

        // Corner 2 crossing check
        if (corner2IsConcave && !crossedCorner2) {
          bool crossingCorner2 = (searchDir > 0.0)
            ? (prevT < corner2T && stepT >= corner2T)
            : (prevT > corner2T && stepT <= corner2T);
          if (crossingCorner2) {
            crossedCorner2 = true;
            effectiveTargetDist += skipDistGraph;
          }
        }`:"",`

        // Compute offset position at this t
        vec2 stepPos = queryPathPosition(pathId, stepT, source, target);
        vec2 stepNormal = queryPathNormal(pathId, stepT, source, target);
        vec2 offsetPos = stepPos + stepNormal * perpOffset;

        // Distance along offset path
        float segDist = length(offsetPos - prevOffsetPos);

        `).concat(f?`if (accumDist + segDist >= effectiveTargetDist) {
          // Interpolate within segment to find exact t
          float remaining = effectiveTargetDist - accumDist;
          float segT = remaining / max(segDist, 0.0001);
          foundT = mix(prevT, stepT, segT);
          break;
        }`:`if (accumDist + segDist >= targetOffsetDist) {
          // Interpolate within segment to find exact t
          float remaining = targetOffsetDist - accumDist;
          float segT = remaining / max(segDist, 0.0001);
          foundT = mix(prevT, stepT, segT);
          break;
        }`,`

        accumDist += segDist;
        prevOffsetPos = offsetPos;
        prevT = stepT;
        // Update foundT to last valid position in case loop exhausts without finding target
        foundT = stepT;
      }

      charT = foundT;
    }
  }

  // Get position and tangent at final character position
  vec2 pathPos = queryPathPosition(pathId, charT, source, target);
  vec2 tangent = queryPathTangent(pathId, charT, source, target);

  // Compute perpendicular direction (90 degrees from tangent)
  vec2 perpDir = vec2(-tangent.y, tangent.x);

  // Apply perpendicular offset to path position
  vec2 offsetPathPos = pathPos + perpDir * perpOffset;

  // -------------------------------------------------------------------------
  // Step 8: Build character quad
  // -------------------------------------------------------------------------
  // Character size in screen pixels
  vec2 charSizePixels = charSize * fontScale;

  // Character offset from origin to the atlas region's top-left corner.
  // bearingX/bearingY already include the SDF buffer.
  vec2 charOffsetPixels = charOffset * fontScale;

  // The character's local X offset from pathPos (which is at character center)
  float charLocalX = -charAdvance * 0.5 * fontScale;

  // Build quad position:
  // - Start at character origin (charLocalX on X axis, 0 on Y axis = baseline)
  // - Add bearing offset to get to atlas region corner
  // - Add quad corner * size to get vertex position
  vec2 quadPos;
  quadPos.x = charLocalX + charOffsetPixels.x + a_quadCorner.x * charSizePixels.x;
  // charOffset.y = -bearingY (negated), so -charOffsetPixels.y = bearingY * fontScale
  // (distance from baseline to atlas region top, positive = upward)
  // Quad corner (0,0) = bottom-left, (1,1) = top-right
  quadPos.y = -charOffsetPixels.y - charSizePixels.y * (1.0 - a_quadCorner.y);

  // Center vertically on the path by offsetting by half the visual text height
  // VERTICAL_CENTER_RATIO is the distance from baseline to visual center as a ratio of atlas font size
  float verticalCenterOffset = VERTICAL_CENTER_RATIO * ATLAS_FONT_SIZE * fontScale;
  quadPos.y -= verticalCenterOffset;

  // -------------------------------------------------------------------------
  // Step 9: Rotate quad to align with tangent
  // -------------------------------------------------------------------------
  // Rotation matrix from the reading direction
  // readingDir = (cos(angle), sin(angle)), so we can build rotation directly
  vec2 readingDir = tangent * readingSign;
  mat2 rotation = mat2(readingDir.x, readingDir.y, -readingDir.y, readingDir.x);

  // Convert pixel offset to WebGL units for rotation
  `).concat(h?"vec2 quadPosWebGL = quadPos * u_correctionRatio / u_sizeRatio; // Scaled mode":"vec2 quadPosWebGL = quadPos * pixelToGraph; // Fixed mode: use pixelToGraph for zoom-independent size",`

  // Rotate around character center on path
  vec2 rotatedOffset = rotation * quadPosWebGL;

  // Final position in graph space (using offset path position for above/below modes)
  vec2 worldPos = offsetPathPos + rotatedOffset;

  // -------------------------------------------------------------------------
  // Step 10: Transform to clip space
  // -------------------------------------------------------------------------
  vec3 clipPos = u_matrix * vec3(worldPos, 1.0);
  gl_Position = vec4(clipPos.xy, 0.0, 1.0);

  // -------------------------------------------------------------------------
  // Step 11: Texture coordinates
  // -------------------------------------------------------------------------
  // Flip Y for texture coordinates (texture Y goes down, quad Y goes up)
  vec2 texCorner = vec2(a_quadCorner.x, 1.0 - a_quadCorner.y);
  v_texCoord = (a_texCoords.xy + texCorner * a_texCoords.zw) / u_atlasSize;

  // -------------------------------------------------------------------------
  // Step 12: Pass color, border color, and alpha modifier
  // -------------------------------------------------------------------------
  v_color = a_color;
  v_color.a *= bias;
`).concat(t?`  v_borderColor = a_borderColor;
  v_borderColor.a *= bias;
  v_positionMode = positionMode;`:"",`
  v_alphaModifier = alphaModifier;

  // -------------------------------------------------------------------------
  // Step 13: Compute edge fade for soft truncation
  // -------------------------------------------------------------------------
  // Convert fade width from pixels to WebGL units
  `).concat(h?"float fadeWidthWebGL = FADE_WIDTH_PIXELS * u_correctionRatio / u_sizeRatio;":"float fadeWidthWebGL = FADE_WIDTH_PIXELS * pixelToGraph;",`

  // Compute the arc position of THIS VERTEX (not just character center)
  // The quad extends from charCenter - advance/2 to charCenter + advance/2
  // a_quadCorner.x is 0 for left edge, 1 for right edge
  float vertexLocalOffset = readingSign * (a_quadCorner.x - 0.5) * charAdvanceWebGL;
  float vertexArcOffset = charCenterOffset + vertexLocalOffset;

  // Compute distance from body edges (positive = inside body, negative = outside)
  float halfBody = bodyLength * 0.5;
  float distFromStart = vertexArcOffset + halfBody;  // Distance from body start edge
  float distFromEnd = halfBody - vertexArcOffset;    // Distance from body end edge
  float distFromEdge = min(distFromStart, distFromEnd);

  // Compute fade: 0 = fully visible (deep inside body), 1 = fully faded (at body edge)
  // Fade goes from 0 (at 2*fadeWidth inside) to 1 (at body edge)
  // This ensures text is fully transparent before reaching extremities
  v_edgeFade = 1.0 - smoothstep(0.0, fadeWidthWebGL * 2.0, distFromEdge);
}
`);return p}function Lh(){var n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},a=n.hasBorder,e=a===void 0?!1:a,t=`#version 300 es
precision highp float;

in vec2 v_texCoord;
in vec4 v_color;
`.concat(e?"in vec4 v_borderColor;":"",`
in float v_edgeFade;  // 0 = fully visible, 1 = fully faded
in float v_alphaModifier;  // 0-1 based on label visibility ratio
in float v_fontScale;  // Ratio of rendered font size to atlas font size
`).concat(e?"in float v_positionMode;  // Position mode (0=over, 1=above, 2=below, 3=auto)":"",`

uniform sampler2D u_atlas;
uniform float u_gamma;
uniform float u_sdfBuffer;
uniform float u_pixelRatio;
`).concat(e?"uniform float u_borderWidth;  // Border width in SDF units (normalized)":"",`

// Fragment output (single target - picking handled via separate pass)
out vec4 fragColor;

void main() {
  #ifdef PICKING_MODE
    // Edge labels are not pickable - discard all fragments in picking mode
    fragColor = vec4(0.0);
    discard;
  #else
  // SDF stores normalized distance: 0.5 = on edge, >0.5 = inside glyph
  float sdfValue = texture(u_atlas, v_texCoord).a;

  // Edge threshold accounting for SDF buffer padding
  float edge = 1.0 - u_sdfBuffer;

  // Scale gamma inversely with font scale so small labels get a wider AA band
  // (smoother) and large labels get a tighter band (sharper).
  float aaWidth = u_gamma / (u_pixelRatio * v_fontScale);

  // Apply edge fade for soft truncation at body boundaries
  // Also apply visibility-based alpha modifier for short edge labels
  float edgeAlpha = (1.0 - v_edgeFade) * v_alphaModifier;

`).concat(e?`  // Fill alpha: fully opaque inside the glyph
  float fillAlpha = smoothstep(edge - aaWidth, edge + aaWidth, sdfValue);

  // Only apply border for "over" position mode (v_positionMode == 0.0)
  // Labels positioned above/below/auto don't overlap the edge line and don't need borders
  if (v_positionMode < 0.5) {
    // Border rendering: compute alpha for both fill and border regions
    // Border extends from (edge - borderWidth) to edge
    float borderEdge = edge - u_borderWidth;

    // Border alpha: opaque in the border region (between borderEdge and edge)
    float borderAlpha = smoothstep(borderEdge - aaWidth, borderEdge + aaWidth, sdfValue);

    // Composite: fill on top of border
    // Border is visible where borderAlpha > 0 but fillAlpha < 1
    vec3 borderColorPremult = v_borderColor.rgb * v_borderColor.a * borderAlpha * edgeAlpha;
    vec3 fillColorPremult = v_color.rgb * v_color.a * fillAlpha * edgeAlpha;

    // Blend fill over border (fill replaces border where fill is opaque)
    float finalBorderAlpha = borderAlpha * (1.0 - fillAlpha);
    vec3 finalColor = fillColorPremult + v_borderColor.rgb * v_borderColor.a * finalBorderAlpha * edgeAlpha;
    float finalAlpha = (v_color.a * fillAlpha + v_borderColor.a * finalBorderAlpha) * edgeAlpha;

    fragColor = vec4(finalColor, finalAlpha);
  } else {
    // No border for above/below/auto positions - simple text rendering
    float finalAlpha = v_color.a * fillAlpha * edgeAlpha;
    fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);
  }`:`  // Smooth transition from transparent to opaque at glyph edge
  float alpha = smoothstep(edge - aaWidth, edge + aaWidth, sdfValue);

  // Premultiplied alpha output
  float finalAlpha = v_color.a * alpha * edgeAlpha;
  fragColor = vec4(v_color.rgb * finalAlpha, finalAlpha);`,`
  #endif
}
`);return t}function kh(n){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,e=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"fixed",t=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_sdfBufferPixels","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"];e==="scaled"&&t.push("u_zoomSizeRatio"),a&&t.push("u_borderWidth");var r=H(n),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=H(o.uniforms),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;t.includes(u.name)||t.push(u.name)}}catch(d){s.e(d)}finally{s.f()}}}catch(d){r.e(d)}finally{r.f()}return t}function Ph(n){var a=n.hasBorder,e=a===void 0?!1:a,t=n.fontSizeMode,r=t===void 0?"fixed":t;return{vertexShader:Ch(n),fragmentShader:Lh({hasBorder:e}),uniforms:kh(n.paths,e,r)}}var Fh=new Map;function Ih(n){switch(n){case"over":return 0;case"above":return 1;case"below":return 2;case"auto":return 3;default:return 0}}function Gh(n,a,e,t){var r=t.color,i=t.margin,o=t.textBorder,s=ws(t),l=s.paths,u=s.fontSizeMode,d=s.minVisibilityThreshold,c=s.fullVisibilityThreshold,h=s.keepUpright,f=!!o,g=Ph({paths:l,hasBorder:f,fontSizeMode:u,minVisibilityThreshold:d,fullVisibilityThreshold:c,keepUpright:h}),b=(function(m){function p(v,y,T){var _;re(this,p),_=me(this,p,[v,y,T]),w(_,"atlasTexture",null),w(_,"atlasNeedsUpdate",!1),w(_,"refreshTimeout",null),w(_,"labelGlyphCache",new Map),w(_,"edgeAttributeTexture",null);var E=at();if(_.attributeLayout=qe([].concat(J(l),[E])),_.attrDescriptors=Ma([].concat(J(l),[E]),_.attributeLayout),_.edgeAttributeTexture=new Oa(v,_.attributeLayout),_.packedAttributeData=new Float32Array(_.attributeLayout.floatsPerItem),_.atlasManager=new zt,_.gamma=.025,_.sdfBuffer=rt.cutoff,_.atlasTexture=v.createTexture(),!_.atlasTexture)throw new Error("EdgeLabelProgram: failed to create atlas texture");v.bindTexture(v.TEXTURE_2D,_.atlasTexture),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_WRAP_S,v.CLAMP_TO_EDGE),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_WRAP_T,v.CLAMP_TO_EDGE),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_MIN_FILTER,v.LINEAR),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_MAG_FILTER,v.LINEAR),v.bindTexture(v.TEXTURE_2D,null),_.atlasManager.on(zt.ATLAS_UPDATED_EVENT,function(){_.atlasNeedsUpdate=!0,_.refreshTimeout!==null&&clearTimeout(_.refreshTimeout),_.refreshTimeout=setTimeout(function(){_.refreshTimeout=null,_.renderer.refresh()},0)});var A={family:"sans-serif",weight:"normal",style:"normal"};return _.defaultFontKey=_.atlasManager.registerFont(A),_}return be(p,m),ie(p,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,T=y.FLOAT,_=y.UNSIGNED_BYTE,E=y.TRIANGLE_STRIP,A=new Set,R=[],S=H(l),L;try{for(S.s();!(L=S.n()).done;){var N=L.value,C=H(N.attributes),I;try{for(C.s();!(I=C.n()).done;){var k=I.value,z=k.name.startsWith("a_")?k.name:"a_".concat(k.name);A.has(z)||(A.add(z),R.push({name:z,size:k.size,type:k.type}))}}catch(B){C.e(B)}finally{C.f()}}}catch(B){S.e(B)}finally{S.f()}return{VERTICES:4,VERTEX_SHADER_SOURCE:g.vertexShader,FRAGMENT_SHADER_SOURCE:g.fragmentShader,METHOD:E,UNIFORMS:g.uniforms,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:T},{name:"a_edgeAttrIndex",size:1,type:T},{name:"a_baseFontSize",size:1,type:T},{name:"a_charMetrics",size:4,type:T},{name:"a_charDims",size:4,type:T},{name:"a_texCoords",size:4,type:T},{name:"a_labelParams",size:2,type:T},{name:"a_color",size:4,type:_,normalized:!0}].concat(J(f?[{name:"a_borderColor",size:4,type:_,normalized:!0}]:[]),J(R.filter(function(B){return!["a_curvature","curvature"].includes(B.name)}))),CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:T}],CONSTANT_DATA:[[0,0],[1,0],[0,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(y,T){if(T.hidden||!T.text){this.labelGlyphCache.delete(y);return}var _=T.text,E=T.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(_,E);var A=[],R=[],S=0,L=H(_),N;try{for(L.s();!(N=L.n()).done;){var C=N.value,I=C.codePointAt(0);if(I===void 0){A.push(void 0),R.push(S);continue}var k=this.atlasManager.getGlyph(I,E);A.push(k),R.push(S),k&&(S+=k.advance)}}catch(z){L.e(z)}finally{L.f()}this.labelGlyphCache.set(y,{glyphs:A,xOffsets:R,totalWidth:S})}},{key:"processCharacter",value:function(y,T,_,E){var A,R,S,L=this.floats,N=this.STRIDE,C=y*N,I=this.labelGlyphCache.get(T.parentKey);if(!I||!I.glyphs[E]){for(var k=0;k<N;k++)L[C+k]=0;return}var z=I.glyphs[E],B=I.xOffsets[E],G=p.labelColor,x=G&&ae(G)==="object"&&"color"in G&&G.color?G.color:T.color,F=He(x),U=C;L[U++]=T.edgeIndex,L[U++]=(A=(R=this.edgeAttributeTexture)===null||R===void 0?void 0:R.getIndex(T.parentKey))!==null&&A!==void 0?A:0,L[U++]=T.size,L[U++]=B,L[U++]=z.advance,L[U++]=I.totalWidth,L[U++]=Ih(T.position),L[U++]=z.atlasWidth,L[U++]=z.atlasHeight,L[U++]=z.bearingX,L[U++]=-z.bearingY,L[U++]=z.atlasX,L[U++]=z.atlasY,L[U++]=z.atlasWidth,L[U++]=z.atlasHeight;var O=(S=p.labelMargin)!==null&&S!==void 0?S:T.margin;if(L[U++]=O,L[U++]=0,L[U++]=F,f&&o){var D;typeof o.color=="string"?D=o.color:D=o.color.color||"#ffffff",L[U++]=He(D)}var j=new Set,V=H(l),ee;try{for(V.s();!(ee=V.n()).done;){var Se=ee.value,ce=H(Se.attributes),Q;try{for(ce.s();!(Q=ce.n()).done;){var Je=Q.value,we=Je.name.startsWith("a_")?Je.name.slice(2):Je.name;if(we!=="curvature"&&!j.has(we)){j.add(we);for(var Ct=0;Ct<Je.size;Ct++)L[U++]=0}}}catch(Ve){ce.e(Ve)}finally{ce.f()}}}catch(Ve){V.e(Ve)}finally{V.f()}}},{key:"processEdgeLabel",value:function(y,T,_){if(this.prepareLabelGlyphs(y,_),this.edgeAttributeTexture&&!_.hidden&&_.text){this.edgeAttributeTexture.allocate(y);var E=this.packedAttributeData;Wa(this.attrDescriptors,_.edgeAttributes,E,"",Fh,0),this.edgeAttributeTexture.updateAllAttributes(y,E)}return Ee(p,"processLabel",this,3)([y,T,_])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var y=this.normalProgram.gl,T=this.atlasManager.getTextures();if(T.length!==0){var _=T[0];y.bindTexture(y.TEXTURE_2D,this.atlasTexture),y.texImage2D(y.TEXTURE_2D,0,y.RGBA,_.width,_.height,0,y.RGBA,y.UNSIGNED_BYTE,_.data),y.bindTexture(y.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(y,T){var _=T.gl,E=T.uniformLocations,A=this.atlasManager.getTextures(),R=A.length>0?[A[0].width,A[0].height]:[1,1];if(_.uniformMatrix3fv(E.u_matrix,!1,y.matrix),_.uniform1f(E.u_sizeRatio,y.sizeRatio),_.uniform1f(E.u_correctionRatio,y.correctionRatio),_.uniform1f(E.u_pixelRatio,y.pixelRatio),_.uniform1f(E.u_cameraAngle,y.cameraAngle),_.uniform1f(E.u_sdfBufferPixels,rt.buffer),_.uniform2f(E.u_resolution,y.width,y.height),_.uniform2f(E.u_atlasSize,R[0],R[1]),_.uniform1f(E.u_gamma,this.gamma),_.uniform1f(E.u_sdfBuffer,this.sdfBuffer),_.activeTexture(_.TEXTURE0),_.bindTexture(_.TEXTURE_2D,this.atlasTexture),_.uniform1i(E.u_atlas,0),E.u_nodeDataTexture!==void 0&&_.uniform1i(E.u_nodeDataTexture,y.nodeDataTextureUnit),E.u_nodeDataTextureWidth!==void 0&&_.uniform1i(E.u_nodeDataTextureWidth,y.nodeDataTextureWidth),E.u_edgeDataTexture!==void 0&&_.uniform1i(E.u_edgeDataTexture,y.edgeDataTextureUnit),E.u_edgeDataTextureWidth!==void 0&&_.uniform1i(E.u_edgeDataTextureWidth,y.edgeDataTextureWidth),E.u_edgeFrameTexture!==void 0&&_.uniform1i(E.u_edgeFrameTexture,y.edgeFrameTextureUnit),E.u_edgeFrameTextureWidth!==void 0&&_.uniform1i(E.u_edgeFrameTextureWidth,y.edgeFrameTextureWidth),f&&o&&E.u_borderWidth!==void 0){var S=o.width/rt.buffer*this.sdfBuffer;_.uniform1f(E.u_borderWidth,S)}if(this.edgeAttributeTexture&&E.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Rt),_.uniform1i(E.u_edgeAttributeTexture,Rt),_.uniform1i(E.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),_.uniform1i(E.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())),u==="scaled"&&E.u_zoomSizeRatio!==void 0){var L=this.renderer.getSetting("zoomToSizeRatioFunction"),N=1/L(y.zoomRatio);_.uniform1f(E.u_zoomSizeRatio,N)}}},{key:"renderProgram",value:function(y,T){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),this.edgeAttributeTexture&&this.edgeAttributeTexture.upload(),Ee(p,"renderProgram",this,3)([y,T])}},{key:"registerFont",value:function(y){var T=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",_=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:y,weight:T,style:_})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"ensureGlyphsReady",value:function(y,T){var _=T||this.defaultFontKey,E=H(y),A;try{for(E.s();!(A=E.n()).done;){var R=A.value;this.atlasManager.ensureGlyphs(R,_)}}catch(S){E.e(S)}finally{E.f()}this.atlasManager.flush()}},{key:"measureLabelAtlasWidth",value:function(y,T){var _=T||this.defaultFontKey;this.atlasManager.ensureGlyphs(y,_),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var E=0,A=H(y),R;try{for(A.s();!(R=A.n()).done;){var S=R.value,L=S.codePointAt(0);if(L!==void 0){var N=this.atlasManager.getGlyph(L,_);N&&(E+=N.advance)}}}catch(C){A.e(C)}finally{A.f()}return E}},{key:"measureLabel",value:function(y,T,_){var E=this.measureLabelAtlasWidth(y,_),A=T/rt.fontSize;return{width:E*A,height:T,textHeight:T}}},{key:"kill",value:function(){var y=this.normalProgram.gl;this.refreshTimeout!==null&&(clearTimeout(this.refreshTimeout),this.refreshTimeout=null),this.atlasTexture&&(y.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),Ee(p,"kill",this,3)([])}}])})(bs);return w(b,"labelColor",r),w(b,"labelMargin",i),new b(n,a,e)}function zh(){var n=`
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;return{name:"none",glsl:n,length:0,widthFactor:1,margin:0,uniforms:[],attributes:[]}}function Ds(n,a,e,t,r,i,o){var s,l,u=Es(t),d=u.paths,c=u.layers,h=u.defaultHead,f=u.defaultTail,g=[zh()].concat(J(u.extremities)),b={},m={};d.forEach(function(C,I){return b[C.name]=I}),g.forEach(function(C,I){return m[C.name]=I});var p=(s=m[h])!==null&&s!==void 0?s:0,v=(l=m[f])!==null&&l!==void 0?l:0,y=null,T=qe([].concat(J(d),J(c))),_=(function(C){function I(k,z,B){var G;re(this,I),y||(y=is({paths:d,extremities:g,layers:c,antialias:r})),G=me(this,I,[k,z,B]),w(G,"layerLifecycles",new Map),w(G,"needsShaderRegeneration",!1),w(G,"edgeAttributeTexture",null),w(G,"layout",T),w(G,"attrDescriptors",[]),w(G,"lifecycleIndexOffset",d.length),G._pickingBuffer=z,G.edgeAttributeTexture=new Oa(k,G.layout),G.packedAttributeData=new Float32Array(G.layout.floatsPerItem),c.forEach(function(F,U){if(F.lifecycle){var O={gl:k,renderer:{refresh:function(){return B.refresh()}},getUniformLocation:function(j){return k.getUniformLocation(G.normalProgram.program,j)},requestShaderRegeneration:function(){G.needsShaderRegeneration=!0},requestRefresh:function(){B.refresh()}};G.layerLifecycles.set(U,F.lifecycle(O))}}),G.layerLifecycles.forEach(function(F){var U;return(U=F.init)===null||U===void 0?void 0:U.call(F)});var x=new Map;return G.layerLifecycles.forEach(function(F,U){F.getAttributeData&&x.set(d.length+U,F)}),G.attrDescriptors=Ma([].concat(J(d),J(c)),G.layout,x),G}return be(I,C),ie(I,[{key:"getAttributeTexture",value:function(){return this.edgeAttributeTexture}},{key:"resolveEdgeIds",value:function(z,B,G){var x=z,F=0,U=p,O=v,D=B?x.selfLoopPath:G&&x.parallelPath?x.parallelPath:x.path;D&&b[D]!==void 0&&(F=b[D]),x.head&&x.head!=="none"&&m[x.head]!==void 0&&(U=m[x.head]),x.tail&&x.tail!=="none"&&m[x.tail]!==void 0&&(O=m[x.tail]);var j=g[U],V=g[O];return{pathId:F,headId:U,tailId:O,headLengthRatio:Ke(j.length)?0:j.length,tailLengthRatio:Ke(V.length)?0:V.length}}},{key:"getDefinition",value:function(){var z=WebGL2RenderingContext,B=z.TRIANGLE_STRIP,G=B,x=y;return{VERTICES:x.verticesPerEdge,VERTEX_SHADER_SOURCE:x.vertexShader,FRAGMENT_SHADER_SOURCE:x.fragmentShader,METHOD:G,UNIFORMS:x.uniforms,ATTRIBUTES:x.attributes,CONSTANT_ATTRIBUTES:x.constantAttributes,CONSTANT_DATA:x.constantData}}},{key:"maybeRegenerateShaders",value:function(){var z=this;if(this.needsShaderRegeneration){this.needsShaderRegeneration=!1;var B=c.map(function(j,V){var ee=z.layerLifecycles.get(V);return ee!=null&&ee.regenerate?ee.regenerate():j});y=is({paths:d,extremities:g,layers:B,antialias:this.renderer.getSetting("antialiasEdges")});var G=this.normalProgram.gl,x=this.normalProgram,F=x.program,U=x.buffer,O=x.vertexShader,D=x.fragmentShader;G.deleteProgram(F),G.deleteBuffer(U),G.deleteShader(O),G.deleteShader(D),this.normalProgram=this.getProgramInfo("normal",G,y.vertexShader,y.fragmentShader,this._pickingBuffer)}}},{key:"process",value:function(z,B,G,x,F,U){var O=B*this.STRIDE;if(F.visibility==="hidden"||G.visibility==="hidden"||x.visibility==="hidden"){for(var D=O+this.STRIDE;O<D;O++)this.floats[O]=0;this.floats[B*this.STRIDE]=ps;return}this.processVisibleItem(rn(z),O,G,x,F,U)}},{key:"processVisibleItem",value:function(z,B,G,x,F,U){var O,D=this.floats,j=this.ints;D[B++]=U,D[B++]=He(F.color),j[B++]=z,D[B++]=(O=F.opacity)!==null&&O!==void 0?O:1;var V=this.packedAttributeData;Wa(this.attrDescriptors,F,V,F.color,this.layerLifecycles,this.lifecycleIndexOffset),this.edgeAttributeTexture.updateAllAttributesAtRow(U,V)}},{key:"setUniforms",value:function(z,B){var G=this,x=B.gl,F=B.uniformLocations;F.u_matrix&&x.uniformMatrix3fv(F.u_matrix,!1,z.matrix),F.u_sizeRatio&&x.uniform1f(F.u_sizeRatio,z.sizeRatio),F.u_correctionRatio&&x.uniform1f(F.u_correctionRatio,z.correctionRatio),F.u_zoomRatio&&x.uniform1f(F.u_zoomRatio,z.zoomRatio),F.u_pixelRatio&&x.uniform1f(F.u_pixelRatio,z.pixelRatio),F.u_cameraAngle&&x.uniform1f(F.u_cameraAngle,z.cameraAngle),F.u_feather&&x.uniform1f(F.u_feather,z.antiAliasingFeather),F.u_minEdgeThickness&&x.uniform1f(F.u_minEdgeThickness,z.minEdgeThickness),F.u_pickingPadding&&x.uniform1f(F.u_pickingPadding,z.edgePickingPadding),F.u_nodeDataTexture&&x.uniform1i(F.u_nodeDataTexture,z.nodeDataTextureUnit),F.u_nodeDataTextureWidth&&x.uniform1i(F.u_nodeDataTextureWidth,z.nodeDataTextureWidth),F.u_edgeDataTexture&&x.uniform1i(F.u_edgeDataTexture,z.edgeDataTextureUnit),F.u_edgeDataTextureWidth&&x.uniform1i(F.u_edgeDataTextureWidth,z.edgeDataTextureWidth),F.u_edgeFrameTexture&&x.uniform1i(F.u_edgeFrameTexture,z.edgeFrameTextureUnit),F.u_edgeFrameTextureWidth&&x.uniform1i(F.u_edgeFrameTextureWidth,z.edgeFrameTextureWidth),this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&(this.edgeAttributeTexture.bind(Rt),F.u_edgeAttributeTexture&&x.uniform1i(F.u_edgeAttributeTexture,Rt),F.u_edgeAttributeTextureWidth&&x.uniform1i(F.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),F.u_edgeAttributeTexelsPerEdge&&x.uniform1i(F.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()));var U=new Set;d.forEach(function(O){O.uniforms.forEach(function(D){U.has(D.name)||(U.add(D.name),G.setTypedUniform(D,B))})}),g.forEach(function(O){O.uniforms.forEach(function(D){U.has(D.name)||(U.add(D.name),G.setTypedUniform(D,B))})}),c.forEach(function(O){O.uniforms.forEach(function(D){U.has(D.name)||(U.add(D.name),G.setTypedUniform(D,B))})})}},{key:"render",value:function(z,B,G){this.maybeRegenerateShaders(),Ee(I,"render",this,3)([z,B,G])}},{key:"renderProgram",value:function(z,B){this.layerLifecycles.forEach(function(G){var x;return(x=G.beforeRender)===null||x===void 0?void 0:x.call(G)}),Ee(I,"renderProgram",this,3)([z,B])}},{key:"uploadAttributeTexture",value:function(){this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&this.edgeAttributeTexture.upload()}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(z){var B;return(B=z.kill)===null||B===void 0?void 0:B.call(z)}),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),Ee(I,"kill",this,3)([])}}])})(Ot),E=g[p],A=g[v],R=$({paths:d,headLengthRatio:Ke(E.length)?0:E.length,tailLengthRatio:Ke(A.length)?0:A.length},t.label),S=ws(R),L=function(){return{labelProgram:Gh(n,null,e,R),labelBackgroundProgram:Ah(n,a,e,{shaderConfig:S})}},N=new mh(n,{paths:d,extremities:g,layers:c,nodeShapes:i,nodeLayers:o});return{edgeProgram:new _(n,null,e),createLabelPrograms:L,framePass:N}}function Nh(n){return ae(n)==="object"&&"uniforms"in n&&Array.isArray(n.uniforms)}function Oh(n){return ae(n)==="object"&&"uniforms"in n&&"attributes"in n&&"glsl"in n}function Mh(n){return ae(n)==="object"&&"uniforms"in n&&"attributes"in n&&"segments"in n}function Wh(n){return ae(n)==="object"&&"uniforms"in n&&"attributes"in n&&"length"in n}function Bh(n){return ae(n)==="object"&&"uniforms"in n&&"attributes"in n&&"glsl"in n}function Uh(n){return ae(n)==="object"&&"glsl"in n&&"name"in n&&!("uniforms"in n)}function Hh(n){return ae(n)==="object"&&"glsl"in n&&"name"in n&&!("uniforms"in n)}function $h(n){return ae(n)==="object"&&"glsl"in n&&"name"in n&&!("uniforms"in n)}function qh(n){if(Nh(n))return n;if(Uh(n))return{name:n.name,glsl:n.glsl,inradiusFactor:n.inradiusFactor,uniforms:[]};throw new Error("Invalid node shape specification: ".concat(JSON.stringify(n)))}function Vh(n){if(Oh(n))return n;if(ko(n))return{name:n.name,glsl:n.glsl,uniforms:[],attributes:[]};throw new Error("Invalid node layer specification: ".concat(JSON.stringify(n)))}function jh(n){if(Mh(n))return n;if(Hh(n))return{name:n.name,glsl:n.glsl,segments:n.segments,uniforms:[],attributes:[]};throw new Error("Invalid edge path specification: ".concat(JSON.stringify(n)))}function Xh(n){if(Bh(n))return n;if(Po(n))return{name:n.name,glsl:n.glsl,uniforms:[],attributes:[]};throw new Error("Invalid edge layer specification: ".concat(JSON.stringify(n)))}function Yh(n){if(Wh(n))return n;if($h(n))return{name:n.name,glsl:n.glsl,length:n.length,widthFactor:n.widthFactor,margin:0,uniforms:[],attributes:[]};throw new Error("Invalid edge extremity specification: ".concat(JSON.stringify(n)))}function Cs(n){var a,e,t=(a=n?.shapes)!==null&&a!==void 0?a:zn.shapes,r=(e=n?.layers)!==null&&e!==void 0?e:zn.layers,i=t.map(qh),o=r.map(Vh);if(i.length===0)throw new Error("At least one node shape must be specified.");if(o.length===0)throw new Error("At least one node layer must be specified.");return{shapes:i,layers:o}}function Kh(n){var a,e,t,r=(a=n?.paths)!==null&&a!==void 0?a:on.paths,i=(e=n?.extremities)!==null&&e!==void 0?e:on.extremities,o=(t=n?.layers)!==null&&t!==void 0?t:on.layers,s=r.map(jh),l=i.map(Yh).filter(function(d){return d!==null}),u=o.map(Xh);if(s.length===0)throw new Error("At least one edge path must be specified.");if(u.length===0)throw new Error("At least one edge layer must be specified.");return{paths:s,extremities:l,layers:u}}function Ls(n,a){var e={},t=H(n),r;try{for(t.s();!(r=t.n()).done;){var i=r.value;i.variables&&Object.assign(e,i.variables)}}catch(o){t.e(o)}finally{t.f()}return Object.assign(e,a||{}),e}function ks(n,a,e,t,r){var i=Cs(t),o=i.shapes,s=i.layers,l=Ls(o,t?.variables),u=_s(n,a,e,{shapes:o,layers:s,label:t?.label,backdrop:t?.backdrop,labelAttachments:t?.labelAttachments},r);return $($({},u),{},{variables:l})}function Ps(n,a,e,t,r,i){var o=Kh(t),s=o.paths,l=o.extremities,u=o.layers,d=Cs(i),c=d.shapes,h=d.layers,f=Ls(s,t?.variables),g=Ds(n,a,e,{paths:s,extremities:l,layers:u,defaultHead:t?.defaultHead,defaultTail:t?.defaultTail,label:t?.label},r,c,h);return $($({},g),{},{variables:f,paths:s})}var Zh=2;function Fs(n,a,e){var t=arguments.length>3&&arguments[3]!==void 0?arguments[3]:Zh,r=a.canvas,i=r.width,o=r.height,s=e.x,l=e.y,u=e.rowHeight,d=e.maxRowWidth,c={},h=[],f=H(n),g;try{for(f.s();!(g=f.n()).done;){var b=g.value,m=b.width+t,p=b.height+t;if(m>i||p>o||s+m>i&&l+u+p>o){h.push(b);continue}s+m>i&&(d=Math.max(d,s),s=0,l+=u,u=p),b.draw(a,s,l),c[b.key]={x:s,y:l,width:b.width,height:b.height},s+=m,u=Math.max(u,p)}}catch(v){f.e(v)}finally{f.f()}return d=Math.max(d,s),{atlas:c,cursor:{x:s,y:l,rowHeight:u,maxRowWidth:d},remaining:h}}function Ge(n,a,e,t){var r=Object.defineProperty;try{r({},"",{})}catch{r=0}Ge=function(i,o,s,l){function u(d,c){Ge(i,d,function(h){return this._invoke(d,c,h)})}o?r?r(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(u("next",0),u("throw",1),u("return",2))},Ge(n,a,e,t)}function ze(){var n,a,e=typeof Symbol=="function"?Symbol:{},t=e.iterator||"@@iterator",r=e.toStringTag||"@@toStringTag";function i(f,g,b,m){var p=g&&g.prototype instanceof s?g:s,v=Object.create(p.prototype);return Ge(v,"_invoke",(function(y,T,_){var E,A,R,S=0,L=_||[],N=!1,C={p:0,n:0,v:n,a:I,f:I.bind(n,4),d:function(k,z){return E=k,A=0,R=n,C.n=z,o}};function I(k,z){for(A=k,R=z,a=0;!N&&S&&!B&&a<L.length;a++){var B,G=L[a],x=C.p,F=G[2];k>3?(B=F===z)&&(R=G[(A=G[4])?5:(A=3,3)],G[4]=G[5]=n):G[0]<=x&&((B=k<2&&x<G[1])?(A=0,C.v=z,C.n=G[1]):x<F&&(B=k<3||G[0]>z||z>F)&&(G[4]=k,G[5]=z,C.n=F,A=0))}if(B||k>1)return o;throw N=!0,z}return function(k,z,B){if(S>1)throw TypeError("Generator is already running");for(N&&z===1&&I(z,B),A=z,R=B;(a=A<2?n:R)||!N;){E||(A?A<3?(A>1&&(C.n=-1),I(A,R)):C.n=R:C.v=R);try{if(S=2,E){if(A||(k="next"),a=E[k]){if(!(a=a.call(E,R)))throw TypeError("iterator result is not an object");if(!a.done)return a;R=a.value,A<2&&(A=0)}else A===1&&(a=E.return)&&a.call(E),A<2&&(R=TypeError("The iterator does not provide a '"+k+"' method"),A=1);E=n}else if((a=(N=C.n<0)?R:y.call(T,C))!==o)break}catch(G){E=n,A=1,R=G}finally{S=1}}return{value:a,done:N}}})(f,b,m),!0),v}var o={};function s(){}function l(){}function u(){}a=Object.getPrototypeOf;var d=[][t]?a(a([][t]())):(Ge(a={},t,function(){return this}),a),c=u.prototype=s.prototype=Object.create(d);function h(f){return Object.setPrototypeOf?Object.setPrototypeOf(f,u):(f.__proto__=u,Ge(f,r,"GeneratorFunction")),f.prototype=Object.create(c),f}return l.prototype=u,Ge(c,"constructor",u),Ge(u,"constructor",l),l.displayName="GeneratorFunction",Ge(u,r,"GeneratorFunction"),Ge(c),Ge(c,r,"Generator"),Ge(c,t,function(){return this}),Ge(c,"toString",function(){return"[object Generator]"}),(ze=function(){return{w:i,m:h}})()}function Is(n,a,e,t,r,i,o){try{var s=n[i](o),l=s.value}catch(u){return void e(u)}s.done?a(l):Promise.resolve(l).then(t,r)}function vn(n){return function(){var a=this,e=arguments;return new Promise(function(t,r){var i=n.apply(a,e);function o(l){Is(i,t,r,o,s,"next",l)}function s(l){Is(i,t,r,o,s,"throw",l)}o(void 0)})}}var Ua=new Map,Gs=!1;function Qh(n){return new Promise(function(a,e){var t=new FileReader;t.onload=function(){return a(t.result)},t.onerror=e,t.readAsDataURL(n)})}function Jh(n){if(!Ua.has(n)){var a=fetch(n).then(function(e){return e.blob()}).then(Qh).catch(function(){return Ua.delete(n),null});Ua.set(n,a)}return Ua.get(n)}function ef(n){return Br.apply(this,arguments)}function Br(){return Br=vn(ze().m(function n(a){var e,t,r;return ze().w(function(i){for(;;)switch(i.n){case 0:return e=document.createElement("div"),e.innerHTML=a,t=Array.from(e.querySelectorAll("img[src]")),r=t.filter(function(o){return!o.getAttribute("src").startsWith("data:")}),i.n=1,Promise.all(r.map((function(){var o=vn(ze().m(function s(l){var u;return ze().w(function(d){for(;;)switch(d.n){case 0:return d.n=1,Jh(l.getAttribute("src"));case 1:u=d.v,u&&l.setAttribute("src",u);case 2:return d.a(2)}},s)}));return function(s){return o.apply(this,arguments)}})()));case 1:return i.a(2,e.innerHTML)}},n)})),Br.apply(this,arguments)}function zs(n){return Ur.apply(this,arguments)}function Ur(){return Ur=vn(ze().m(function n(a){var e,t,r,i,o,s,l,u,d,c,h,f,g,b=arguments;return ze().w(function(m){for(;;)switch(m.n){case 0:if(e=b.length>1&&b[1]!==void 0?b[1]:1,t=a instanceof SVGElement?new XMLSerializer().serializeToString(a):a,r=new DOMParser,i=r.parseFromString(t,"image/svg+xml"),o=i.querySelector("svg"),o){m.n=1;break}return m.a(2,null);case 1:if(s=parseFloat(o.getAttribute("width")||""),l=parseFloat(o.getAttribute("height")||""),(!(s>0)||!(l>0))&&(u=o.getAttribute("viewBox"),u&&(d=u.trim().split(/[\s,]+/),s=parseFloat(d[2]),l=parseFloat(d[3]))),!(!(s>0)||!(l>0))){m.n=2;break}return console.warn("Sigma: SVG label attachment has no parseable dimensions \u2014 skipped."),m.a(2,null);case 2:return c=Math.ceil(s*e),h=Math.ceil(l*e),f=new Blob([t],{type:"image/svg+xml"}),g=URL.createObjectURL(f),m.a(2,new Promise(function(p){var v=new Image;v.onload=function(){var y=document.createElement("canvas");y.width=c,y.height=h,y.getContext("2d").drawImage(v,0,0,c,h),URL.revokeObjectURL(g);try{y.getContext("2d").getImageData(0,0,1,1)}catch(T){if(T instanceof DOMException&&T.name==="SecurityError"){Gs||(Gs=!0,console.warn('Sigma: A label attachment was skipped because the rendered canvas is tainted. SVG with <foreignObject> (used by the "html" attachment type) is blocked in Chromium and Safari. Use type: "canvas" with Canvas 2D rendering instead.')),p(null);return}throw T}p(y)},v.onerror=function(){URL.revokeObjectURL(g),p(null)},v.src=g}))}},n)})),Ur.apply(this,arguments)}function tf(n,a){var e=document.createElement("div");e.style.cssText="position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content",e.innerHTML=(a?"<style>".concat(a,"</style>"):"")+n,document.body.appendChild(e);var t=e.getBoundingClientRect(),r=t.width,i=t.height;return document.body.removeChild(e),{width:Math.ceil(r),height:Math.ceil(i)}}function nf(n,a,e,t){return Hr.apply(this,arguments)}function Hr(){return Hr=vn(ze().m(function n(a,e,t,r){var i,o,s,l,u,d,c,h,f=arguments;return ze().w(function(g){for(;;)switch(g.n){case 0:return i=f.length>4&&f[4]!==void 0?f[4]:1,o=a instanceof HTMLElement?a.outerHTML:a,g.n=1,ef(o);case 1:return s=g.v,(t==null||r==null)&&(l=tf(s,e),t=t??l.width,r=r??l.height),u=Math.ceil(t*i),d=Math.ceil(r*i),c=e?"<style>".concat(e,"</style>"):"",h='<svg xmlns="http://www.w3.org/2000/svg" '+'width="'.concat(u,'" height="').concat(d,'" viewBox="0 0 ').concat(t," ").concat(r,'">')+'<foreignObject width="'.concat(t,'" height="').concat(r,'">')+'<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0">'.concat(c).concat(s,"</body>")+"</foreignObject></svg>",g.a(2,zs(h,1))}},n)})),Hr.apply(this,arguments)}function af(n){return $r.apply(this,arguments)}function $r(){return $r=vn(ze().m(function n(a){var e,t=arguments,r;return ze().w(function(i){for(;;)switch(i.n){case 0:e=t.length>1&&t[1]!==void 0?t[1]:1,r=a.type,i.n=r==="canvas"?1:r==="svg"?2:r==="html"?3:4;break;case 1:return i.a(2,a.canvas);case 2:return i.a(2,zs(a.svg,e));case 3:return i.a(2,nf(a.html,a.css,a.width,a.height,e));case 4:return i.a(2)}},n)})),$r.apply(this,arguments)}var pn=2048,Ns=(function(){function n(a,e,t){re(this,n),w(this,"cache",new Map),w(this,"pending",new Set),w(this,"atlas",{}),w(this,"glTexture",null),w(this,"dirty",!0),this.gl=a,this.renderers=e,this.scheduleRender=t,this.packCanvas=document.createElement("canvas"),this.packCanvas.width=pn,this.packCanvas.height=pn,this.packCtx=this.packCanvas.getContext("2d")}return ie(n,[{key:"renderAttachment",value:function(e,t,r){var i=this,o="".concat(e,":").concat(t);if(!(this.cache.has(o)||this.pending.has(o))){var s=this.renderers[t];if(s){var l=s(r);if(l){this.pending.add(o);var u=r.pixelRatio;Promise.resolve(l).then((function(){var d=vn(ze().m(function c(h){var f;return ze().w(function(g){for(;;)switch(g.n){case 0:if(i.pending.has(o)){g.n=1;break}return g.a(2);case 1:if(i.pending.delete(o),h){g.n=2;break}return g.a(2);case 2:return g.n=3,af(h,u);case 3:if(f=g.v,!(!f||f.width===0||f.height===0)){g.n=4;break}return g.a(2);case 4:i.cache.set(o,{image:f,width:f.width,height:f.height}),i.dirty=!0,i.scheduleRender();case 5:return g.a(2)}},c)}));return function(c){return d.apply(this,arguments)}})())}}}}},{key:"regenerateAtlas",value:function(){if(this.dirty){this.dirty=!1;var e=[];if(this.cache.forEach(function(u,d){e.push({key:d,width:u.width,height:u.height,draw:function(h,f,g){h.drawImage(u.image,f,g)}})}),e.length===0){this.atlas={},this.deleteGLTexture();return}var t={x:0,y:0,rowHeight:0,maxRowWidth:0};this.packCtx.clearRect(0,0,pn,pn);var r=Fs(e,this.packCtx,t),i=r.atlas,o=r.remaining;this.atlas=i,o.length>0&&console.warn("Sigma: ".concat(o.length," label attachment(s) could not fit in the ").concat(pn,"x").concat(pn," atlas and will not be rendered.")),this.deleteGLTexture();var s=this.gl,l=s.createTexture();s.activeTexture(s.TEXTURE0+qn),s.bindTexture(s.TEXTURE_2D,l),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.packCanvas),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.glTexture=l}}},{key:"bindTexture",value:function(e){if(this.glTexture){var t=this.gl;t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,this.glTexture)}}},{key:"getEntry",value:function(e,t){var r="".concat(e,":").concat(t);return this.atlas[r]||null}},{key:"invalidateNode",value:function(e){var t="".concat(e,":"),r=H(this.cache.keys()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;o.startsWith(t)&&(this.cache.delete(o),this.dirty=!0)}}catch(d){r.e(d)}finally{r.f()}var s=H(this.pending),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;u.startsWith(t)&&this.pending.delete(u)}}catch(d){s.e(d)}finally{s.f()}}},{key:"restore",value:function(){this.glTexture=null,this.dirty=!0}},{key:"clear",value:function(){this.cache.clear(),this.pending.clear(),this.atlas={},this.dirty=!0,this.deleteGLTexture()}},{key:"kill",value:function(){this.clear(),this.packCanvas=null,this.packCtx=null,this.gl=null}},{key:"deleteGLTexture",value:function(){this.glTexture&&(this.gl.deleteTexture(this.glTexture),this.glTexture=null)}}])})(),qr=(function(){function n(a){re(this,n),w(this,"buckets",new Map),w(this,"keyDepth",new Map);var e=H(a),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;this.buckets.set(r,new Set)}}catch(i){e.e(i)}finally{e.f()}}return ie(n,[{key:"has",value:function(e){return this.keyDepth.has(e)}},{key:"getBucket",value:function(e){return this.buckets.get(e)}},{key:"set",value:function(e,t){var r,i=this.keyDepth.get(e);if(i!==t){var o=this.buckets.get(t);if(!o)throw new Error('Sigma: "'.concat(t,'" is not a declared depth layer'));i!==void 0&&((r=this.buckets.get(i))===null||r===void 0||r.delete(e)),o.add(e),this.keyDepth.set(e,t)}}},{key:"remove",value:function(e){var t=this.keyDepth.get(e);t!==void 0&&(this.buckets.get(t).delete(e),this.keyDepth.delete(e))}},{key:"clearAll",value:function(){var e=H(this.buckets.values()),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;r.clear()}}catch(i){e.e(i)}finally{e.f()}this.keyDepth.clear()}},{key:"getSorted",value:function(e,t){var r=this.buckets.get(e);return!r||r.size===0?[]:J(r).sort(function(i,o){return t(i)-t(o)})}}])})(),Os=(function(n){function a(e,t){return re(this,a),me(this,a,[e,2,t])}return be(a,n),ie(a,[{key:"updateNode",value:function(t,r,i,o,s,l,u,d){var c=this.indexMap.get(t);if(c===void 0)throw new Error('Node "'.concat(t,'" not allocated in NodeDataTexture'));var h=xt(d),f=oe(h,4),g=f[0],b=f[1],m=f[2],p=f[3],v=c*2*4;this.data[v]=r,this.data[v+1]=i,this.data[v+2]=o,this.data[v+3]=s,this.data[v+4]=l,this.data[v+5]=u,this.data[v+6]=g*65536+b*256+m,this.data[v+7]=p/255,this.markDirty(c)}}])})(Na),rf=1024,of=1.5,sf=4096,Vr=(function(){function n(a,e){var t;if(re(this,n),w(this,"texture",null),w(this,"framebuffer",null),!a.getExtension("EXT_color_buffer_float"))throw new Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");this.gl=a,this.channels=e.channels,this.capacity=this.roundUpToPowerOfTwo((t=e.initialCapacity)!==null&&t!==void 0?t:rf);var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.create()}return ie(n,[{key:"roundUpToPowerOfTwo",value:function(e){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,e))))}},{key:"computeDimensions",value:function(e){var t=Math.min(e,sf),r=Math.ceil(e/t);return{width:t,height:r}}},{key:"create",value:function(){var e=this.gl,t=this.channels===1?e.R32F:e.RGBA32F,r=this.channels===1?e.RED:e.RGBA;if(this.texture=e.createTexture(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.texture),e.texImage2D(e.TEXTURE_2D,0,t,this.textureWidth,this.textureHeight,0,r,e.FLOAT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.framebuffer=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.framebuffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.texture,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("sigma: float framebuffer for frame-pass placement is incomplete.");e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,null)}},{key:"ensureCapacity",value:function(e){if(!(e<=this.capacity)){var t=this.gl;this.capacity=this.roundUpToPowerOfTwo(Math.ceil(e*of));var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.texture&&t.deleteTexture(this.texture),this.framebuffer&&t.deleteFramebuffer(this.framebuffer),this.create()}}},{key:"bindAsRenderTarget",value:function(){var e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,this.framebuffer),e.viewport(0,0,this.textureWidth,this.textureHeight)}},{key:"bind",value:function(e){var t=this.gl;t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"restore",value:function(){this.gl.getExtension("EXT_color_buffer_float"),this.create()}},{key:"kill",value:function(){var e=this.gl;this.texture&&(e.deleteTexture(this.texture),this.texture=null),this.framebuffer&&(e.deleteFramebuffer(this.framebuffer),this.framebuffer=null)}}])})(),Ms=(function(n){function a(e,t){return re(this,a),me(this,a,[e,2,t])}return be(a,n),ie(a,[{key:"updateEdge",value:function(t,r,i,o,s,l){var u=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,d=arguments.length>7&&arguments[7]!==void 0?arguments[7]:0,c=arguments.length>8&&arguments[8]!==void 0?arguments[8]:0,h=this.indexMap.get(t);if(h===void 0)throw new Error('Edge "'.concat(t,'" not allocated in EdgeDataTexture'));var f=h*this.TEXELS_PER_ITEM*4;this.data[f+0]=r,this.data[f+1]=i,this.data[f+2]=o,this.data[f+3]=0,this.data[f+4]=s,this.data[f+5]=l,this.data[f+6]=u,this.data[f+7]=(d&15)<<4|c&15,this.markDirty(h)}}])})(Na);var Cp=et(Xt()),Lp=et(en());function lf(n,a){if(n==null)return{};var e={};for(var t in n)if({}.hasOwnProperty.call(n,t)){if(a.indexOf(t)!==-1)continue;e[t]=n[t]}return e}function Ws(n,a){if(n==null)return{};var e,t,r=lf(n,a);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(n);for(t=0;t<i.length;t++)e=i[t],a.indexOf(e)===-1&&{}.propertyIsEnumerable.call(n,e)&&(r[e]=n[e])}return r}var uf=["factor"],df=["factor"],Bs=1.5,jr={x:.5,y:.5,angle:0,ratio:1},Us=(function(n){function a(){var e;re(this,a);for(var t=arguments.length,r=new Array(t),i=0;i<t;i++)r[i]=arguments[i];return e=me(this,a,[].concat(r)),w(e,"minRatio",null),w(e,"maxRatio",null),w(e,"enabled",!0),w(e,"enabledZooming",!0),w(e,"enabledPanning",!0),w(e,"enabledRotation",!0),w(e,"constrainState",null),w(e,"state",$({},jr)),w(e,"previousState",$({},jr)),w(e,"nextFrame",null),w(e,"currentAnimationFrom",null),w(e,"currentAnimationTo",null),w(e,"animationCallback",null),e}return be(a,n),ie(a,[{key:"x",get:function(){return this.state.x}},{key:"y",get:function(){return this.state.y}},{key:"angle",get:function(){return this.state.angle}},{key:"ratio",get:function(){return this.state.ratio}},{key:"getState",value:function(){return $({},this.state)}},{key:"getPreviousState",value:function(){return $({},this.previousState)}},{key:"getBoundedRatio",value:function(t){var r=t;return typeof this.minRatio=="number"&&(r=Math.max(r,this.minRatio)),typeof this.maxRatio=="number"&&(r=Math.min(r,this.maxRatio)),r}},{key:"validateState",value:function(t){var r=this.getState();return this.enabledPanning&&typeof t.x=="number"&&(r.x=t.x),this.enabledPanning&&typeof t.y=="number"&&(r.y=t.y),this.enabledZooming&&typeof t.ratio=="number"&&(r.ratio=this.getBoundedRatio(t.ratio)),this.enabledRotation&&typeof t.angle=="number"&&(r.angle=t.angle),this.constrainState?this.constrainState(r):r}},{key:"isAnimating",value:function(){return this.nextFrame!==null}},{key:"setState",value:function(t){if(!this.enabled)return this;var r=this.validateState(t);return jo(this.state,r)?this:(this.previousState=this.state,this.state=r,this.emit("updated",this.getState()),this)}},{key:"updateState",value:function(t){return this.setState(t(this.getState())),this}},{key:"animate",value:function(t,r){var i=this;return this.enabled?new Promise(function(o){return i.runAnimation(t,$($({},Yo),r),o)}):Promise.resolve()}},{key:"cancelAnimation",value:function(){return this.nextFrame!==null&&(cancelAnimationFrame(this.nextFrame),this.nextFrame=null),this.resolveAnimation(),this.emitAnimationEnd(!1),this}},{key:"zoomIn",value:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=t.factor,i=r===void 0?Bs:r,o=Ws(t,uf);return this.animate({ratio:this.ratio/i},o)}},{key:"zoomOut",value:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=t.factor,i=r===void 0?Bs:r,o=Ws(t,df);return this.animate({ratio:this.ratio*i},o)}},{key:"reset",value:function(t){return this.animate(jr,t)}},{key:"runAnimation",value:function(t,r,i){var o=this,s=xa(r.easing),l=Date.now(),u=this.getState(),d=this.validateState(t),c=function(){if(!o.enabled){o.cancelAnimation();return}var f=r.duration>0?(Date.now()-l)/r.duration:1;if(f>=1){o.nextFrame=null,o.setState(d),o.resolveAnimation(),o.emitAnimationEnd(!0);return}var g=s(f);o.setState({x:u.x+(d.x-u.x)*g,y:u.y+(d.y-u.y)*g,angle:u.angle+(d.angle-u.angle)*g,ratio:u.ratio+(d.ratio-u.ratio)*g}),o.nextFrame=requestAnimationFrame(c)};this.cancelAnimation(),this.currentAnimationFrom=u,this.currentAnimationTo=d,this.animationCallback=i,this.emit("animationStart",{from:u,to:d}),c()}},{key:"resolveAnimation",value:function(){var t=this.animationCallback;this.animationCallback=null,t&&t()}},{key:"emitAnimationEnd",value:function(t){var r=this.currentAnimationFrom,i=this.currentAnimationTo;!r||!i||(this.currentAnimationFrom=null,this.currentAnimationTo=null,this.emit("animationEnd",{from:r,to:i,completed:t}))}}],[{key:"from",value:function(t){var r=new a;return r.setState(t)}}])})(Sa);function Ne(n,a){var e=a.getBoundingClientRect();return{x:n.clientX-e.left,y:n.clientY-e.top}}function it(n,a){var e=$($({},Ne(n,a)),{},{sigmaDefaultPrevented:!1,preventSigmaDefault:function(){e.sigmaDefaultPrevented=!0},original:n});return e}function Mt(n){var a="x"in n?n:$($({},n.touches[0]||n.previousTouches[0]),{},{original:n.original,sigmaDefaultPrevented:n.sigmaDefaultPrevented,preventSigmaDefault:function(){n.sigmaDefaultPrevented=!0,a.sigmaDefaultPrevented=!0}});return a}function cf(n,a){var e=it(n,a);return e.delta=al(n),e}var hf=2;function $a(n){for(var a=[],e=0,t=Math.min(n.length,hf);e<t;e++)a.push(n[e]);return a}function jn(n,a,e){var t={touches:$a(n.touches).map(function(r){return Ne(r,e)}),previousTouches:a.map(function(r){return Ne(r,e)}),sigmaDefaultPrevented:!1,preventSigmaDefault:function(){t.sigmaDefaultPrevented=!0},original:n};return t}function al(n){if(typeof n.deltaY<"u")return n.deltaY*-3/360;if(typeof n.detail<"u")return n.detail/-9;throw new Error("Captor: could not extract delta from event.")}var rl=(function(n){function a(e,t){var r;return re(this,a),r=me(this,a),r.container=e,r.renderer=t,r}return be(a,n),ie(a)})(Sa),ff=["doubleClickTimeout","doubleClickZoomingDuration","doubleClickZoomingRatio","dragTimeout","draggedEventsTolerance","enableCameraMouseRotation","gestureTarget","inertiaDuration","inertiaRatio","zoomDuration","zoomingRatio"],gf=ff.reduce(function(n,a){return $($({},n),{},w({},a,wa[a]))},{});function Xn(n){return n instanceof PointerEvent&&n.pointerType==="touch"}var pf=(function(n){function a(e,t){var r;return re(this,a),r=me(this,a,[e,t]),w(r,"enabled",!0),w(r,"draggedEvents",0),w(r,"downStartTime",null),w(r,"lastMouseX",null),w(r,"lastMouseY",null),w(r,"isMouseDown",!1),w(r,"isMoving",!1),w(r,"isPanningStage",!1),w(r,"movingTimeout",null),w(r,"startCameraState",null),w(r,"clicks",0),w(r,"doubleClickTimeout",null),w(r,"isRightMouseDown",!1),w(r,"startRotationAngle",null),w(r,"startCameraAngle",null),w(r,"currentWheelDirection",0),w(r,"lastWheelAnimationId",0),w(r,"settings",gf),r.handleRightClick=r.handleRightClick.bind(r),r.handleDown=r.handleDown.bind(r),r.handleUp=r.handleUp.bind(r),r.handleMove=r.handleMove.bind(r),r.handleWheel=r.handleWheel.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleEnter=r.handleEnter.bind(r),e.addEventListener("contextmenu",r.handleRightClick,{capture:!1}),e.addEventListener("pointerdown",r.handleDown,{capture:!1}),e.addEventListener("wheel",r.handleWheel,{capture:!1,passive:!1}),e.addEventListener("pointerleave",r.handleLeave,{capture:!1}),e.addEventListener("pointerenter",r.handleEnter,{capture:!1}),document.addEventListener("pointermove",r.handleMove,{capture:!1}),document.addEventListener("pointerup",r.handleUp,{capture:!1}),r}return be(a,n),ie(a,[{key:"kill",value:function(){var t=this.container;t.removeEventListener("contextmenu",this.handleRightClick),t.removeEventListener("pointerdown",this.handleDown),t.removeEventListener("wheel",this.handleWheel),t.removeEventListener("pointerleave",this.handleLeave),t.removeEventListener("pointerenter",this.handleEnter),document.removeEventListener("pointermove",this.handleMove),document.removeEventListener("pointerup",this.handleUp)}},{key:"handleClick",value:function(t){var r=this;if(this.enabled){if(this.clicks++,this.clicks===2)return this.clicks=0,typeof this.doubleClickTimeout=="number"&&(clearTimeout(this.doubleClickTimeout),this.doubleClickTimeout=null),this.handleDoubleClick(t);setTimeout(function(){r.clicks=0,r.doubleClickTimeout=null},this.settings.doubleClickTimeout),this.draggedEvents<this.settings.draggedEventsTolerance&&this.emit("click",it(t,this.container))}}},{key:"handleRightClick",value:function(t){this.enabled&&(this.settings.enableCameraMouseRotation&&t.preventDefault(),this.emit("rightClick",it(t,this.container)))}},{key:"handleDoubleClick",value:function(t){if(this.enabled){t.preventDefault(),t.stopPropagation();var r=it(t,this.container);if(this.emit("doubleClick",r),!r.sigmaDefaultPrevented){var i=this.renderer.getCamera(),o=i.getBoundedRatio(i.getState().ratio/this.settings.doubleClickZoomingRatio);i.animate(this.renderer.getViewportZoomedState(Ne(t,this.container),o),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}}},{key:"handleDown",value:function(t){if(!(!this.enabled||Xn(t))){if(t.button===0){this.startCameraState=this.renderer.getCamera().getState();var r=Ne(t,this.container),i=r.x,o=r.y;this.lastMouseX=i,this.lastMouseY=o,this.draggedEvents=0,this.downStartTime=Date.now(),this.isMouseDown=!0}if(t.button===2&&this.settings.enableCameraMouseRotation){var s=Ne(t,this.container),l=s.x,u=s.y,d=this.container.offsetWidth/2,c=this.container.offsetHeight/2;this.startRotationAngle=Math.atan2(u-c,l-d),this.startCameraAngle=this.renderer.getCamera().getState().angle,this.isRightMouseDown=!0}this.emit("mousedown",it(t,this.container))}}},{key:"handleUp",value:function(t){var r=this;if(!(!this.enabled||Xn(t)||!this.isMouseDown&&!this.isRightMouseDown)){if(this.isRightMouseDown){this.isRightMouseDown=!1,this.startRotationAngle=null,this.startCameraAngle=null,this.emit("mouseup",it(t,this.container));return}var i=this.renderer.getCamera();this.isMouseDown=!1,this.isPanningStage&&(this.isPanningStage=!1,this.renderer._setPanning(!1)),typeof this.movingTimeout=="number"&&(clearTimeout(this.movingTimeout),this.movingTimeout=null);var o=Ne(t,this.container),s=o.x,l=o.y,u=i.getState(),d=i.getPreviousState();this.isMoving?i.animate({x:u.x+this.settings.inertiaRatio*(u.x-d.x),y:u.y+this.settings.inertiaRatio*(u.y-d.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"}):(this.lastMouseX!==s||this.lastMouseY!==l)&&i.setState({x:u.x,y:u.y}),this.isMoving=!1,setTimeout(function(){var c=r.draggedEvents>0;r.draggedEvents=0;var h=r.renderer.getSetting("hideEdgesOnMove")||r.renderer.getSetting("hideLabelsOnMove");c&&h&&r.renderer.refresh()},0),this.emit("mouseup",it(t,this.container)),(t.target===this.container||t.composedPath()[0]===this.container)&&this.handleClick(t)}}},{key:"handleMove",value:function(t){var r=this;if(!(!this.enabled||Xn(t))){var i=it(t,this.container);if(this.emit("mousemovebody",i),(t.target===this.container||t.composedPath()[0]===this.container)&&this.emit("mousemove",i),this.isMouseDown&&this.draggedEvents++,!i.sigmaDefaultPrevented){if(this.isMouseDown){this.isMoving=!0,typeof this.movingTimeout=="number"&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){r.movingTimeout=null,r.isMoving=!1},this.settings.dragTimeout);var o=this.renderer.getCamera(),s=Ne(t,this.container),l=s.x,u=s.y,d=this.renderer.viewportToFramedGraph({x:this.lastMouseX,y:this.lastMouseY}),c=this.renderer.viewportToFramedGraph({x:l,y:u}),h=d.x-c.x,f=d.y-c.y,g=o.getState(),b=g.x+h,m=g.y+f;this.isPanningStage||(this.isPanningStage=!0,this.renderer._setPanning(!0)),o.setState({x:b,y:m}),this.lastMouseX=l,this.lastMouseY=u,t.preventDefault(),t.stopPropagation()}if(this.isRightMouseDown){var p=Ne(t,this.container),v=p.x,y=p.y,T=this.container.offsetWidth/2,_=this.container.offsetHeight/2,E=Math.atan2(y-_,v-T),A=E-this.startRotationAngle,R=this.renderer.getCamera();R.setState({angle:this.startCameraAngle+A}),t.preventDefault(),t.stopPropagation()}}}}},{key:"handleLeave",value:function(t){Xn(t)||this.emit("mouseleave",it(t,this.container))}},{key:"handleEnter",value:function(t){Xn(t)||this.emit("mouseenter",it(t,this.container))}},{key:"handleWheel",value:function(t){var r=this,i=this.renderer.getCamera();if(!(!this.enabled||!i.enabledZooming)){var o=cf(t,this.container);if(this.emit("wheel",o),!o.sigmaDefaultPrevented){var s=this.settings.gestureTarget;if(s!=="page"){if(s==="shared"&&!t.ctrlKey&&!t.metaKey){this.renderer._showGestureHint("wheel");return}var l=al(t);if(l){t.preventDefault(),t.stopPropagation();var u=i.getState().ratio,d=l>0?1/this.settings.zoomingRatio:this.settings.zoomingRatio,c=i.getBoundedRatio(u*d),h=l>0?1:-1,f=Date.now();if(u!==c&&!(this.currentWheelDirection===h&&this.lastWheelTriggerTime&&f-this.lastWheelTriggerTime<this.settings.zoomDuration/5)){var g=++this.lastWheelAnimationId;i.animate(this.renderer.getViewportZoomedState(Ne(t,this.container),c),{easing:"quadraticOut",duration:this.settings.zoomDuration}).then(function(){r.lastWheelAnimationId===g&&(r.currentWheelDirection=0)}),this.currentWheelDirection=h,this.lastWheelTriggerTime=f}}}}}}},{key:"setSettings",value:function(t){this.settings=t}}])})(rl),vf=["dragTimeout","gestureTarget","inertiaDuration","inertiaRatio","doubleClickTimeout","doubleClickZoomingRatio","doubleClickZoomingDuration","tapMoveTolerance"],mf=vf.reduce(function(n,a){return $($({},n),{},w({},a,wa[a]))},{}),bf=(function(n){function a(e,t){var r;return re(this,a),r=me(this,a,[e,t]),w(r,"enabled",!0),w(r,"isMoving",!1),w(r,"hasMoved",!1),w(r,"isPanningStage",!1),w(r,"isZoomingStage",!1),w(r,"touchMode",0),w(r,"startTouchesPositions",[]),w(r,"lastTouches",[]),w(r,"lastTap",null),w(r,"settings",mf),r.handleStart=r.handleStart.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleMove=r.handleMove.bind(r),e.addEventListener("touchstart",r.handleStart,{capture:!1}),e.addEventListener("touchcancel",r.handleLeave,{capture:!1}),document.addEventListener("touchend",r.handleLeave,{capture:!1,passive:!1}),document.addEventListener("touchmove",r.handleMove,{capture:!1,passive:!1}),r}return be(a,n),ie(a,[{key:"kill",value:function(){var t=this.container;t.removeEventListener("touchstart",this.handleStart),t.removeEventListener("touchcancel",this.handleLeave),document.removeEventListener("touchend",this.handleLeave),document.removeEventListener("touchmove",this.handleMove)}},{key:"getDimensions",value:function(){return{width:this.container.offsetWidth,height:this.container.offsetHeight}}},{key:"doesCapture",value:function(t){var r=this.settings.gestureTarget;return r==="graph"?!0:r==="page"?!1:t>=2}},{key:"syncStageFlags",value:function(){var t=this.touchMode===1&&this.hasMoved,r=this.touchMode===2;t!==this.isPanningStage&&(this.isPanningStage=t,this.renderer._setPanning(t)),r!==this.isZoomingStage&&(this.isZoomingStage=r,this.renderer._setZooming(r))}},{key:"handleStart",value:function(t){var r=this;if(this.enabled){var i=$a(t.touches);if(this.touchMode=i.length,this.startCameraState=this.renderer.getCamera().getState(),this.startTouchesPositions=i.map(function(f){return Ne(f,r.container)}),this.touchMode===2){var o=oe(this.startTouchesPositions,2),s=o[0],l=s.x,u=s.y,d=o[1],c=d.x,h=d.y;this.startTouchesAngle=Math.atan2(h-u,c-l),this.startTouchesDistance=Math.sqrt(Math.pow(c-l,2)+Math.pow(h-u,2))}this.syncStageFlags(),this.emit("touchdown",jn(t,this.lastTouches,this.container)),this.lastTouches=i,this.lastTouchesPositions=this.startTouchesPositions,t.cancelable&&(this.doesCapture(t.touches.length)||this.renderer._hasNodeDrag())&&t.preventDefault()}}},{key:"handleLeave",value:function(t){if(!(!this.enabled||!this.startTouchesPositions.length)){switch(t.cancelable&&this.doesCapture(this.touchMode)&&t.preventDefault(),this.movingTimeout&&(this.isMoving=!1,clearTimeout(this.movingTimeout)),this.touchMode){case 2:if(t.touches.length===1){this.handleStart(t);break}case 1:if(this.isMoving){var r=this.renderer.getCamera(),i=r.getState(),o=r.getPreviousState();r.animate({x:i.x+this.settings.inertiaRatio*(i.x-o.x),y:i.y+this.settings.inertiaRatio*(i.y-o.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"})}this.hasMoved=!1,this.isMoving=!1,this.touchMode=0;break}if(this.syncStageFlags(),this.emit("touchup",jn(t,this.lastTouches,this.container)),!t.touches.length){var s=Ne(this.lastTouches[0],this.container),l=this.startTouchesPositions[0],u=Math.pow(s.x-l.x,2)+Math.pow(s.y-l.y,2);if(!t.touches.length&&u<Math.pow(this.settings.tapMoveTolerance,2))if(this.lastTap&&Date.now()-this.lastTap.time<this.settings.doubleClickTimeout){var d=jn(t,this.lastTouches,this.container);if(this.emit("doubletap",d),this.lastTap=null,!d.sigmaDefaultPrevented&&this.settings.gestureTarget!=="page"){var c=this.renderer.getCamera(),h=c.getBoundedRatio(c.getState().ratio/this.settings.doubleClickZoomingRatio);c.animate(this.renderer.getViewportZoomedState(s,h),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}else{var f=jn(t,this.lastTouches,this.container);this.emit("tap",f),this.lastTap={time:Date.now(),position:f.touches[0]||f.previousTouches[0]}}}this.lastTouches=$a(t.touches),this.startTouchesPositions=[]}}},{key:"handleMove",value:function(t){var r=this;if(!(!this.enabled||!this.startTouchesPositions.length)){var i=this.doesCapture(t.touches.length);i&&t.preventDefault();var o=$a(t.touches),s=o.map(function(D){return Ne(D,r.container)}),l=this.lastTouches;this.lastTouches=o,this.lastTouchesPositions=s;var u=jn(t,l,this.container);if(this.emit("touchmove",u),!u.sigmaDefaultPrevented&&(this.hasMoved||(this.hasMoved=s.some(function(D,j){var V=r.startTouchesPositions[j];return V&&(D.x!==V.x||D.y!==V.y)})),!!this.hasMoved)){if(!i){this.settings.gestureTarget==="shared"&&this.renderer._showGestureHint("touch");return}this.isMoving=!0,this.syncStageFlags(),this.movingTimeout&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){r.isMoving=!1},this.settings.dragTimeout);var d=this.renderer.getCamera(),c=this.startCameraState,h=this.renderer.getSetting("stagePadding");switch(this.touchMode){case 1:{var f=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0]),g=f.x,b=f.y,m=this.renderer.viewportToFramedGraph(s[0]),p=m.x,v=m.y;d.setState({x:c.x+g-p,y:c.y+b-v});break}case 2:{var y={x:.5,y:.5,angle:0,ratio:1},T=s[0],_=T.x,E=T.y,A=s[1],R=A.x,S=A.y,L=Math.atan2(S-E,R-_)-this.startTouchesAngle,N=Math.hypot(S-E,R-_)/this.startTouchesDistance,C=d.getBoundedRatio(c.ratio/N);y.ratio=C,y.angle=c.angle+L;var I=this.getDimensions(),k=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0],{cameraState:c}),z=Math.min(I.width,I.height)-2*h,B=z/I.width,G=z/I.height,x=C/z,F=_-z/2/B,U=E-z/2/G,O=dr({x:F,y:U},y.angle);F=O.x,U=O.y,y.x=k.x-F*x,y.y=k.y+U*x,d.setState(y);break}}}}}},{key:"setSettings",value:function(t){this.settings=t}}])})(rl),yf=(function(){function n(a,e,t,r){re(this,n),w(this,"pendingNode",null),w(this,"session",null),this.graph=a,this.viewportToGraph=e,this.setNodesState=t,this.emit=r}return ie(n,[{key:"start",value:function(e,t,r,i,o){var s=r(e),l=!1;if(this.emit("nodeDragStart",{node:e,allDraggedNodes:s,event:t,preventSigmaDefault:function(){l=!0}}),l)return!1;var u=new Map,d=H(s),c;try{for(d.s();!(c=d.n()).done;){var h=c.value;u.set(h,{x:this.graph.getNodeAttribute(h,i),y:this.graph.getNodeAttribute(h,o)})}}catch(f){d.e(f)}finally{d.f()}return this.session={node:e,allNodes:s,startPosition:this.viewportToGraph(t),startNodePositions:u,xAttr:i,yAttr:o},this.setNodesState(s,{isDragged:!0}),!0}},{key:"applyMove",value:function(e,t){var r=this.session,i=r.allNodes,o=r.startNodePositions,s=r.startPosition,l=r.xAttr,u=r.yAttr,d=this.viewportToGraph(e),c={x:d.x-s.x,y:d.y-s.y},h=H(i),f;try{for(h.s();!(f=h.n()).done;){var g=f.value,b=o.get(g);if(!(!b||!this.graph.hasNode(g))){var m={x:b.x+c.x,y:b.y+c.y};t?this.graph.mergeNodeAttributes(g,t(m,g)):(this.graph.setNodeAttribute(g,l,m.x),this.graph.setNodeAttribute(g,u,m.y))}}}catch(p){h.e(p)}finally{h.f()}}},{key:"end",value:function(){if(this.pendingNode=null,!this.session)return null;var e=this.session,t=e.node,r=e.allNodes;return this.setNodesState(r,{isDragged:!1}),this.session=null,{node:t,allNodes:r}}},{key:"removeNode",value:function(e){e===this.pendingNode&&(this.pendingNode=null),this.session&&(this.session.node===e?(this.setNodesState(this.session.allNodes,{isDragged:!1}),this.session=null):this.session.allNodes.includes(e)&&(this.session.allNodes=this.session.allNodes.filter(function(t){return t!==e}),this.session.startNodePositions.delete(e)))}},{key:"clear",value:function(){this.pendingNode=null,this.session=null}}])})();function Hs(n,a){return n<a?"".concat(n,"\0").concat(a):"".concat(a,"\0").concat(n)}var _f=(function(){function n(a,e){re(this,n),w(this,"groups",new Map),w(this,"edgeToGroupKey",new Map),this.graph=a,this.onGroupChanged=e}return ie(n,[{key:"getGroupKey",value:function(e){return Hs(this.graph.source(e),this.graph.target(e))}},{key:"sortGroup",value:function(e,t){var r=this,i=t.split("\0")[0];e.sort(function(o,s){var l=r.graph.source(o)===i||!r.graph.isDirected(o)?0:1,u=r.graph.source(s)===i||!r.graph.isDirected(s)?0:1;return l-u})}},{key:"register",value:function(e){var t=this.getGroupKey(e),r=this.groups.get(t);r||(r=[],this.groups.set(t,r)),r.includes(e)||r.push(e),this.edgeToGroupKey.set(e,t),r.length>1&&this.sortGroup(r,t),this.onGroupChanged(r,r.length)}},{key:"unregister",value:function(e){var t=this.edgeToGroupKey.get(e);if(t){this.edgeToGroupKey.delete(e);var r=this.groups.get(t);if(r){var i=r.indexOf(e);i!==-1&&r.splice(i,1),r.length===0?this.groups.delete(t):this.onGroupChanged(r,r.length)}}}},{key:"getGroup",value:function(e){var t,r=this.edgeToGroupKey.get(e);return r?(t=this.groups.get(r))!==null&&t!==void 0?t:[]:[]}},{key:"getSiblings",value:function(e){return this.getGroup(e).filter(function(t){return t!==e})}},{key:"rebuild",value:function(){var e=this;this.groups.clear(),this.edgeToGroupKey.clear(),this.graph.forEachEdge(function(l,u,d,c){var h=Hs(d,c),f=e.groups.get(h);f||(f=[],e.groups.set(h,f)),f.push(l),e.edgeToGroupKey.set(l,h)});var t=H(this.groups),r;try{for(t.s();!(r=t.n()).done;){var i=oe(r.value,2),o=i[0],s=i[1];s.length>1&&this.sortGroup(s,o),this.onGroupChanged(s,s.length)}}catch(l){t.e(l)}finally{t.f()}}},{key:"clear",value:function(){this.groups.clear(),this.edgeToGroupKey.clear()}}])})();function $s(n,a){var e;if(n===!1||n==="extend"||n==="separate")return n;var t=n[a];return t!==void 0?t:(e=n.default)!==null&&e!==void 0?e:!1}function qs(n){return n===!1?!1:n==="extend"||n==="separate"?!0:Object.values(n).some(function(a){return a==="extend"||a==="separate"})}function Vs(n){return n==="separate"?!0:n===!1||n==="extend"?!1:n.default==="separate"?!0:Object.values(n).includes("separate")}var Ce={node:{parent:null,eventSuffix:"Node",payloadKey:"node",isEnabled:function(){return!0},writesPickingThisFrame:function(){return!0},setHover:function(a,e,t){return a.setNodeState(e,{isHovered:t})},getCursor:function(a,e){var t;return(t=a.nodeDataCache[e])===null||t===void 0?void 0:t.cursor},isHitValid:function(a,e){var t;return((t=a.nodeDataCache[e])===null||t===void 0?void 0:t.visibility)!=="hidden"}},edge:{parent:null,eventSuffix:"Edge",payloadKey:"edge",isEnabled:function(a){return!!a.settings.enableEdgeEvents},writesPickingThisFrame:function(a){return!!a.settings.enableEdgeEvents},setHover:function(a,e,t){return a.setEdgeState(e,{isHovered:t})},getCursor:function(a,e){var t;return(t=a.edgeDataCache[e])===null||t===void 0?void 0:t.cursor}},nodeLabel:{parent:"node",eventSuffix:"NodeLabel",payloadKey:"node",isEnabled:function(a){return Vs(a.settings.nodeLabelEvents)},writesPickingThisFrame:function(a){return qs(a.settings.nodeLabelEvents)},setHover:function(a,e,t){return a.setNodeState(e,{isLabelHovered:t})},getCursor:function(a,e){var t;return(t=a.nodeDataCache[e])===null||t===void 0?void 0:t.labelCursor},resolveForVerb:function(a,e,t){var r=$s(t.settings.nodeLabelEvents,e);return r===!1?null:r==="extend"?{kind:"node",key:a.key}:a}},edgeLabel:{parent:"edge",eventSuffix:"EdgeLabel",payloadKey:"edge",isEnabled:function(a){return Vs(a.settings.edgeLabelEvents)},writesPickingThisFrame:function(a){return qs(a.settings.edgeLabelEvents)},setHover:function(a,e,t){return a.setEdgeState(e,{isLabelHovered:t})},getCursor:function(a,e){var t;return(t=a.edgeDataCache[e])===null||t===void 0?void 0:t.labelCursor},resolveForVerb:function(a,e,t){var r=$s(t.settings.edgeLabelEvents,e);return r===!1?null:r==="extend"?{kind:"edge",key:a.key}:a}}},Ut=["node","edge","nodeLabel","edgeLabel"];function xf(){return{lookup:[null],idsByKind:{node:new Map,edge:new Map,nodeLabel:new Map,edgeLabel:new Map},nextId:1}}function Bt(n,a,e){var t;return(t=n.idsByKind[a].get(e))!==null&&t!==void 0?t:0}function Xr(n,a){var e=H(Ut),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;if(r===a||Ce[r].parent===a){var i=H(n.idsByKind[r].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;n.lookup[s]=null}}catch(h){i.e(h)}finally{i.f()}n.idsByKind[r]=new Map}}}catch(h){e.e(h)}finally{e.f()}var l=1,u=H(Ut),d;try{for(u.s();!(d=u.n()).done;){var c=d.value;if(c===a)break;l+=n.idsByKind[c].size}}catch(h){u.e(h)}finally{u.f()}n.nextId=l}function js(n,a,e){var t=n.nextId++;return n.idsByKind[a].set(e,t),n.lookup[t]={kind:a,key:e},t}function Tf(n,a){var e=H(Ut),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;if(Ce[r].parent!==null){var i=H(n.idsByKind[r].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;n.lookup[s]=null}}catch(_){i.e(_)}finally{i.f()}n.idsByKind[r]=new Map}}}catch(_){e.e(_)}finally{e.f()}n.nextId=1;var l=H(Ut),u;try{for(l.s();!(u=l.n()).done;){var d=u.value;if(Ce[d].parent===null){var c=H(n.idsByKind[d].values()),h;try{for(c.s();!(h=c.n()).done;){var f=h.value;f>=n.nextId&&(n.nextId=f+1)}}catch(_){c.e(_)}finally{c.f()}}}}catch(_){l.e(_)}finally{l.f()}var g=H(Ut),b;try{for(g.s();!(b=g.n()).done;){var m=b.value,p=Ce[m];if(!(p.parent===null||!p.isEnabled(a))){var v=H(n.idsByKind[p.parent].keys()),y;try{for(v.s();!(y=v.n()).done;){var T=y.value;n.idsByKind[m].set(T,n.nextId),n.lookup[n.nextId]={kind:m,key:T},n.nextId++}}catch(_){v.e(_)}finally{v.f()}}}}catch(_){g.e(_)}finally{g.f()}}function Ef(n,a){var e=H(Ut),t;try{for(e.s();!(t=e.n()).done;){var r=t.value,i=n[r],o=a[r];if(i!==o){if(i.size!==o.size)return!1;var s=H(i),l;try{for(s.s();!(l=s.n()).done;){var u=oe(l.value,2),d=u[0],c=u[1];if(o.get(d)!==c)return!1}}catch(h){s.e(h)}finally{s.f()}}}}catch(h){e.e(h)}finally{e.f()}return!0}function Xs(n,a,e){Ce[a.kind].setHover(n,a.key,e)}function Sf(n,a){return Ce[a.kind].getCursor(n,a.key)}function Yn(n,a){return"".concat(a).concat(Ce[n].eventSuffix)}function Kn(n,a){return $($({},a),{},w({},Ce[n.kind].payloadKey,n.key))}function Rf(n,a,e){var t=Ce[a.kind].resolveForVerb;return t?t(a,e,n):a}function Af(n,a){var e=Ce[a.kind].isHitValid;return e?e(n,a.key):!0}function Yr(n){return Ut.filter(function(a){return a===n||Ce[a].parent===n})}function il(n,a,e){return a&&(a=Rf(n,a,e)),a&&!Af(n,a)&&(a=null),a}function Kr(n,a,e){var t=e==="wheel"?n.stateManager.hovered:n.getHitAtPosition(a);return il(n,t,e)}function wf(n,a){return!n||!a?n===a:n.kind===a.kind&&n.key===a.key}function ol(n,a,e){var t={event:e,preventSigmaDefault:function(){return e.preventSigmaDefault()}},r=n.dragManager.session,i=r?{kind:"node",key:r.node}:il(n,a,"enter"),o=n.stateManager,s=o.hovered;wf(s,i)||(s&&(Xs(n,s,!1),n.emit(Yn(s.kind,"leave"),Kn(s,t))),o.setHovered(i),i&&(Xs(n,i,!0),n.emit(Yn(i.kind,"enter"),Kn(i,t))),n.updateContainerCursor())}function Df(n,a,e,t){t.handleResize=function(){return n.scheduleRefresh()},window.addEventListener("resize",t.handleResize),t.handleMove=function(i){n.hoverResolver.pointerMoved(Mt(i))},t.handleMoveBody=function(i){var o=Mt(i),s=n.dragManager;if(s.pendingNode&&!s.session){var l=n.nodeStyleAnalysis,u=l.xAttribute,d=l.yAttribute,c=n.settings;s.start(s.pendingNode,o,c.getDraggedNodes,u||"x",d||"y"),s.pendingNode=null}s.session&&(s.applyMove(o,n.settings.dragPositionToAttributes),n.emit("nodeDrag",{node:s.session.node,allDraggedNodes:s.session.allNodes,event:o}),o.preventSigmaDefault()),n.emit("moveBody",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})},t.handleLeave=function(i){var o=Mt(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}};n.hoverResolver.pointerLeft(),ol(n,null,o),n.emit("leaveStage",s)},t.handleEnter=function(i){var o=Mt(i);n.emit("enterStage",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})};var r=function(o){return function(s){var l=Mt(s),u={event:l,preventSigmaDefault:function(){return l.preventSigmaDefault()}},d=Kr(n,l,o);if(d){n.emit(Yn(d.kind,o),Kn(d,u));return}n.emit("".concat(o,"Stage"),u)}};t.handleClick=r("click"),t.handleRightClick=r("rightClick"),t.handleDoubleClick=r("doubleClick"),t.handleWheel=r("wheel"),t.handleDown=function(i){var o=Mt(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=Kr(n,o,"down");if(l){l.kind==="node"&&n.settings.enableNodeDrag&&(n.dragManager.pendingNode=l.key),n.emit(Yn(l.kind,"down"),Kn(l,s));return}n.emit("downStage",s)},t.handleUp=function(i){var o=Mt(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=n.dragManager.end();l&&n.emit("nodeDragEnd",$({node:l.node,allDraggedNodes:l.allNodes},s));var u=Kr(n,o,"up");if(u){n.emit(Yn(u.kind,"up"),Kn(u,s));return}n.emit("upStage",s)},a.on("mousemove",t.handleMove),a.on("mousemovebody",t.handleMoveBody),a.on("click",t.handleClick),a.on("rightClick",t.handleRightClick),a.on("doubleClick",t.handleDoubleClick),a.on("wheel",t.handleWheel),a.on("mousedown",t.handleDown),a.on("mouseup",t.handleUp),a.on("mouseleave",t.handleLeave),a.on("mouseenter",t.handleEnter),e.on("touchdown",t.handleDown),e.on("touchdown",t.handleMove),e.on("touchup",t.handleUp),e.on("touchmove",t.handleMove),e.on("tap",t.handleClick),e.on("doubletap",t.handleDoubleClick),e.on("touchmove",t.handleMoveBody)}function Cf(n,a){var e=n.graph,t=new Set(["x","y","zIndex","type"]);a.eachNodeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=!o||o.some(function(l){return t.has(l)});n.refresh({partialGraph:{nodes:e.nodes()},skipIndexation:!s,schedule:!0})},a.eachEdgeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=o&&["zIndex","type"].some(function(l){return o?.includes(l)});n.refresh({partialGraph:{edges:e.edges()},skipIndexation:!s,schedule:!0})},a.addNodeGraphUpdate=function(r){n.addNode(r.key),n.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},a.updateNodeGraphUpdate=function(r){n.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},a.dropNodeGraphUpdate=function(r){n.removeNode(r.key),n.refresh({schedule:!0})},a.addEdgeGraphUpdate=function(r){var i=r.key;n.edgeGroups.register(i),n.addEdge(i);var o=n.edgeGroups.getSiblings(i),s=H(o),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;n.addEdge(u)}}catch(d){s.e(d)}finally{s.f()}n.refresh({partialGraph:{edges:[i].concat(J(o))},schedule:!0})},a.updateEdgeGraphUpdate=function(r){n.refresh({partialGraph:{edges:[r.key]},skipIndexation:!1,schedule:!0})},a.dropEdgeGraphUpdate=function(r){var i=r.key,o=n.edgeGroups.getSiblings(i);n.edgeGroups.unregister(i),n.removeEdge(i);var s=H(o),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;n.addEdge(u)}}catch(d){s.e(d)}finally{s.f()}n.refresh({schedule:!0})},a.clearEdgesGraphUpdate=function(){n.clearEdgeState(),n.clearEdgeIndices(),n.refresh({schedule:!0})},a.clearGraphUpdate=function(){n.clearEdgeState(),n.clearNodeState(),n.clearEdgeIndices(),n.clearNodeIndices(),n.refresh({schedule:!0})},e.on("nodeAdded",a.addNodeGraphUpdate),e.on("nodeDropped",a.dropNodeGraphUpdate),e.on("nodeAttributesUpdated",a.updateNodeGraphUpdate),e.on("eachNodeAttributesUpdated",a.eachNodeAttributesUpdatedGraphUpdate),e.on("edgeAdded",a.addEdgeGraphUpdate),e.on("edgeDropped",a.dropEdgeGraphUpdate),e.on("edgeAttributesUpdated",a.updateEdgeGraphUpdate),e.on("eachEdgeAttributesUpdated",a.eachEdgeAttributesUpdatedGraphUpdate),e.on("edgesCleared",a.clearEdgesGraphUpdate),e.on("cleared",a.clearGraphUpdate)}function Lf(n,a){n.removeListener("nodeAdded",a.addNodeGraphUpdate),n.removeListener("nodeDropped",a.dropNodeGraphUpdate),n.removeListener("nodeAttributesUpdated",a.updateNodeGraphUpdate),n.removeListener("eachNodeAttributesUpdated",a.eachNodeAttributesUpdatedGraphUpdate),n.removeListener("edgeAdded",a.addEdgeGraphUpdate),n.removeListener("edgeDropped",a.dropEdgeGraphUpdate),n.removeListener("edgeAttributesUpdated",a.updateEdgeGraphUpdate),n.removeListener("eachEdgeAttributesUpdated",a.eachEdgeAttributesUpdatedGraphUpdate),n.removeListener("edgesCleared",a.clearEdgesGraphUpdate),n.removeListener("cleared",a.clearGraphUpdate)}var kf={x:.5,y:.5,angle:0,ratio:1},Pf=8,Ff=.001;function If(n){var a=n.coords,e=n.nodeData,t=n.dimensions,r=n.stagePadding,i=n.zoomToSizeRatioFunction,o=n.itemSizesReference,s=n.fitLabels,l=n.nodeLabelBox,u=Object.keys(a);if(!u.length)return n.extent;for(var d=i(1)||1,c=o==="positions",h=t.width,f=t.height,g=n.extent,b=0;b<Pf;b++){for(var m=Aa(g),p={width:g.x[1]-g.x[0]||1,height:g.y[1]-g.y[0]||1},v=_t(kf,t,p,r),y=Ys(v,m({x:0,y:0}),h,f),T=Ys(v,m({x:1,y:0}),h,f),_=Math.hypot(T.x-y.x,T.y-y.y)||1,E=1/0,A=-1/0,R=1/0,S=-1/0,L=0,N=u.length;L<N;L++){var C=u[L],I=e[C],k=I.size/d*(c?_:1),z=-k,B=k,G=-k,x=k;if(s){var F=l(I,k);F&&(F.minX<z&&(z=F.minX),F.maxX>B&&(B=F.maxX),F.minY<G&&(G=F.minY),F.maxY>x&&(x=F.maxY))}var U=a[C],O=U.x,D=U.y;E=Math.min(E,O+z/_),A=Math.max(A,O+B/_),R=Math.min(R,D-x/_),S=Math.max(S,D-G/_)}var j={x:[E,A],y:[R,S]},V=Math.max(j.x[1]-j.x[0],j.y[1]-j.y[0])||1,ee=Math.max(Math.abs(j.x[0]-g.x[0]),Math.abs(j.x[1]-g.x[1]),Math.abs(j.y[0]-g.y[0]),Math.abs(j.y[1]-g.y[1]));if(g=j,ee/V<Ff)break}return g}function Ys(n,a,e,t){var r=an(n,a);return{x:(1+r.x)*e/2,y:(1-r.y)*t/2}}var Gf=typeof navigator<"u"&&/Mac|iP(hone|ad|od)/.test(navigator.platform),zf=1500,Nf=`.sigma-gesture-hint {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 1em;
  background: #00000066;
  color: #ffffff;
  font-size: 1em;
  pointer-events: none;
  transition: opacity 0.1s;
}`;function Ks(n){var a,e,t=un("style");t.textContent=n,document.head.appendChild(t);var r=((a=(e=t.sheet)===null||e===void 0?void 0:e.cssRules.length)!==null&&a!==void 0?a:0)>0;return t.remove(),r}var Wt=null;function Of(){return Wt===null&&(Wt=Nf,Ks("@scope {}")&&(Wt=`@scope {
`.concat(Wt,`
}`)),Ks("@layer sigma-gesture-hint {}")&&(Wt=`@layer sigma-gesture-hint {
`.concat(Wt,`
}`))),Wt}var Mf=(function(){function n(a){re(this,n),w(this,"hideTimeout",null),this.styleElement=un("style"),this.styleElement.textContent=Of(),a.appendChild(this.styleElement),this.element=un("div",{opacity:"0"},{class:"sigma-gesture-hint"}),a.appendChild(this.element)}return ie(n,[{key:"show",value:function(e,t){var r=this,i=e==="touch"?t.sharedGestureTouchMessage:Gf?t.sharedGestureAppleWheelMessage:t.sharedGestureWheelMessage;i&&(this.element.textContent=i,this.element.style.opacity="1",typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.hideTimeout=window.setTimeout(function(){r.hideTimeout=null,r.element.style.opacity="0"},zf))}},{key:"kill",value:function(){typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.styleElement.remove(),this.element.remove()}}])})(),Wf=(function(){function n(a){re(this,n),w(this,"readBuffer",null),w(this,"fence",null),w(this,"result",new Uint8Array(4)),w(this,"generation",0),w(this,"readGeneration",0),w(this,"lastEvent",null),w(this,"active",!1),w(this,"dirty",!1),w(this,"rafId",null),w(this,"killed",!1),this.options=a}return ie(n,[{key:"pointerMoved",value:function(e){this.lastEvent=e,this.active=!0,!this.options.isRenderPending()&&this.request()}},{key:"pointerLeft",value:function(){this.active=!1,this.dirty=!1}},{key:"frameRendered",value:function(){this.request()}},{key:"invalidate",value:function(){this.generation++}},{key:"request",value:function(){if(!(this.killed||!this.active||!this.lastEvent)){if(this.fence){this.dirty=!0;return}this.startRead()}}},{key:"startRead",value:function(){var e=this.options,t=e.gl,r=e.getFrameBuffer,i=e.getPixelRatio,o=e.getDownSizingRatio;this.readGeneration=this.generation;var s=this.lastEvent,l=cr(t,s.x,s.y,i(),o()),u=oe(l,2),d=u[0],c=u[1];this.readBuffer||(this.readBuffer=t.createBuffer()),t.bindFramebuffer(t.FRAMEBUFFER,r()),t.bindBuffer(t.PIXEL_PACK_BUFFER,this.readBuffer),t.bufferData(t.PIXEL_PACK_BUFFER,4,t.STREAM_READ),t.readPixels(d,c,1,1,t.RGBA,t.UNSIGNED_BYTE,0),t.bindBuffer(t.PIXEL_PACK_BUFFER,null),t.bindFramebuffer(t.FRAMEBUFFER,null),this.fence=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),t.flush(),this.schedulePoll(s)}},{key:"schedulePoll",value:function(e){var t=this;this.rafId=requestAnimationFrame(function(){t.rafId=null,t.poll(e)})}},{key:"poll",value:function(e){var t=this.options,r=t.gl,i=t.onIndex;if(!(this.killed||!this.fence)){var o=r.clientWaitSync(this.fence,0,0);if(o===r.TIMEOUT_EXPIRED){this.schedulePoll(e);return}if(r.deleteSync(this.fence),this.fence=null,o!==r.WAIT_FAILED&&this.readGeneration===this.generation){r.bindBuffer(r.PIXEL_PACK_BUFFER,this.readBuffer),r.getBufferSubData(r.PIXEL_PACK_BUFFER,0,this.result),r.bindBuffer(r.PIXEL_PACK_BUFFER,null);var s=oe(this.result,4),l=s[0],u=s[1],d=s[2],c=s[3];this.active&&i(hr(l,u,d,c),e)}this.dirty&&(this.dirty=!1,this.active&&this.lastEvent&&!this.options.isRenderPending()&&this.startRead())}}},{key:"reset",value:function(){this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,this.fence=null,this.readBuffer=null,this.dirty=!1}},{key:"kill",value:function(){this.killed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null;var e=this.options.gl;this.fence&&e.deleteSync(this.fence),this.fence=null,this.readBuffer&&e.deleteBuffer(this.readBuffer),this.readBuffer=null}}])})(),Zs=(function(){function n(a,e){re(this,n),this.key=a,this.size=e}return ie(n,null,[{key:"compare",value:function(e,t){return e.size>t.size?-1:e.size<t.size||e.key>t.key?1:-1}}])})(),Ha=(function(){function n(){re(this,n),w(this,"width",0),w(this,"height",0),w(this,"cellSize",0),w(this,"columns",0),w(this,"rows",0),w(this,"cells",{})}return ie(n,[{key:"resizeAndClear",value:function(e,t){this.width=e.width,this.height=e.height,this.cellSize=t,this.columns=Math.ceil(e.width/t),this.rows=Math.ceil(e.height/t),this.cells={}}},{key:"getIndex",value:function(e){var t=Math.floor(e.x/this.cellSize),r=Math.floor(e.y/this.cellSize);return r*this.columns+t}},{key:"add",value:function(e,t,r){var i=new Zs(e,t),o=this.getIndex(r),s=this.cells[o];s||(s=[],this.cells[o]=s),s.push(i)}},{key:"organize",value:function(){for(var e in this.cells){var t=this.cells[e];t.sort(Zs.compare)}}},{key:"getLabelsToDisplay",value:function(e,t,r){var i=this.cellSize*this.cellSize,o=i/e/e,s=o*t/i,l=Math.ceil(s),u=[];if(r)for(var d=Math.max(0,Math.floor(r.x1/this.cellSize)),c=Math.min(this.columns-1,Math.floor(r.x2/this.cellSize)),h=Math.max(0,Math.floor(r.y1/this.cellSize)),f=Math.min(this.rows-1,Math.floor(r.y2/this.cellSize)),g=h;g<=f;g++)for(var b=d;b<=c;b++){var m=g*this.columns+b,p=this.cells[m];if(p)for(var v=0;v<Math.min(l,p.length);v++)u.push(p[v].key)}else for(var y in this.cells)for(var T=this.cells[y],_=0;_<Math.min(l,T.length);_++)u.push(T[_].key);return u}}])})();function Bf(n){var a=n.graph,e=n.hoveredNode,t=n.highlightedNodes,r=n.displayedNodeLabels,i=new Set,o=new Set(t);e&&o.add(e);var s=H(o),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;a.hasNode(u)&&a.forEachEdge(u,function(f){i.add(f)})}}catch(f){s.e(f)}finally{s.f()}var d=H(r),c;try{var h=function(){var g=c.value;if(o.has(g))return 1;a.forEachEdge(g,function(b,m,p,v){var y=p===g?v:p;r.has(y)&&i.add(b)})};for(d.s();!(c=d.n()).done;)h()}catch(f){d.e(f)}finally{d.f()}return Array.from(i)}var mn=150,bn=50,Uf={both:0,node:1,label:2},Hf={over:0,above:1,below:2,auto:3},Qs=12,$f=3,qf=(function(){function n(a){re(this,n),w(this,"labelGrid",new Ha),w(this,"edgeAnchorGrid",new Ha),w(this,"displayedNodeLabels",new Set),w(this,"displayedEdgeLabels",new Set),w(this,"edgeLabelCandidates",[]),w(this,"renderedNodeLabels",new Set),w(this,"labelSizeCache",new Map),w(this,"framePassPoints",new Float32Array(0)),w(this,"labelsDirty",!0),this.internals=a}return ie(n,[{key:"resetFrame",value:function(){this.displayedNodeLabels=new Set,this.renderedNodeLabels=new Set,this.labelSizeCache.clear()}},{key:"clearEdgeLabels",value:function(){this.displayedEdgeLabels=new Set}},{key:"resetLabelGrid",value:function(){this.labelGrid=new Ha,this.edgeAnchorGrid=new Ha}},{key:"processWebGLLabels",value:function(e){for(var t,r=this.internals,i=r.labelProgram,o=r.primitives,s=r.nodeDataCache,l=(o==null||(t=o.nodes)===null||t===void 0||(t=t.label)===null||t===void 0||(t=t.font)===null||t===void 0?void 0:t.family)||"sans-serif",u=new Map,d=0,c=e.length;d<c;d++){var h=e[d],f=s[h];if(!(f.visibility==="hidden"||!f.label)){var g=f.labelFont||l,b=u.get(g);b?b.push(f.label):u.set(g,[f.label])}}var m=H(u),p;try{for(m.s();!(p=m.n()).done;){var v=oe(p.value,2),y=v[0],T=v[1],_=Ca(y),E=_.family,A=_.weight,R=_.style,S=i.registerFont(E,A,R);i.ensureGlyphsReady(T,S)}}catch(L){m.e(L)}finally{m.f()}}},{key:"measureNodeLabel",value:function(e){var t,r;if(!e.label)return{width:0,height:0,textHeight:0};var i=this.internals,o=i.labelProgram,s=i.primitives,l=(t=e.labelSize)!==null&&t!==void 0?t:14,u=e.labelFont||(s==null||(r=s.nodes)===null||r===void 0||(r=r.label)===null||r===void 0||(r=r.font)===null||r===void 0?void 0:r.family)||"sans-serif",d="".concat(e.label,"|").concat(l,"|").concat(u);if(this.labelSizeCache.has(d))return this.labelSizeCache.get(d);var c=Ca(u),h=c.family,f=c.weight,g=c.style,b=o.registerFont(h,f,g),m=o.measureLabel(e.label,l,b);return this.labelSizeCache.set(d,m),m}},{key:"nodeLabelBox",value:function(e,t){var r,i,o,s,l;if(e.visibility==="hidden"||e.labelVisibility==="hidden")return null;var u=this.measureNodeLabel(e),d=u.width,c=u.height,h=u.textHeight;if(!d)return null;var f=(r=(i=this.internals.primitives)===null||i===void 0||(i=i.nodes)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:hn,g=t+f,b=e.labelBackgroundColor?(o=e.labelBackgroundPadding)!==null&&o!==void 0?o:zr:0,m=d/2,p=c/2,v=m+b,y=p+b,T=h/2,_=0,E=0;switch((s=e.labelPosition)!==null&&s!==void 0?s:"right"){case"left":_=-(g+m);break;case"above":E=-(g+T);break;case"below":E=g+T;break;case"over":break;default:_=g+m}var A=(l=e.labelAngle)!==null&&l!==void 0?l:0,R=dr({x:_,y:E},A),S=R.x,L=R.y,N=Math.abs(Math.cos(A)),C=Math.abs(Math.sin(A)),I=N*v+C*y,k=C*v+N*y;return{minX:S-I,maxX:S+I,minY:L-k,maxY:L+k}}},{key:"computeDisplayedNodeLabels",value:function(){var e=this.internals.getCameraState(),t=this.internals.getDimensions(),r=t.width,i=t.height,o=this.internals.viewportToFramedGraph({x:-mn,y:-bn}),s=this.internals.viewportToFramedGraph({x:r+mn,y:-bn}),l=this.internals.viewportToFramedGraph({x:-mn,y:i+bn}),u=this.internals.viewportToFramedGraph({x:r+mn,y:i+bn}),d=Math.min(o.x,s.x,l.x,u.x),c=Math.max(o.x,s.x,l.x,u.x),h=Math.min(o.y,s.y,l.y,u.y),f=Math.max(o.y,s.y,l.y,u.y),g=_t({x:.5,y:.5,ratio:1,angle:0},{width:r,height:i},this.internals.getGraphDimensions(),this.internals.getStagePadding()),b=function(F){var U=an(g,F);return{x:(1+U.x)*r/2,y:(1-U.y)*i/2}},m=b({x:d,y:h}),p=b({x:c,y:h}),v=b({x:d,y:f}),y=b({x:c,y:f}),T={x1:Math.min(m.x,p.x,v.x,y.x),y1:Math.min(m.y,p.y,v.y,y.y),x2:Math.max(m.x,p.x,v.x,y.x),y2:Math.max(m.y,p.y,v.y,y.y)},_=this.internals,E=_.settings,A=_.nodeDataCache,R=_.nodesWithForcedLabels,S=this.labelGrid.getLabelsToDisplay(e.ratio,E.labelDensity,T);Ar(S,R);for(var L=0,N=S.length;L<N;L++){var C=S[L],I=A[C];if(!this.displayedNodeLabels.has(C)&&!(I.visibility==="hidden"||I.labelVisibility==="hidden")&&I.label&&!(I.x<d||I.x>c||I.y<h||I.y>f)){var k=this.internals.framedGraphToViewport(I),z=k.x,B=k.y,G=this.internals.scaleSize(I.size);!Et(I)&&G<E.labelRenderedSizeThreshold||z<-mn-G||z>r+mn+G||B<-bn-G||B>i+bn+G||this.displayedNodeLabels.add(C)}}}},{key:"buildFramePassPoints",value:function(){var e=this.internals,t=e.nodeDataCache,r=e.nodeDataTexture;if(!r)return{data:this.framePassPoints,count:0};var i=this.displayedNodeLabels.size*3;this.framePassPoints.length<i&&(this.framePassPoints=new Float32Array(i));var o=this.framePassPoints,s=0,l=H(this.displayedNodeLabels),u;try{for(l.s();!(u=l.n()).done;){var d,c,h=u.value,f=t[h];if(f){var g=r.getIndex(h);g<0||(o[s*3]=g,o[s*3+1]=(d=cn[f.labelPosition||ct.labelPosition])!==null&&d!==void 0?d:0,o[s*3+2]=(c=f.labelAngle)!==null&&c!==void 0?c:0,s++)}}}catch(b){l.e(b)}finally{l.f()}return{data:o,count:s}}},{key:"renderWebGLLabels",value:function(e,t){var r=this.internals,i=r.nodeDataCache,o=r.labelProgram,s=r.primitives,l=r.nodeDataTexture,u=[],d=H(this.displayedNodeLabels),c;try{for(d.s();!(c=d.n()).done;){var h=c.value;if(!this.renderedNodeLabels.has(h)){var f=i[h];t&&f.labelDepth!==t||(this.renderedNodeLabels.add(h),u.push(h))}}}catch(ce){d.e(ce)}finally{d.f()}if(u.length!==0){if(this.labelsDirty){for(var g,b,m,p=0,v=0,y=u.length;v<y;v++){var T=i[u[v]];p+=T.label.length}o.reallocate(p);for(var _=14,E=(g=s==null||(b=s.nodes)===null||b===void 0||(b=b.label)===null||b===void 0?void 0:b.margin)!==null&&g!==void 0?g:hn,A=ct.labelPosition,R=(s==null||(m=s.nodes)===null||m===void 0||(m=m.label)===null||m===void 0||(m=m.font)===null||m===void 0?void 0:m.family)||"sans-serif",S=new Map,L=0,N=0,C=u.length;N<C;N++){var I,k,z,B,G=u[N],x=i[G],F=x.labelFont||R,U=S.get(F);if(U===void 0){var O=Ca(F),D=O.family,j=O.weight,V=O.style;U=o.registerFont(D,j,V),S.set(F,U)}var ee={text:x.label,x:x.x,y:x.y,size:(I=x.labelSize)!==null&&I!==void 0?I:_,color:x.labelColor,nodeSize:x.size,margin:E,position:(k=x.labelPosition)!==null&&k!==void 0?k:A,hidden:!1,forceLabel:Et(x),type:"default",zIndex:(z=x.zIndex)!==null&&z!==void 0?z:0,parentType:"node",parentKey:G,fontKey:U,labelAngle:(B=x.labelAngle)!==null&&B!==void 0?B:0,nodeIndex:l.getIndex(G)},Se=o.processLabel(G,L,ee);L+=Se}o.invalidateBuffers()}o.render(e)}}},{key:"renderBackdrops",value:function(e,t){var r=this.internals,i=r.backdropProgram,o=r.nodeDataCache,s=r.nodesWithBackdrop,l=r.attachmentManager,u=r.pixelRatio,d=r.nodeDataTexture,c=[],h=H(s),f;try{for(h.s();!(f=h.n()).done;){var g,b=f.value,m=o[b];if(!(!m||m.visibility==="hidden")&&!(t&&m.depth!==t)){var p=(g=d?.getIndex(b))!==null&&g!==void 0?g:-1;p<0||c.push({key:b,nodeIndex:p})}}}catch(Z){h.e(Z)}finally{h.f()}if(c.length!==0){i.reallocate(c.length);for(var v=0;v<c.length;v++){var y,T,_,E,A,R,S,L,N=c[v],C=N.key,I=N.nodeIndex,k=o[C],z=this.displayedNodeLabels.has(C),B=z?this.measureNodeLabel(k):{width:0,height:0,textHeight:0},G=B.textHeight,x=B.width,F=B.height,U=0,O=0;if(z&&k.labelAttachment&&l){var D=l.getEntry(C,k.labelAttachment);if(D){var j=k.labelAttachmentPlacement||"below";if(j==="below"||j==="above"){var V=D.height/u;F+=V+At,x=Math.max(x,D.width/u),O=j==="below"?(V+At)/2:-(V+At)/2}else{var ee=D.width/u;x+=ee+At,F=Math.max(F,D.height/u),U=j==="right"?(ee+At)/2:-(ee+At)/2}}}var Se=k.backdropColor?xt(k.backdropColor):[255,255,255,255],ce=k.backdropShadowColor?xt(k.backdropShadowColor):[0,0,0,128],Q=Se.map(function(Z){return Z/255}),Je=ce.map(function(Z){return Z/255}),we=(y=k.backdropShadowBlur)!==null&&y!==void 0?y:12,Ct=(T=k.backdropPadding)!==null&&T!==void 0?T:6,Ve=k.backdropBorderColor?xt(k.backdropBorderColor):[0,0,0,0],Ka=Ve.map(function(Z){return Z/255}),Ht=(_=k.backdropBorderWidth)!==null&&_!==void 0?_:0,pe=(E=k.backdropCornerRadius)!==null&&E!==void 0?E:0,se=(A=k.backdropLabelPadding)!==null&&A!==void 0?A:-1,le=se<0?Ct:se,je=(R=Uf[(S=k.backdropArea)!==null&&S!==void 0?S:"both"])!==null&&R!==void 0?R:0,ne={key:C,nodeIndex:I,label:k.label,labelWidth:x,labelHeight:F,textHeight:G,type:"default",position:k.labelPosition||ct.labelPosition,labelAngle:(L=k.labelAngle)!==null&&L!==void 0?L:0,backdropColor:Q,backdropShadowColor:Je,backdropShadowBlur:we,backdropPadding:Ct,backdropBorderColor:Ka,backdropBorderWidth:Ht,backdropCornerRadius:pe,backdropLabelPadding:le,backdropArea:je,labelBoxOffset:[U,O]};i.processBackdrop(v,ne)}i.invalidateBuffers(),i.render(e)}}},{key:"renderLabelBackgrounds",value:function(e,t){var r=this.internals,i=r.labelBackgroundProgram,o=r.nodeDataCache,s=r.nodeDataTexture,l=Ce.nodeLabel.writesPickingThisFrame(this.internals),u=[],d=H(this.displayedNodeLabels),c;try{for(d.s();!(c=d.n()).done;){var h=c.value,f=o[h];!f||f.visibility==="hidden"||t&&f.labelDepth!==t||!l&&!f.labelBackgroundColor||u.push(h)}}catch(I){d.e(I)}finally{d.f()}if(u.length!==0){i.reallocate(u.length);for(var g=0;g<u.length;g++){var b,m,p,v,y=u[g],T=o[y],_=(b=s?.getIndex(y))!==null&&b!==void 0?b:-1;if(!(_<0)){var E=this.measureNodeLabel(T),A=E.width,R=E.height,S=E.textHeight,L=Bt(this.internals.pickingState,"nodeLabel",y)||Bt(this.internals.pickingState,"node",y),N=T.labelBackgroundColor?He(T.labelBackgroundColor):He("transparent"),C={nodeIndex:_,id:rn(L),color:N,labelWidth:A,labelHeight:R,textHeight:S,positionMode:(m=cn[T.labelPosition||ct.labelPosition])!==null&&m!==void 0?m:0,labelAngle:(p=T.labelAngle)!==null&&p!==void 0?p:0,padding:(v=T.labelBackgroundPadding)!==null&&v!==void 0?v:zr};i.processLabelBackground(g,C)}}i.invalidateBuffers(),i.render(e)}}},{key:"cacheAttachments",value:function(e){var t=this.internals,r=t.attachmentManager,i=t.pixelRatio,o=t.nodeDataCache,s=t.nodesWithBackdrop,l=t.graph;if(r){var u=H(s),d;try{for(u.s();!(d=u.n()).done;){var c=d.value;if(this.displayedNodeLabels.has(c)){var h=o[c];if(!(!h||h.visibility==="hidden")&&!(e&&h.depth!==e)&&h.labelAttachment){var f=l.getNodeAttributes(c),g=this.measureNodeLabel(h),b=g.width,m=g.height,p={node:c,attributes:f,pixelRatio:i,labelWidth:b,labelHeight:m};r.renderAttachment(c,h.labelAttachment,p)}}}}catch(v){u.e(v)}finally{u.f()}r.regenerateAtlas()}}},{key:"renderAttachments",value:function(e,t){var r=this.internals,i=r.attachmentManager,o=r.attachmentProgram,s=r.nodeDataCache,l=r.nodesWithBackdrop,u=r.pixelRatio,d=r.nodeDataTexture;if(!(!i||!o)){var c=0;o.reallocateAttachments(l.size);var h=H(l),f;try{for(h.s();!(f=h.n()).done;){var g,b,m,p,v=f.value;if(this.displayedNodeLabels.has(v)){var y=s[v];if(!(!y||y.visibility==="hidden")&&!(t&&y.labelDepth!==t)&&y.labelAttachment){var T=i.getEntry(v,y.labelAttachment);if(T){var _=(g=d?.getIndex(v))!==null&&g!==void 0?g:-1;if(!(_<0)){var E=this.measureNodeLabel(y),A=E.width,R=E.height,S=E.textHeight,L=(b=vs[y.labelAttachmentPlacement||"below"])!==null&&b!==void 0?b:0;o.processAttachment(c,{nodeIndex:_,atlasX:T.x,atlasY:T.y,atlasW:T.width,atlasH:T.height,attachWidth:T.width/u,attachHeight:T.height/u,positionMode:(m=cn[y.labelPosition||ct.labelPosition])!==null&&m!==void 0?m:0,attachmentPlacement:L,labelWidth:A,labelHeight:R,textHeight:S,labelAngle:(p=y.labelAngle)!==null&&p!==void 0?p:0}),c++}}}}}}catch(N){h.e(N)}finally{h.f()}c!==0&&(o.reallocateAttachments(c),i.bindTexture(qn),o.invalidateBuffers(),o.render(e))}}},{key:"computeDisplayedEdgeLabels",value:function(){var e=this.internals,t=e.graph,r=e.stateManager,i=e.settings,o=e.edgesWithForcedLabels,s=r.getHighlightedNodes(),l=i.edgeLabelAnchors==="allNodes"?new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio,i.labelDensity)):this.displayedNodeLabels,u=r.hovered,d=Bf({graph:t,hoveredNode:u?.kind==="node"?u.key:null,displayedNodeLabels:l,highlightedNodes:s});Ar(d,o),this.edgeLabelCandidates=d,this.displayedEdgeLabels=new Set}},{key:"filterEdgeLabelsForDepth",value:function(e){for(var t=this.internals,r=t.graph,i=t.nodeDataCache,o=t.edgeDataCache,s=[],l=new Set,u=0,d=this.edgeLabelCandidates.length;u<d;u++){var c=this.edgeLabelCandidates[u];if(!l.has(c)){l.add(c);var h=r.extremities(c),f=i[h[0]],g=i[h[1]],b=o[c];!b||!f||!g||b.visibility==="hidden"||b.labelVisibility==="hidden"||f.visibility==="hidden"||g.visibility==="hidden"||e&&b.labelDepth!==e||b.label&&s.push(c)}}return s}},{key:"renderEdgeLabels",value:function(e,t){var r=this.internals,i=r.graph,o=r.nodeDataCache,s=r.edgeDataCache,l=r.primitives,u=r.edgeLabelProgram,d=r.nodeDataTexture,c=r.edgeDataTexture;if(u){var h=this.filterEdgeLabelsForDepth(t),f=H(h),g;try{for(f.s();!(g=f.n()).done;){var b=g.value;this.displayedEdgeLabels.add(b)}}catch(ee){f.e(ee)}finally{f.f()}if(h.length!==0){if(this.labelsDirty){var m,p,v=0,y=H(h),T;try{for(y.s();!(T=y.n()).done;){var _=T.value;v+=s[_].label.length}}catch(ee){y.e(ee)}finally{y.f()}u.reallocate(v);var E=(m=l==null||(p=l.edges)===null||p===void 0||(p=p.label)===null||p===void 0?void 0:p.margin)!==null&&m!==void 0?m:5,A="over",R=0,S=H(h),L;try{for(S.s();!(L=S.n()).done;){var N,C,I=L.value,k=i.extremities(I),z=k[0],B=k[1],G=o[z],x=o[B],F=s[I],U=d.getIndex(z),O=d.getIndex(B),D=c.getIndex(I),j={text:F.label,x:(G.x+x.x)/2,y:(G.y+x.y)/2,size:Qs,color:F.labelColor,nodeSize:0,nodeIndex:-1,margin:E,position:(N=F.labelPosition)!==null&&N!==void 0?N:A,hidden:!1,forceLabel:Et(F),type:"default",zIndex:(C=F.zIndex)!==null&&C!==void 0?C:0,parentType:"edge",parentKey:I,fontKey:"",labelAngle:0,sourceX:G.x,sourceY:G.y,targetX:x.x,targetY:x.y,sourceSize:G.size,targetSize:x.size,sourceShape:G.shape||"circle",targetShape:x.shape||"circle",edgeSize:F.size,offset:0,edgeAttributes:F,sourceNodeIndex:U,targetNodeIndex:O,edgeIndex:D},V=u.processEdgeLabel(I,R,j);R+=V}}catch(ee){S.e(ee)}finally{S.f()}u.invalidateBuffers()}u.render(e)}}}},{key:"renderEdgeLabelBackgrounds",value:function(e,t){var r,i,o=this.internals,s=o.edgeLabelBackgroundProgram,l=o.edgeLabelProgram,u=o.edgeDataCache,d=o.primitives,c=o.edgeDataTexture;if(!(!c||!l||!s)){var h=Ce.edgeLabel.writesPickingThisFrame(this.internals),f=(r=d==null||(i=d.edges)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:5,g="over",b=this.filterEdgeLabelsForDepth(t),m=[],p=H(b),v;try{for(p.s();!(v=p.n()).done;){var y=v.value;!h&&!u[y].labelBackgroundColor||m.push(y)}}catch(G){p.e(G)}finally{p.f()}if(m.length!==0){s.reallocate(m.length);for(var T=0;T<m.length;T++){var _,E,A,R=m[T],S=u[R],L=S.label,N=l.measureLabelAtlasWidth(L),C=(_=S.labelPosition)!==null&&_!==void 0?_:g,I=typeof C=="string"&&(E=Hf[C])!==null&&E!==void 0?E:0,k=Bt(this.internals.pickingState,"edgeLabel",R)||Bt(this.internals.pickingState,"edge",R),z=S.labelBackgroundColor?He(S.labelBackgroundColor):He("transparent"),B={edgeIndex:c.getIndex(R),baseFontSize:Qs,totalTextWidth:N,positionMode:I,margin:f,padding:(A=S.labelBackgroundPadding)!==null&&A!==void 0?A:$f,color:z,id:rn(k),edgeAttributes:S};s.processEdgeLabelBackground(T,R,B)}s.invalidateBuffers(),s.render(e)}}}}])})(),Vf=(function(){function n(a,e,t,r){re(this,n),w(this,"nodeStates",new Map),w(this,"edgeStates",new Map),w(this,"hovered",null),w(this,"dirtyNodes",new Set),w(this,"dirtyEdges",new Set),w(this,"graphStateChanged",!1),w(this,"graphStateFlagsDirty",!1),this.scheduleRefresh=a,this.customNodeStateDefaults=e,this.customEdgeStateDefaults=t,this.customGraphStateDefaults=r,this.graphState=yr(r)}return ie(n,[{key:"getNodeState",value:function(e){e=""+e;var t=this.nodeStates.get(e);return t||(t=Bo(this.customNodeStateDefaults),this.nodeStates.set(e,t)),t}},{key:"getEdgeState",value:function(e){e=""+e;var t=this.edgeStates.get(e);return t||(t=Uo(this.customEdgeStateDefaults),this.edgeStates.set(e,t)),t}},{key:"getGraphState",value:function(){return this.flushGraphStateFlags(),this.graphState}},{key:"getHighlightedNodes",value:function(){var e=new Set,t=H(this.nodeStates),r;try{for(t.s();!(r=t.n()).done;){var i=oe(r.value,2),o=i[0],s=i[1];s.isHighlighted&&e.add(o)}}catch(l){t.e(l)}finally{t.f()}return e}},{key:"setNodeState",value:function(e,t){e=""+e;var r=this.getNodeState(e);if(ln(r,t)){var i=$($({},r),t);this.nodeStates.set(e,i),this.dirtyNodes.add(e),this.updateHoveredNodeTracking(e,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setEdgeState",value:function(e,t){e=""+e;var r=this.getEdgeState(e);if(ln(r,t)){var i=$($({},r),t);this.edgeStates.set(e,i),this.dirtyEdges.add(e),this.updateHoveredEdgeTracking(e,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setGraphState",value:function(e){if(ln(this.graphState,e)){var t=$($({},this.graphState),e);t.isIdle=!t.isPanning&&!t.isZooming&&!t.isDragging,this.graphState=t,this.graphStateChanged=!0,this.scheduleRefresh()}}},{key:"setNodesState",value:function(e,t){var r=!1,i=H(e),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getNodeState(s);if(ln(l,t)){var u=$($({},l),t);this.nodeStates.set(s,u),this.dirtyNodes.add(s),this.updateHoveredNodeTracking(s,l,u),r=!0}}}catch(d){i.e(d)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"setEdgesState",value:function(e,t){var r=!1,i=H(e),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getEdgeState(s);if(ln(l,t)){var u=$($({},l),t);this.edgeStates.set(s,u),this.dirtyEdges.add(s),this.updateHoveredEdgeTracking(s,l,u),r=!0}}}catch(d){i.e(d)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"removeNode",value:function(e){this.nodeStates.delete(e),this.dirtyNodes.delete(e),this.clearHoveredFor("node",e)}},{key:"removeEdge",value:function(e){this.edgeStates.delete(e),this.dirtyEdges.delete(e),this.clearHoveredFor("edge",e)}},{key:"pruneNodes",value:function(e){var t=H(this.nodeStates.keys()),r;try{for(t.s();!(r=t.n()).done;){var i=r.value;e(i)||this.removeNode(i)}}catch(o){t.e(o)}finally{t.f()}}},{key:"pruneEdges",value:function(e){var t=H(this.edgeStates.keys()),r;try{for(t.s();!(r=t.n()).done;){var i=r.value;e(i)||this.removeEdge(i)}}catch(o){t.e(o)}finally{t.f()}}},{key:"clearNodes",value:function(){this.nodeStates.clear(),this.dirtyNodes.clear(),this.clearHoveredForKinds(Yr("node"))}},{key:"clearEdges",value:function(){this.edgeStates.clear(),this.dirtyEdges.clear(),this.clearHoveredForKinds(Yr("edge"))}},{key:"resetGraphState",value:function(){this.graphState=yr(this.customGraphStateDefaults),this.graphStateChanged=!1,this.graphStateFlagsDirty=!1}},{key:"clearDirtyTracking",value:function(){this.dirtyNodes.clear(),this.dirtyEdges.clear(),this.graphStateChanged=!1}},{key:"setHovered",value:function(e){this.hovered=e}},{key:"clearHoveredFor",value:function(e,t){this.hovered&&this.hovered.key===t&&Yr(e).includes(this.hovered.kind)&&(this.hovered=null)}},{key:"clearHoveredForKinds",value:function(e){this.hovered&&e.includes(this.hovered.kind)&&(this.hovered=null)}},{key:"updateGraphStateFromNodes",value:function(){var e,t=!1,r=!1,i=!1,o=H(this.nodeStates),s;try{for(o.s();!(s=o.n()).done;){var l=oe(s.value,2),u=l[1];if(u.isHovered&&(t=!0),u.isHighlighted&&(r=!0),u.isDragged&&(i=!0),t&&r&&i)break}}catch(c){o.e(c)}finally{o.f()}!t&&((e=this.hovered)===null||e===void 0?void 0:e.kind)==="edge"&&(t=!0);var d=!this.graphState.isPanning&&!this.graphState.isZooming&&!i;(this.graphState.hasHovered!==t||this.graphState.hasHighlighted!==r||this.graphState.isDragging!==i||this.graphState.isIdle!==d)&&(this.graphStateChanged=!0),this.graphState=$($({},this.graphState),{},{hasHovered:t,hasHighlighted:r,isDragging:i,isIdle:d})}},{key:"updateGraphStateFromEdges",value:function(){var e,t=((e=this.hovered)===null||e===void 0?void 0:e.kind)==="node";if(!t){var r=H(this.edgeStates),i;try{for(r.s();!(i=r.n()).done;){var o=oe(i.value,2),s=o[1];if(s.isHovered){t=!0;break}}}catch(l){r.e(l)}finally{r.f()}}this.graphState.hasHovered!==t&&(this.graphStateChanged=!0),this.graphState=$($({},this.graphState),{},{hasHovered:t})}},{key:"flushGraphStateFlags",value:function(){this.graphStateFlagsDirty&&(this.updateGraphStateFromNodes(),this.updateGraphStateFromEdges(),this.graphStateFlagsDirty=!1)}},{key:"updateHoveredNodeTracking",value:function(e,t,r){var i;if(t.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="node"&&this.hovered.key!==e){var s=this.hovered.key,l=this.getNodeState(s);this.nodeStates.set(s,$($({},l),{},{isHovered:!1})),this.dirtyNodes.add(s)}this.hovered={kind:"node",key:e}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="node"&&this.hovered.key===e&&(this.hovered=null)}},{key:"updateHoveredEdgeTracking",value:function(e,t,r){var i;if(t.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="edge"&&this.hovered.key!==e){var s=this.hovered.key,l=this.getEdgeState(s);this.edgeStates.set(s,$($({},l),{},{isHovered:!1})),this.dirtyEdges.add(s)}this.hovered={kind:"edge",key:e}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="edge"&&this.hovered.key===e&&(this.hovered=null)}}])})(),Js=1,el=2,tl=3,nl=4,jf=(function(n){function a(e,t){var r,i,o,s,l,u=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};re(this,a),l=me(this,a),w(l,"nodeReducer",null),w(l,"edgeReducer",null),w(l,"stageCanvas",null),w(l,"mouseLayer",null),w(l,"gestureHint",null),w(l,"extraElements",{}),w(l,"webGLContext",null),w(l,"pickingFrameBuffer",null),w(l,"pickingTexture",null),w(l,"pickingDepthBuffer",null),w(l,"activeListeners",{}),w(l,"nodeVariableEntries",[]),w(l,"edgeVariableEntries",[]),w(l,"edgePathsByName",new Map),w(l,"nodeProgramIndex",{}),w(l,"edgeProgramIndex",{}),w(l,"edgeTextureIndexCache",{}),w(l,"nodeGraphCoords",{}),w(l,"nodeExtent",{x:[0,1],y:[0,1]}),w(l,"matrix",Ue()),w(l,"invMatrix",Ue()),w(l,"correctionRatio",1),w(l,"frameId",0),w(l,"customBBox",null),w(l,"gpuTimerExt",void 0),w(l,"activeGpuTimerQuery",null),w(l,"pendingGpuTimerQueries",[]),w(l,"normalizationFunction",Aa({x:[0,1],y:[0,1]})),w(l,"graphToViewportRatio",1),w(l,"pickingState",xf()),w(l,"prevNodeVisibilities",{}),w(l,"width",0),w(l,"height",0),w(l,"autoRescaleFrozen",!1),w(l,"stylesDeclaration",null),w(l,"resolvedStageStyle",{}),w(l,"renderFrame",null),w(l,"contextLost",!1),w(l,"pendingProcess","full"),w(l,"needToRefreshState",!1),w(l,"checkEdgesEventsFrame",null),w(l,"edgeStyleAnalysis",{dependency:"static",xAttribute:null,yAttribute:null}),w(l,"depthLayers",J(_a)),w(l,"customLayerPrograms",new Map),w(l,"nodeShapeSlug",null),w(l,"sdfAtlas",null),w(l,"depthRanges",{nodes:{},edges:{}}),w(l,"nodeBaseDepth",{}),w(l,"edgeBaseDepth",{});var d=u.primitives,c=u.styles,h=u.settings,f=h===void 0?{}:h,g=u.nodeReducer,b=u.edgeReducer,m=u.customNodeState,p=u.customEdgeState,v=u.customGraphState;l.stateManager=new Vf(function(){return l.scheduleStateRefresh()},m,p,v);var y=d??qo;l.stylesDeclaration=c?{nodes:(r=c.nodes)!==null&&r!==void 0?r:Tt.nodes,edges:(i=c.edges)!==null&&i!==void 0?i:Tt.edges,stage:c.stage}:Tt,l.nodeReducer=g??null,l.edgeReducer=b??null;var T=_r(l.stylesDeclaration.nodes);l.nodeReducer&&(T.dependency="graph-state"),l.edgeStyleAnalysis=_r(l.stylesDeclaration.edges),l.edgeReducer&&(l.edgeStyleAnalysis.dependency="graph-state"),l.stylesDeclaration.stage&&(l.resolvedStageStyle=Rr(l.stylesDeclaration.stage,l.stateManager.graphState));var _=Zo(f);if(Da(_),_.enableNodeDrag){var E=T.xAttribute,A=T.yAttribute;if((!E||!A)&&!_.dragPositionToAttributes)throw new Error('Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. Either use attribute bindings for x/y in your node styles (e.g. `x: { attribute: "x" }`), or provide a `dragPositionToAttributes` setting.')}if(Ko(e),!(t instanceof HTMLElement))throw new Error("Sigma: container should be an html element.");l.container=t,l.edgeGroups=new _f(e,function(x,F){for(var U=0;U<x.length;U++){var O=l.stateManager.getEdgeState(x[U]);O.parallelIndex=U,O.parallelCount=F}});var R=new yf(e,l.viewportToGraph.bind(l),l.setNodesState.bind(l),function(x,F){return l.emit(x,F)});if(l.depthLayers=(o=y.depthLayers)!==null&&o!==void 0?o:J(_a),!(c!=null&&c.nodes)&&!ba.every(function(x){return l.depthLayers.includes(x)}))throw new Error("Sigma: depthLayers must include ".concat(ba.join(", ")," for the built-in node styles."));if(!(c!=null&&c.edges)&&!ya.every(function(x){return l.depthLayers.includes(x)}))throw new Error("Sigma: depthLayers must include ".concat(ya.join(", ")," for the built-in edge styles."));l.itemBuckets={nodes:new qr(l.depthLayers),edges:new qr(l.depthLayers)},l.initWebGLContext(),l.mouseLayer=un("div",{position:"absolute",touchAction:"none",userSelect:"none"},{class:"sigma-mouse"}),l.container.appendChild(l.mouseLayer),l.resolvedStageStyle.background&&(l.container.style.backgroundColor=l.resolvedStageStyle.background),l.resolvedStageStyle.cursor&&(l.container.style.cursor=l.resolvedStageStyle.cursor);var S=new Os(l.webGLContext),L=new Vr(l.webGLContext,{channels:1}),N=new Ms(l.webGLContext),C=new Vr(l.webGLContext,{channels:4}),I=l.webGLContext,k=new Wf({gl:I,getFrameBuffer:function(){return l.pickingFrameBuffer},getPixelRatio:function(){return l.internals.pixelRatio},getDownSizingRatio:function(){return l.internals.settings.pickingDownSizingRatio},isRenderPending:function(){return l.renderFrame!==null},onIndex:function(F,U){var O;return ol(l.internals,(O=l.pickingState.lookup[F])!==null&&O!==void 0?O:null,U)}}),z=l.initPrograms(y,_),B=y==null||(s=y.nodes)===null||s===void 0?void 0:s.labelAttachments,G=null;return B&&Object.keys(B).length>0&&(G=new Ns(I,B,function(){return l.scheduleRender()})),l.internals=$($({nodeDataCache:{},edgeDataCache:{},nodesWithForcedLabels:new Set,nodesWithBackdrop:new Set,edgesWithForcedLabels:new Set,settings:_,primitives:y,pixelRatio:Nn(),graph:e,stateManager:l.stateManager,dragManager:R,hoverResolver:k,nodeStyleAnalysis:T,pickingState:l.pickingState},z),{},{attachmentManager:G,nodeDataTexture:S,nodeFrameTexture:L,edgeDataTexture:N,edgeFrameTexture:C,getDimensions:function(){return l.getDimensions()},getGraphDimensions:function(){return l.getGraphDimensions()},getStagePadding:function(){return l.getStagePadding()},getCameraState:function(){return l.camera.getState()},getHitAtPosition:function(F){return l.getHitAtPosition(F)},setNodeState:function(F,U){return l.setNodeState(F,U)},setEdgeState:function(F,U){return l.setEdgeState(F,U)},updateContainerCursor:function(){return l.updateContainerCursor()},scheduleRefresh:function(){return l.scheduleRefresh()},viewportToFramedGraph:function(F){return l.viewportToFramedGraph(F)},viewportToGraph:function(F){return l.viewportToGraph(F)},framedGraphToViewport:function(F){return l.framedGraphToViewport(F)},scaleSize:function(F){return l.scaleSize(F)},emit:function(F,U){return l.emit(F,U)}}),l.labelRenderer=new qf(l.internals),l.resize(),l.initializeWebGLLabels(),l.camera=new Us,l.bindCameraHandlers(),l.mouseCaptor=new pf(l.mouseLayer,l),l.mouseCaptor.setSettings(l.internals.settings),l.touchCaptor=new bf(l.mouseLayer,l),l.touchCaptor.setSettings(l.internals.settings),l.bindEventHandlers(),l.bindGraphHandlers(),l.handleSettingsUpdate(),l.refresh(),l}return be(a,n),ie(a,[{key:"initializeWebGLLabels",value:function(){this.sdfAtlas=new zt,this.sdfAtlas.registerFont({family:"sans-serif",weight:"normal",style:"normal"})}},{key:"resetWebGLTexture",value:function(){var t=this.webGLContext;if(!this.pickingFrameBuffer)return this;var r=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),i=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);t.bindFramebuffer(t.FRAMEBUFFER,this.pickingFrameBuffer),this.pickingTexture&&t.deleteTexture(this.pickingTexture);var o=t.createTexture();o&&(t.bindTexture(t.TEXTURE_2D,o),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,r,i,0,t.RGBA,t.UNSIGNED_BYTE,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,o,0),this.pickingTexture=o),this.pickingDepthBuffer&&t.deleteRenderbuffer(this.pickingDepthBuffer);var s=t.createRenderbuffer();return s&&(t.bindRenderbuffer(t.RENDERBUFFER,s),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT16,r,i),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,s),this.pickingDepthBuffer=s),t.bindFramebuffer(t.FRAMEBUFFER,null),this}},{key:"bindCameraHandlers",value:function(){var t=this;return this.activeListeners.camera=function(){t.refreshMatrices(),t.labelRenderer.labelsDirty=!0,t.scheduleRender()},this.activeListeners.cameraAnimationStart=function(r){var i=r.from,o=r.to;i.ratio!==o.ratio&&t.stateManager.setGraphState({isZooming:!0})},this.activeListeners.cameraAnimationEnd=function(){t.stateManager.setGraphState({isZooming:!1})},this.camera.on("updated",this.activeListeners.camera),this.camera.on("animationStart",this.activeListeners.cameraAnimationStart),this.camera.on("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"unbindCameraHandlers",value:function(){return this.camera.removeListener("updated",this.activeListeners.camera),this.camera.removeListener("animationStart",this.activeListeners.cameraAnimationStart),this.camera.removeListener("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"getHitAtPosition",value:function(t){var r;if(this.contextLost)return null;var i=this.webGLContext;i.bindFramebuffer(i.FRAMEBUFFER,this.pickingFrameBuffer);var o=Ro(i,this.pickingFrameBuffer,t.x,t.y,this.internals.pixelRatio,this.internals.settings.pickingDownSizingRatio),s=hr.apply(void 0,J(o));return(r=this.pickingState.lookup[s])!==null&&r!==void 0?r:null}},{key:"bindEventHandlers",value:function(){return Df(this.internals,this.mouseCaptor,this.touchCaptor,this.activeListeners),this}},{key:"bindGraphHandlers",value:function(){return Cf({graph:this.internals.graph,edgeGroups:this.edgeGroups,addNode:this.addNode.bind(this),updateNode:this.updateNode.bind(this),removeNode:this.removeNode.bind(this),addEdge:this.addEdge.bind(this),updateEdge:this.updateEdge.bind(this),removeEdge:this.removeEdge.bind(this),clearEdgeState:this.clearEdgeState.bind(this),clearNodeState:this.clearNodeState.bind(this),clearEdgeIndices:this.clearEdgeIndices.bind(this),clearNodeIndices:this.clearNodeIndices.bind(this),refresh:this.refresh.bind(this)},this.activeListeners),this}},{key:"unbindGraphHandlers",value:function(){Lf(this.internals.graph,this.activeListeners)}},{key:"getNodeShapeId",value:function(t){return this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&t.shape&&t.shape in this.internals.nodeShapeMap?this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[t.shape]]:Un(t.shape||"circle")}},{key:"processNodes",value:function(){var t=this,r=this.internals.graph,i=this.internals.settings,o=this.getDimensions(),s=i.autoRescale,l=i.autoRescaleContent,u=this.nodeExtent;if(s===!1){var d=o.width,c=o.height;u={x:[-d/2,d/2],y:[-c/2,c/2]}}else(s!=="once"||!this.autoRescaleFrozen)&&(u=this.computeNodeExtent(),l!=="positions"&&!this.customBBox&&(u=If({extent:u,coords:this.nodeGraphCoords,nodeData:this.internals.nodeDataCache,dimensions:o,stagePadding:this.getStagePadding(),zoomToSizeRatioFunction:i.zoomToSizeRatioFunction,itemSizesReference:i.itemSizesReference,fitLabels:l==="labels",nodeLabelBox:function(O,D){return t.labelRenderer.nodeLabelBox(O,D)}})),s==="once"&&(this.autoRescaleFrozen=!0));this.nodeExtent=u,this.normalizationFunction=Aa(this.customBBox||this.nodeExtent);var h=new Us,f=_t(h.getState(),o,this.getGraphDimensions(),this.getStagePadding());this.labelRenderer.labelGrid.resizeAndClear(o,i.labelGridCellSize),this.labelRenderer.edgeAnchorGrid.resizeAndClear(o,i.labelGridCellSize);var g=i.renderEdgeLabels&&i.edgeLabelAnchors==="allNodes",b=!1;Xr(this.pickingState,"node");for(var m=r.nodes(),p=0,v=m.length;p<v;p++){var y=m[p],T=this.internals.nodeDataCache[y],_=this.nodeGraphCoords[y];T.x=_.x,T.y=_.y,this.normalizationFunction.applyTo(T),T.visibility!==this.prevNodeVisibilities[y]&&(b=!0),typeof T.label=="string"&&T.visibility!=="hidden"&&T.labelVisibility!=="hidden"&&this.labelRenderer.labelGrid.add(y,T.size,this.framedGraphToViewport(T,{matrix:f})),g&&T.visibility!=="hidden"&&this.labelRenderer.edgeAnchorGrid.add(y,T.size,this.framedGraphToViewport(T,{matrix:f}))}this.labelRenderer.labelGrid.organize(),this.labelRenderer.edgeAnchorGrid.organize(),this.nodeProgram.reallocate(m.length);var E=0;this.depthRanges.nodes={},this.nodeBaseDepth={};var A=this.internals.nodeDataCache,R=H(this.depthLayers),S;try{for(R.s();!(S=R.n()).done;){var L=S.value,N=this.itemBuckets.nodes.getSorted(L,function(U){return A[U].zIndex});if(N.length!==0){this.depthRanges.nodes[L]=[{offset:E,count:N.length}];var C=H(N),I;try{for(C.s();!(I=C.n()).done;){var k=I.value;this.nodeBaseDepth[k]=L,this.nodeProgram.allocateNode(k),js(this.pickingState,"node",k),this.addNodeToProgram(k,E++)}}catch(U){C.e(U)}finally{C.f()}}}}catch(U){R.e(U)}finally{R.f()}this.nodeProgram.invalidateBuffers();for(var z=0,B=m.length;z<B;z++)this.prevNodeVisibilities[m[z]]=this.internals.nodeDataCache[m[z]].visibility;this.labelRenderer.processWebGLLabels(m);var G=H(this.customLayerPrograms.values()),x;try{for(G.s();!(x=G.n()).done;){var F=x.value.program;F.cacheData&&F.cacheData()}}catch(U){G.e(U)}finally{G.f()}return b}},{key:"processEdges",value:function(){var t=this.internals.graph,r=t.edges();this.edgeProgram.reallocate(r.length);var i=0;Xr(this.pickingState,"edge"),this.depthRanges.edges={},this.edgeBaseDepth={};var o=this.internals.edgeDataCache,s=H(this.depthLayers),l;try{for(s.s();!(l=s.n()).done;){var u=l.value,d=this.itemBuckets.edges.getSorted(u,function(g){return o[g].zIndex});if(d.length!==0){this.depthRanges.edges[u]=[{offset:i,count:d.length}];var c=H(d),h;try{for(c.s();!(h=c.n()).done;){var f=h.value;this.edgeBaseDepth[f]=u,js(this.pickingState,"edge",f),this.addEdgeToProgram(f,i++)}}catch(g){c.e(g)}finally{c.f()}}}}catch(g){s.e(g)}finally{s.f()}this.edgeProgram.invalidateBuffers()}},{key:"updateNodeDepthRanges",value:function(t,r,i){var o=this.nodeProgramIndex[t];o!==void 0&&(Dr(this.depthRanges.nodes,r,o),Cr(this.depthRanges.nodes,i,o))}},{key:"updateEdgeDepthRanges",value:function(t,r,i){var o=this.edgeProgramIndex[t];o!==void 0&&(Dr(this.depthRanges.edges,r,o),Cr(this.depthRanges.edges,i,o))}},{key:"handleSettingsUpdate",value:function(){var t=this,r=this.internals.settings;return this.camera.minRatio=r.minCameraRatio,this.camera.maxRatio=r.maxCameraRatio,this.camera.enabledZooming=r.enableCameraZooming,this.camera.enabledPanning=r.enableCameraPanning,this.camera.enabledRotation=r.enableCameraRotation,r.cameraPanBoundaries?this.camera.constrainState=function(i){return t.cleanCameraState(i,r.cameraPanBoundaries&&ae(r.cameraPanBoundaries)==="object"?r.cameraPanBoundaries:{})}:this.camera.constrainState=null,this.camera.setState(this.camera.getState()),this.mouseLayer.style.touchAction=r.gestureTarget==="graph"?"none":r.gestureTarget==="shared"?"pan-x pan-y":"auto",r.gestureTarget!=="shared"&&this.gestureHint&&(this.gestureHint.kill(),this.gestureHint=null),this.mouseCaptor.setSettings(this.internals.settings),this.touchCaptor.setSettings(this.internals.settings),this}},{key:"cleanCameraState",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=r.tolerance,o=i===void 0?0:i,s=r.boundaries,l=$({},t),u=s||this.nodeExtent,d=oe(u.x,2),c=d[0],h=d[1],f=oe(u.y,2),g=f[0],b=f[1],m=[this.graphToViewport({x:c,y:g},{cameraState:t}),this.graphToViewport({x:h,y:g},{cameraState:t}),this.graphToViewport({x:c,y:b},{cameraState:t}),this.graphToViewport({x:h,y:b},{cameraState:t})],p=1/0,v=-1/0,y=1/0,T=-1/0;m.forEach(function(k){var z=k.x,B=k.y;p=Math.min(p,z),v=Math.max(v,z),y=Math.min(y,B),T=Math.max(T,B)});var _=v-p,E=T-y,A=this.getDimensions(),R=A.width,S=A.height,L=0,N=0;if(_>=R?v<R-o?L=v-(R-o):p>o&&(L=p-o):v>R+o?L=v-(R+o):p<-o&&(L=p+o),E>=S?T<S-o?N=T-(S-o):y>o&&(N=y-o):T>S+o?N=T-(S+o):y<-o&&(N=y+o),L||N){var C=this.viewportToFramedGraph({x:0,y:0},{cameraState:t}),I=this.viewportToFramedGraph({x:L,y:N},{cameraState:t});L=I.x-C.x,N=I.y-C.y,l.x+=L,l.y+=N}return l}},{key:"refreshMatrices",value:function(){var t=this.camera.getState(),r=this.getDimensions(),i=this.getGraphDimensions(),o=this.getStagePadding();this.matrix=_t(t,r,i,o),this.invMatrix=_t(t,r,i,o,!0),this.correctionRatio=xo(this.matrix,t,r),this.graphToViewportRatio=this.getGraphToViewportRatio()}},{key:"processData",value:function(){var t;this.emit("beforeProcess"),(t=this.internals.attachmentManager)===null||t===void 0||t.clear();var r=$({},this.pickingState.idsByKind),i=this.processNodes();(this.pendingProcess==="full"||i)&&this.processEdges(),Tf(this.pickingState,this.internals),Ef(r,this.pickingState.idsByKind)||this.internals.hoverResolver.invalidate(),this.pendingProcess="none",this.emit("afterProcess")}},{key:"render",value:function(){var t=this;if(this.contextLost)return this;this.emit("beforeRender");var r=function(){return t.internals.hoverResolver.frameRendered(),t.emit("afterRender"),t};if(this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null),this.resize(),(this.pendingProcess!=="none"||this.needToRefreshState)&&(this.labelRenderer.labelsDirty=!0),this.pendingProcess!=="none"&&this.processData(),this.needToRefreshState&&this.refreshState(),this.needToRefreshState=!1,this.stateManager.clearDirtyTracking(),this.pendingProcess!=="none"&&this.processData(),this.clear(),this.resetWebGLTexture(),!this.internals.graph.order)return r();var i=this.mouseCaptor,o=this.camera.isAnimating()||i.isMoving||i.draggedEvents||i.currentWheelDirection;if(this.refreshMatrices(),this.frameId++,this.internals.settings.renderEdgeLabels&&!this.internals.edgeLabelProgram){var s=this.createEdgeLabelPrograms(),l=s.labelProgram,u=s.labelBackgroundProgram;this.internals.edgeLabelProgram=l,this.internals.edgeLabelBackgroundProgram=u}var d=this.internals.settings.DEBUG_logRenderStats?this.getDebugPrograms():null;d&&d.forEach(function(ee){return ee.resetDebugStats()}),this.internals.settings.DEBUG_gpuTimerQueries&&this.beginGpuTimerQuery(),this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity()),this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());var c=this.getRenderParams(),h=Ce.edge.writesPickingThisFrame(this.internals)?c:$($({},c),{},{pickingFrameBuffer:null});this.labelRenderer.resetFrame();var f=this.webGLContext,g=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),b=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(f.bindFramebuffer(f.FRAMEBUFFER,this.pickingFrameBuffer),f.viewport(0,0,g,b),f.clear(f.COLOR_BUFFER_BIT|f.DEPTH_BUFFER_BIT),f.bindFramebuffer(f.FRAMEBUFFER,null),f.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),f.clear(f.COLOR_BUFFER_BIT|f.DEPTH_BUFFER_BIT),this.internals.nodeDataTexture.upload(),this.internals.edgeDataTexture.upload(),this.nodeProgram.uploadLayerTexture(),this.edgeProgram.uploadAttributeTexture(),this.emit("afterTexturesUpload"),this.internals.nodeDataTexture.bind(tl),this.internals.edgeDataTexture.bind(nl),this.edgeFramePass.run(c,this.internals.edgeFrameTexture,this.internals.edgeDataTexture.getHighWaterMark(),this.edgeProgram.getAttributeTexture(),this.nodeProgram.getAttributeTexture()),this.internals.edgeFrameTexture.bind(Js),this.internals.settings.renderLabels){this.labelRenderer.computeDisplayedNodeLabels();var m=this.labelRenderer.buildFramePassPoints(),p=m.data,v=m.count;this.nodeFramePass.run(p,v,this.internals.nodeFrameTexture,c,this.nodeProgram.getAttributeTexture()),this.internals.nodeFrameTexture.bind(el)}this.internals.settings.renderEdgeLabels&&this.labelRenderer.computeDisplayedEdgeLabels();var y=H(this.customLayerPrograms.values()),T;try{for(y.s();!(T=y.n()).done;){var _=T.value.program;_.preRender&&_.preRender(c)}}catch(ee){y.e(ee)}finally{y.f()}f.bindFramebuffer(f.FRAMEBUFFER,null),f.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),f.blendFunc(f.ONE,f.ONE_MINUS_SRC_ALPHA);var E=!this.internals.settings.hideLabelsOnMove||!o,A=H(this.depthLayers),R;try{for(A.s();!(R=A.n()).done;){var S=R.value,L=H(this.customLayerPrograms.values()),N;try{for(L.s();!(N=L.n()).done;){var C=N.value;C.depth===S&&C.program.render(c)}}catch(ee){L.e(ee)}finally{L.f()}var I=this.depthRanges.edges[S];if(I&&(!this.internals.settings.hideEdgesOnMove||!o)){var k=H(I),z;try{for(k.s();!(z=k.n()).done;){var B=z.value,G=B.offset,x=B.count;x>0&&this.edgeProgram.render(h,G,x)}}catch(ee){k.e(ee)}finally{k.f()}}this.internals.settings.renderEdgeLabels&&E&&(this.labelRenderer.renderEdgeLabelBackgrounds(Ce.edgeLabel.writesPickingThisFrame(this.internals)?c:$($({},c),{},{pickingFrameBuffer:null}),S),this.labelRenderer.renderEdgeLabels(c,S)),this.labelRenderer.cacheAttachments(S),this.labelRenderer.renderBackdrops($($({},c),{},{pickingFrameBuffer:null}),S);var F=this.depthRanges.nodes[S];if(F){var U=H(F),O;try{for(U.s();!(O=U.n()).done;){var D=O.value,j=D.offset,V=D.count;V>0&&this.nodeProgram.render(c,j,V)}}catch(ee){U.e(ee)}finally{U.f()}}E&&(this.labelRenderer.renderAttachments($($({},c),{},{pickingFrameBuffer:null}),S),this.labelRenderer.renderLabelBackgrounds(Ce.nodeLabel.writesPickingThisFrame(this.internals)?c:$($({},c),{},{pickingFrameBuffer:null}),S),this.internals.settings.renderLabels&&this.labelRenderer.renderWebGLLabels(c,S))}}catch(ee){A.e(ee)}finally{A.f()}return this.labelRenderer.labelsDirty=!1,this.internals.settings.DEBUG_displayPickingLayer&&(f.bindFramebuffer(f.READ_FRAMEBUFFER,this.pickingFrameBuffer),f.bindFramebuffer(f.DRAW_FRAMEBUFFER,null),f.blitFramebuffer(0,0,g,b,0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio,f.COLOR_BUFFER_BIT,f.NEAREST)),this.internals.settings.DEBUG_gpuTimerQueries&&this.endGpuTimerQuery(),this.pollGpuTimerQueries(),d&&this.logRenderStats(d),r()}},{key:"getDebugPrograms",value:function(){return[this.nodeProgram,this.edgeProgram,this.internals.labelProgram,this.internals.edgeLabelProgram,this.internals.edgeLabelBackgroundProgram,this.internals.backdropProgram,this.internals.labelBackgroundProgram,this.internals.attachmentProgram].filter(function(t){return t!==null})}},{key:"logRenderStats",value:function(t){var r={},i=H(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;r[s.constructor.name]=$({},s.debugStats)}}catch(l){i.e(l)}finally{i.f()}console.log("[sigma] DEBUG_logRenderStats: frame #".concat(this.frameId)),console.table(r)}},{key:"getGpuTimerExtension",value:function(){return this.gpuTimerExt===void 0&&(this.gpuTimerExt=this.webGLContext.getExtension("EXT_disjoint_timer_query_webgl2"),this.gpuTimerExt||console.warn("Sigma: DEBUG_gpuTimerQueries is enabled, but this browser/driver doesn't support EXT_disjoint_timer_query_webgl2.")),this.gpuTimerExt}},{key:"beginGpuTimerQuery",value:function(){var t=this.getGpuTimerExtension();if(t){var r=this.webGLContext,i=r.createQuery();i&&(r.beginQuery(t.TIME_ELAPSED_EXT,i),this.activeGpuTimerQuery=i)}}},{key:"endGpuTimerQuery",value:function(){!this.gpuTimerExt||!this.activeGpuTimerQuery||(this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT),this.pendingGpuTimerQueries.push({query:this.activeGpuTimerQuery,frameId:this.frameId}),this.activeGpuTimerQuery=null)}},{key:"pollGpuTimerQueries",value:function(){if(this.pendingGpuTimerQueries.length!==0){var t=this.webGLContext,r=this.gpuTimerExt;if(!r){this.pendingGpuTimerQueries.forEach(function(c){var h=c.query;return t.deleteQuery(h)}),this.pendingGpuTimerQueries=[];return}var i=t.getParameter(r.GPU_DISJOINT_EXT),o=[],s=H(this.pendingGpuTimerQueries),l;try{for(s.s();!(l=s.n()).done;){var u=l.value;if(!t.getQueryParameter(u.query,t.QUERY_RESULT_AVAILABLE)){o.push(u);continue}if(!i){var d=t.getQueryParameter(u.query,t.QUERY_RESULT);console.log("[sigma] DEBUG_gpuTimerQueries: frame #".concat(u.frameId," GPU time = ").concat((d/1e6).toFixed(2),"ms"))}t.deleteQuery(u.query)}}catch(c){s.e(c)}finally{s.f()}this.pendingGpuTimerQueries=o}}},{key:"postEvaluateNode",value:function(t,r,i){var o=t;o.x===void 0&&(o.x=r.x),o.y===void 0&&(o.y=r.y),t.highlighted=i.isHighlighted;for(var s=0,l=this.nodeVariableEntries.length;s<l;s++){var u,d,c=oe(this.nodeVariableEntries[s],2),h=c[0],f=c[1];o[h]=(u=(d=o[h])!==null&&d!==void 0?d:r[h])!==null&&u!==void 0?u:f.default}}},{key:"addNode",value:function(t){var r=this.internals.graph.getNodeAttributes(t),i=this.stateManager.getNodeState(t),o=this.internals.nodeDataCache[t]||{};if(Er(this.stylesDeclaration.nodes,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateNode(o,r,i),this.nodeReducer){var s=this.nodeReducer(t,o,r,i,this.stateManager.graphState,this.internals.graph);o=$($({},o),s)}if(typeof o.x!="number"||typeof o.y!="number")throw new Error('Sigma: could not find a valid position (x, y) for node "'.concat(t,'". ')+"Provide coordinates via node attributes, styles, or a nodeReducer.");this.internals.nodeShapeMap?(!o.shape||!(o.shape in this.internals.nodeShapeMap))&&(o.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(o.shape=this.nodeShapeSlug),this.internals.nodeDataCache[t]=o,this.nodeGraphCoords[t]={x:o.x,y:o.y},Gt(this.internals.nodesWithForcedLabels,t,Et(o)),Gt(this.internals.nodesWithBackdrop,t,wr(o)),this.itemBuckets.nodes.set(t,o.depth)}},{key:"updateNode",value:function(t){this.addNode(t);var r=this.internals.nodeDataCache[t];this.normalizationFunction.applyTo(r)}},{key:"removeNode",value:function(t){this.itemBuckets.nodes.remove(t),delete this.internals.nodeDataCache[t],delete this.nodeGraphCoords[t],delete this.nodeProgramIndex[t],this.internals.dragManager.removeNode(t),this.stateManager.removeNode(t),this.internals.nodesWithForcedLabels.delete(t),this.internals.nodesWithBackdrop.delete(t)}},{key:"postEvaluateEdge",value:function(t,r){for(var i=t,o=0,s=this.edgeVariableEntries.length;o<s;o++){var l,u,d=oe(this.edgeVariableEntries[o],2),c=d[0],h=d[1];i[c]=(l=(u=i[c])!==null&&u!==void 0?u:r[c])!==null&&l!==void 0?l:h.default}}},{key:"applyEdgeSpread",value:function(t,r,i){var o;if(!(i.parallelCount<=1)){var s=this.internals.graph.source(t),l=this.internals.graph.target(t),u=s===l,d=u?r.selfLoopPath||r.path:r.parallelPath||r.path,c=d?this.edgePathsByName.get(d):void 0;if(c!=null&&c.spread){var h=(o=r.parallelSpread)!==null&&o!==void 0?o:.25,f=c.spread.compute(i.parallelIndex,i.parallelCount,h);!u&&this.internals.graph.isDirected(t)&&s>l&&(f=-f),r[c.spread.variable]=f}}}},{key:"addEdge",value:function(t){var r=this.internals.graph.getEdgeAttributes(t),i=this.stateManager.getEdgeState(t),o={};if(Sr(this.stylesDeclaration.edges,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateEdge(o,r),this.edgeReducer){var s=this.edgeReducer(t,o,r,i,this.stateManager.graphState,this.internals.graph);o=$($({},o),s)}this.applyEdgeSpread(t,o,i),this.internals.edgeDataCache[t]=o,Gt(this.internals.edgesWithForcedLabels,t,Et(o)),this.itemBuckets.edges.set(t,o.depth)}},{key:"updateEdge",value:function(t){this.addEdge(t)}},{key:"removeEdge",value:function(t){this.itemBuckets.edges.remove(t),delete this.internals.edgeDataCache[t],delete this.edgeProgramIndex[t],delete this.edgeTextureIndexCache[t],this.internals.edgeDataTexture.free(t),this.stateManager.removeEdge(t),this.internals.edgesWithForcedLabels.delete(t)}},{key:"clearNodeIndices",value:function(){this.labelRenderer.resetLabelGrid(),this.autoRescaleFrozen||(this.nodeExtent={x:[0,1],y:[0,1]}),this.internals.nodeDataCache={},this.nodeGraphCoords={},this.edgeProgramIndex={},this.internals.nodesWithForcedLabels.clear(),this.internals.nodesWithBackdrop.clear(),this.prevNodeVisibilities={},this.itemBuckets.nodes.clearAll(),this.depthRanges.nodes={},this.nodeBaseDepth={}}},{key:"clearEdgeIndices",value:function(){this.internals.edgeDataCache={},this.edgeProgramIndex={},this.edgeTextureIndexCache={},this.internals.edgesWithForcedLabels.clear(),Xr(this.pickingState,"edge"),this.itemBuckets.edges.clearAll(),this.depthRanges.edges={},this.edgeBaseDepth={},this.edgeGroups.clear()}},{key:"clearIndices",value:function(){this.clearEdgeIndices(),this.clearNodeIndices()}},{key:"clearNodeState",value:function(){this.labelRenderer.resetFrame(),this.internals.nodesWithBackdrop.clear(),this.internals.dragManager.clear(),this.autoRescaleFrozen=!1,this.stateManager.clearNodes()}},{key:"clearEdgeState",value:function(){this.labelRenderer.clearEdgeLabels(),this.stateManager.clearEdges()}},{key:"clearState",value:function(){this.clearEdgeState(),this.clearNodeState(),this.stateManager.resetGraphState()}},{key:"addNodeToProgram",value:function(t,r){var i,o=this.internals.nodeDataCache[t];this.internals.nodeDataTexture.allocate(t),(i=this.internals.nodeDataTexture).updateNode.apply(i,[t,o.x,o.y,o.size,this.getNodeShapeId(o)].concat(J(Ra(o)),[o.color]));var s=this.internals.nodeDataTexture.getIndex(t);this.nodeProgram.process(Bt(this.pickingState,"node",t),r,o,s,t),this.nodeProgramIndex[t]=r}},{key:"addEdgeToProgram",value:function(t,r){var i,o,s=this.internals.edgeDataCache[t],l=this.internals.graph.source(t),u=this.internals.graph.target(t),d=this.internals.edgeDataTexture.allocate(t);this.edgeTextureIndexCache[t]=d;var c=l===u,h=!c&&((i=(o=this.stateManager.getEdgeState(t))===null||o===void 0?void 0:o.parallelCount)!==null&&i!==void 0?i:1)>1,f=this.edgeProgram.resolveEdgeIds(s,c,h),g=f.pathId,b=f.headId,m=f.tailId,p=f.headLengthRatio,v=f.tailLengthRatio;this.internals.edgeDataTexture.updateEdge(t,this.internals.nodeDataTexture.getIndex(l),this.internals.nodeDataTexture.getIndex(u),s.size,p,v,g,b,m),this.edgeProgram.process(Bt(this.pickingState,"edge",t),r,this.internals.nodeDataCache[l],this.internals.nodeDataCache[u],s,d),this.edgeProgramIndex[t]=r}},{key:"getRenderParams",value:function(){return{frameId:this.frameId,matrix:this.matrix,invMatrix:this.invMatrix,width:this.width,height:this.height,pixelRatio:this.internals.pixelRatio,zoomRatio:this.camera.ratio,cameraAngle:this.camera.angle,sizeRatio:1/this.scaleSize(),correctionRatio:this.correctionRatio,downSizingRatio:this.internals.settings.pickingDownSizingRatio,minEdgeThickness:this.internals.settings.minEdgeThickness,antiAliasingFeather:this.internals.settings.antiAliasingFeather,nodePickingPadding:this.internals.settings.nodePickingPadding,edgePickingPadding:this.internals.settings.edgePickingPadding,labelPickingPadding:this.internals.settings.labelPickingPadding,nodeDataTextureUnit:tl,nodeDataTextureWidth:this.internals.nodeDataTexture.getTextureWidth(),nodeFrameTextureUnit:el,nodeFrameTextureWidth:this.internals.nodeFrameTexture.getTextureWidth(),edgeDataTextureUnit:nl,edgeDataTextureWidth:this.internals.edgeDataTexture.getTextureWidth(),edgeFrameTextureUnit:Js,edgeFrameTextureWidth:this.internals.edgeFrameTexture.getTextureWidth(),pickingFrameBuffer:this.pickingFrameBuffer,labelPixelSnapping:this.internals.settings.labelPixelSnapping?1:0}}},{key:"getStagePadding",value:function(){var t=this.internals.settings,r=t.stagePadding,i=t.autoRescale;return i&&r||0}},{key:"getLayerElement",value:function(t){if(t==="mouse")return this.mouseLayer;var r=this.extraElements[t];if(!r)throw new Error('Sigma: layer "'.concat(t,'" does not exist'));return r}},{key:"initWebGLContext",value:function(){var t=this,r=this.createWebGLContext("stage");this.stageCanvas=this.extraElements.stage,this.webGLContext=r,this.stageCanvas.addEventListener("webglcontextlost",function(i){t.webGLContext&&(i.preventDefault(),t.contextLost=!0,t.renderFrame&&(cancelAnimationFrame(t.renderFrame),t.renderFrame=null),t.gpuTimerExt=void 0,t.activeGpuTimerQuery=null,t.pendingGpuTimerQueries=[],t.emit("webglContextLost"))}),this.stageCanvas.addEventListener("webglcontextrestored",function(){requestAnimationFrame(function(){t.webGLContext&&!t.webGLContext.isContextLost()&&t.restoreWebGLContext()})}),this.initPickingFramebuffer()}},{key:"initPickingFramebuffer",value:function(){var t=this.webGLContext,r=t.createFramebuffer();if(!r)throw new Error("Sigma: cannot create picking frame buffer");t.bindFramebuffer(t.FRAMEBUFFER,r);var i=t.createTexture();if(!i)throw new Error("Sigma: cannot create picking texture");t.bindTexture(t.TEXTURE_2D,i),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,i,0);var o=t.createRenderbuffer();if(!o)throw new Error("Sigma: cannot create picking depth buffer");if(t.bindRenderbuffer(t.RENDERBUFFER,o),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT16,1,1),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,o),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("Sigma: picking framebuffer is not complete");t.bindFramebuffer(t.FRAMEBUFFER,null),this.pickingFrameBuffer=r,this.pickingTexture=i,this.pickingDepthBuffer=o}},{key:"initPrograms",value:function(t,r){var i=this,o=this.webGLContext,s=ks(o,this.pickingFrameBuffer,i,t?.nodes,r.antialiasNodes),l=s.nodeProgram,u=s.labelProgram,d=s.backdropProgram,c=s.labelBackgroundProgram,h=s.attachmentProgram,f=s.framePass,g=s.shapeSlug,b=s.shapeNameToIndex,m=s.shapeGlobalIds,p=s.variables;this.nodeProgram=l,this.nodeFramePass=f,this.nodeVariableEntries=Object.entries(p),g&&(this.nodeShapeSlug=g);var v=Ps(o,this.pickingFrameBuffer,i,t?.edges,r.antialiasEdges,t?.nodes),y=v.edgeProgram,T=v.createLabelPrograms,_=v.framePass,E=v.variables,A=v.paths;return this.createEdgeLabelPrograms=T,this.edgeProgram=y,this.edgeFramePass=_,this.edgeVariableEntries=Object.entries(E),this.edgePathsByName=new Map(A.map(function(R){return[R.name,R]})),{labelProgram:u,edgeLabelProgram:null,edgeLabelBackgroundProgram:null,backdropProgram:d,labelBackgroundProgram:c,attachmentProgram:h,nodeShapeMap:b??null,nodeGlobalShapeIds:m??null}}},{key:"restoreWebGLContext",value:function(){var t,r,i,o,s,l=this.internals;this.initPickingFramebuffer(),(t=l.nodeDataTexture)===null||t===void 0||t.restore(),(r=l.nodeFrameTexture)===null||r===void 0||r.restore(),(i=l.edgeDataTexture)===null||i===void 0||i.restore(),(o=l.edgeFrameTexture)===null||o===void 0||o.restore(),(s=l.attachmentManager)===null||s===void 0||s.restore(),l.hoverResolver.reset(),Object.assign(l,this.initPrograms(l.primitives,l.settings));var u=H(this.customLayerPrograms.values()),d;try{for(u.s();!(d=u.n()).done;){var c=d.value;c.program.kill(),c.program=c.factory(this.webGLContext)}}catch(h){u.e(h)}finally{u.f()}this.contextLost=!1,this.emit("webglContextRestored"),this.refresh()}},{key:"createLayer",value:function(t,r){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.extraElements[t])throw new Error('Sigma: a layer named "'.concat(t,'" already exists'));var o=un(r,{position:"absolute"},{class:"sigma-".concat(t)});return i.style&&Object.assign(o.style,i.style),this.extraElements[t]=o,"beforeLayer"in i&&i.beforeLayer?this.getLayerElement(i.beforeLayer).before(o):"afterLayer"in i&&i.afterLayer?this.getLayerElement(i.afterLayer).after(o):this.container.appendChild(o),o}},{key:"createCanvas",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.createLayer(t,"canvas",r)}},{key:"createWebGLContext",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=this.createCanvas(t,r);r.hidden&&i.remove();var o=i.getContext("webgl2",$({preserveDrawingBuffer:!1,antialias:!1,depth:!0},r));if(!o)throw new Error("Sigma: WebGL 2 is not supported by your browser. Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");return o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o}},{key:"killLayer",value:function(t){if(t==="stage"||t==="mouse")throw new Error('Sigma: cannot kill built-in layer "'.concat(t,'"'));var r=this.extraElements[t];if(!r)throw new Error("Sigma: cannot kill layer ".concat(t,", which does not exist"));return r.remove(),delete this.extraElements[t],this}},{key:"getWebGLContext",value:function(){if(!this.webGLContext)throw new Error("Sigma: WebGL context is not available");return this.webGLContext}},{key:"getNodeDataTexture",value:function(){if(!this.internals.nodeDataTexture)throw new Error("Sigma: node data texture is not available");return this.internals.nodeDataTexture}},{key:"getNormalizationFunction",value:function(){return this.normalizationFunction}},{key:"addCustomLayerProgram",value:function(t,r,i){var o;if(!this.depthLayers.includes(r))throw new Error('Sigma: cannot add custom layer program at depth "'.concat(r,'", ')+"it must be declared in primitives.depthLayers. Current layers: ".concat(this.depthLayers.join(", ")));(o=this.customLayerPrograms.get(t))===null||o===void 0||o.program.kill();var s=i(this.webGLContext);return this.customLayerPrograms.set(t,{depth:r,factory:i,program:s}),s.cacheData&&s.cacheData(),this.scheduleRender(),this}},{key:"removeCustomLayerProgram",value:function(t){var r=this.customLayerPrograms.get(t);return r&&(r.program.kill(),this.customLayerPrograms.delete(t),this.scheduleRender()),this}},{key:"getCamera",value:function(){return this.camera}},{key:"setCamera",value:function(t){return this.camera.cancelAnimation(),this.unbindCameraHandlers(),this.camera=t,this.bindCameraHandlers(),this.scheduleRender(),this}},{key:"getContainer",value:function(){return this.container}},{key:"getGraph",value:function(){return this.internals.graph}},{key:"setGraph",value:function(t){return t===this.internals.graph?this:(this.stateManager.pruneNodes(function(r){return t.hasNode(r)}),this.stateManager.pruneEdges(function(r){return t.hasEdge(r)}),this.unbindGraphHandlers(),this.checkEdgesEventsFrame!==null&&(cancelAnimationFrame(this.checkEdgesEventsFrame),this.checkEdgesEventsFrame=null),this.internals.graph=t,this.autoRescaleFrozen=!1,this.bindGraphHandlers(),this.refresh(),this)}},{key:"getMouseCaptor",value:function(){return this.mouseCaptor}},{key:"getTouchCaptor",value:function(){return this.touchCaptor}},{key:"getDimensions",value:function(){return{width:this.width,height:this.height}}},{key:"getGraphDimensions",value:function(){var t=this.customBBox||this.nodeExtent;return{width:t.x[1]-t.x[0]||1,height:t.y[1]-t.y[0]||1}}},{key:"getNodeDisplayData",value:function(t){var r=this.internals.nodeDataCache[t];return r?Object.assign({},r):void 0}},{key:"getEdgeDisplayData",value:function(t){var r=this.internals.edgeDataCache[t];return r?Object.assign({},r):void 0}},{key:"getNodeState",value:function(t){return this.stateManager.getNodeState(t)}},{key:"getEdgeState",value:function(t){return this.stateManager.getEdgeState(t)}},{key:"getGraphState",value:function(){return this.stateManager.getGraphState()}},{key:"setNodeState",value:function(t,r){return this.stateManager.setNodeState(t,r),this}},{key:"setEdgeState",value:function(t,r){return this.stateManager.setEdgeState(t,r),this}},{key:"setGraphState",value:function(t){return this.stateManager.setGraphState(t),this}},{key:"_setPanning",value:function(t){this.stateManager.setGraphState({isPanning:t})}},{key:"_setZooming",value:function(t){this.stateManager.setGraphState({isZooming:t})}},{key:"_hasNodeDrag",value:function(){var t=this.internals.dragManager;return!!(t.pendingNode||t.session)}},{key:"_showGestureHint",value:function(t){var r=this.internals.settings;r.gestureTarget==="shared"&&(this.gestureHint=this.gestureHint||new Mf(this.container),this.gestureHint.show(t,r))}},{key:"setNodesState",value:function(t,r){return this.stateManager.setNodesState(t,r),this}},{key:"setEdgesState",value:function(t,r){return this.stateManager.setEdgesState(t,r),this}},{key:"updateContainerCursor",value:function(){var t=this.stateManager.hovered,r=this.resolvedStageStyle.cursor||"";this.container.style.cursor=t&&Sf(this.internals,t)||r}},{key:"refreshStageStyle",value:function(){this.resolvedStageStyle=Rr(this.stylesDeclaration.stage,this.stateManager.graphState),this.resolvedStageStyle.background!==void 0&&(this.container.style.backgroundColor=this.resolvedStageStyle.background),this.updateContainerCursor()}},{key:"getNodeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedNodeLabels)}},{key:"getEdgeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedEdgeLabels)}},{key:"getSettings",value:function(){return $({},this.internals.settings)}},{key:"getSetting",value:function(t){return this.internals.settings[t]}},{key:"getStyles",value:function(){return $({},this.stylesDeclaration)}},{key:"getPrimitives",value:function(){return $({},this.internals.primitives)}},{key:"setSetting",value:function(t,r){return this.internals.settings[t]=r,Da(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"updateSetting",value:function(t,r){return this.setSetting(t,r(this.internals.settings[t])),this}},{key:"setSettings",value:function(t){return this.internals.settings=$($({},this.internals.settings),t),Da(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"resize",value:function(t){var r=this.width,i=this.height;if(this.width=this.container.offsetWidth,this.height=this.container.offsetHeight,this.internals.pixelRatio=Nn(),this.width===0)if(this.internals.settings.allowInvalidContainer)this.width=1;else throw new Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(this.height===0)if(this.internals.settings.allowInvalidContainer)this.height=1;else throw new Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(!t&&r===this.width&&i===this.height)return this;this.labelRenderer.labelsDirty=!0;for(var o=0,s=[this.mouseLayer].concat(J(Object.values(this.extraElements)));o<s.length;o++){var l=s[o];l.style.width=this.width+"px",l.style.height=this.height+"px"}return this.webGLContext&&(this.stageCanvas.setAttribute("width",this.width*this.internals.pixelRatio+"px"),this.stageCanvas.setAttribute("height",this.height*this.internals.pixelRatio+"px"),this.webGLContext.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio)),this.emit("resize"),this}},{key:"clear",value:function(){return this.emit("beforeClear"),this.webGLContext.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER,null),this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT),this.emit("afterClear"),this}},{key:"scheduleStateRefresh",value:function(){this.needToRefreshState=!0,this.scheduleRender()}},{key:"refreshState",value:function(){var t=this,r;this.stateManager.flushGraphStateFlags();var i=this.stateManager.graphStateChanged&&this.internals.nodeStyleAnalysis.dependency==="graph-state",o=this.stateManager.graphStateChanged&&this.edgeStyleAnalysis.dependency==="graph-state",s=!1;if(i)this.internals.graph.forEachNode(function(g){t.refreshNodeState(g)&&(s=!0)});else if(this.internals.nodeStyleAnalysis.dependency!=="static"){var l=H(this.stateManager.dirtyNodes),u;try{for(l.s();!(u=l.n()).done;){var d=u.value;this.refreshNodeState(d)&&(s=!0)}}catch(g){l.e(g)}finally{l.f()}}if(o)this.internals.graph.forEachEdge(function(g){t.refreshEdgeState(g)&&(s=!0)});else if(this.edgeStyleAnalysis.dependency!=="static"){var c=H(this.stateManager.dirtyEdges),h;try{for(c.s();!(h=c.n()).done;){var f=h.value;this.refreshEdgeState(f)&&(s=!0)}}catch(g){c.e(g)}finally{c.f()}}this.stateManager.graphStateChanged&&(r=this.stylesDeclaration)!==null&&r!==void 0&&r.stage&&this.refreshStageStyle(),this.stateManager.clearDirtyTracking(),s&&(this.pendingProcess="full")}},{key:"refreshNodeState",value:function(t){var r=this.internals.nodeDataCache[t];if(!r||this.nodeReducer){var i,o,s,l,u=(i=this.internals.nodeDataCache[t])===null||i===void 0?void 0:i.depth,d=(o=this.internals.nodeDataCache[t])===null||o===void 0?void 0:o.zIndex,c=(s=this.internals.nodeDataCache[t])===null||s===void 0?void 0:s.labelAttachment;this.updateNode(t);var h=this.internals.nodeDataCache[t];this.internals.attachmentManager&&h.labelAttachment!==c&&this.internals.attachmentManager.invalidateNode(t);var f;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&h.shape&&h.shape in this.internals.nodeShapeMap?f=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[h.shape]]:f=Un(h.shape||"circle"),(l=this.internals.nodeDataTexture).updateNode.apply(l,[t,h.x,h.y,h.size,f].concat(J(Ra(h)),[h.color])),u&&h.depth!==u&&this.updateNodeDepthRanges(t,u,h.depth);var g=this.nodeProgramIndex[t];return g!==void 0&&(this.addNodeToProgram(t,g),this.nodeProgram.invalidateBuffers()),d!==void 0&&h.zIndex!==d}var b=this.internals.graph.getNodeAttributes(t),m=this.stateManager.getNodeState(t),p=r.size,v=r.shape,y=r.depth,T=r.zIndex,_=r.labelAttachment,E=r.rotationAlignment,A=r.labelRotationAlignment,R=r.color;Er(this.stylesDeclaration.nodes,b,m,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateNode(r,b,m);var S=this.nodeGraphCoords[t],L=r.x!==S.x||r.y!==S.y;if(L&&(S.x=r.x,S.y=r.y),this.normalizationFunction.applyTo(r),this.internals.nodeShapeMap?(!r.shape||!(r.shape in this.internals.nodeShapeMap))&&(r.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(r.shape=this.nodeShapeSlug),this.internals.attachmentManager&&r.labelAttachment!==_&&this.internals.attachmentManager.invalidateNode(t),Gt(this.internals.nodesWithForcedLabels,t,Et(r)),Gt(this.internals.nodesWithBackdrop,t,wr(r)),L||r.size!==p||r.shape!==v||r.rotationAlignment!==E||r.labelRotationAlignment!==A||r.color!==R){var N,C;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&r.shape&&r.shape in this.internals.nodeShapeMap?C=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[r.shape]]:C=Un(r.shape||"circle"),(N=this.internals.nodeDataTexture).updateNode.apply(N,[t,r.x,r.y,r.size,C].concat(J(Ra(r)),[r.color]))}this.itemBuckets.nodes.set(t,r.depth),r.depth!==y&&this.updateNodeDepthRanges(t,y,r.depth);var I=this.nodeProgramIndex[t];return I!==void 0&&(this.addNodeToProgram(t,I),this.nodeProgram.invalidateBuffers()),r.zIndex!==T}},{key:"refreshEdgeState",value:function(t){var r=this.internals.edgeDataCache[t];if(!r||this.edgeReducer){var i=r?.depth,o=r?.zIndex;this.updateEdge(t);var s=this.internals.edgeDataCache[t];i&&s.depth!==i&&this.updateEdgeDepthRanges(t,i,s.depth);var l=this.edgeProgramIndex[t];return l!==void 0&&(this.addEdgeToProgram(t,l),this.edgeProgram.invalidateBuffers()),o!==void 0&&s.zIndex!==o}var u=this.internals.graph.getEdgeAttributes(t),d=this.stateManager.getEdgeState(t),c=r.depth,h=r.zIndex,f=r.size,g=r.path,b=r.selfLoopPath,m=r.parallelPath,p=r.head,v=r.tail;Sr(this.stylesDeclaration.edges,u,d,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateEdge(r,u),this.applyEdgeSpread(t,r,d),Gt(this.internals.edgesWithForcedLabels,t,Et(r)),this.itemBuckets.edges.set(t,r.depth),r.depth!==c&&this.updateEdgeDepthRanges(t,c,r.depth);var y=this.edgeProgramIndex[t];if(y!==void 0){var T=r.size!==f||r.path!==g||r.selfLoopPath!==b||r.parallelPath!==m||r.head!==p||r.tail!==v;if(T)this.addEdgeToProgram(t,y),this.edgeProgram.invalidateBuffers();else{var _=this.internals.graph.source(t),E=this.internals.graph.target(t),A=this.internals.nodeDataCache[_],R=this.internals.nodeDataCache[E],S=this.edgeTextureIndexCache[t];this.edgeProgram.process(Bt(this.pickingState,"edge",t),y,A,R,r,S),this.edgeProgram.invalidateBuffers()}}return r.zIndex!==h}},{key:"refresh",value:function(t){var r=this,i=t?.skipIndexation!==void 0?t?.skipIndexation:!1,o=t?.schedule!==void 0?t.schedule:!1,s=!t||!t.partialGraph;if(s)this.clearEdgeIndices(),this.clearNodeIndices(),this.internals.graph.forEachNode(function(A){return r.addNode(A)}),this.edgeGroups.rebuild(),this.internals.graph.forEachEdge(function(A){return r.addEdge(A)}),this.pendingProcess="full";else{for(var l,u,d=((l=t.partialGraph)===null||l===void 0?void 0:l.nodes)||[],c=0,h=d?.length||0;c<h;c++){var f,g,b=""+d[c],m=(f=this.internals.nodeDataCache[b])===null||f===void 0?void 0:f.labelAttachment;if(this.updateNode(b),this.internals.attachmentManager&&((g=this.internals.nodeDataCache[b])!==null&&g!==void 0&&g.labelAttachment||m)&&this.internals.attachmentManager.invalidateNode(b),i){var p=this.nodeProgramIndex[b];if(p===void 0)throw new Error('Sigma: node "'.concat(b,`" can't be repaint`));this.addNodeToProgram(b,p)}}i&&d.length>0&&(this.nodeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0);for(var v=(t==null||(u=t.partialGraph)===null||u===void 0?void 0:u.edges)||[],y=0,T=v.length;y<T;y++){var _=""+v[y];if(this.updateEdge(_),i){var E=this.edgeProgramIndex[_];if(E===void 0)throw new Error('Sigma: edge "'.concat(_,`" can't be repaint`));this.addEdgeToProgram(_,E)}}i&&v.length>0&&(this.edgeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0),!i&&this.pendingProcess!=="full"&&(this.pendingProcess=v.length>0?"full":"nodes")}return o?this.scheduleRender():this.render(),this}},{key:"scheduleRender",value:function(){var t=this;return this.renderFrame||(this.renderFrame=requestAnimationFrame(function(){t.render()})),this}},{key:"scheduleRefresh",value:function(t){return this.refresh($($({},t),{},{schedule:!0}))}},{key:"getViewportZoomedState",value:function(t,r){var i=this.camera.getState(),o=i.ratio,s=i.angle,l=i.x,u=i.y,d=this.internals.settings,c=d.minCameraRatio,h=d.maxCameraRatio;typeof h=="number"&&(r=Math.min(r,h)),typeof c=="number"&&(r=Math.max(r,c));var f=r/o,g={x:this.width/2,y:this.height/2},b=this.viewportToFramedGraph(t),m=this.viewportToFramedGraph(g);return{angle:s,x:(b.x-m.x)*(1-f)+l,y:(b.y-m.y)*(1-f)+u,ratio:r}}},{key:"viewRectangle",value:function(){var t=this.viewportToFramedGraph({x:0,y:0}),r=this.viewportToFramedGraph({x:this.width,y:0}),i=this.viewportToFramedGraph({x:0,y:this.height});return{x1:t.x,y1:t.y,x2:r.x,y2:r.y,height:r.y-i.y}}},{key:"framedGraphToViewport",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?_t(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding()):this.matrix),s=an(o,t);return{x:(1+s.x)*this.width/2,y:(1-s.y)*this.height/2}}},{key:"viewportToFramedGraph",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?_t(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding(),!0):this.invMatrix),s=an(o,{x:t.x/this.width*2-1,y:1-t.y/this.height*2});return isNaN(s.x)&&(s.x=0),isNaN(s.y)&&(s.y=0),s}},{key:"viewportToGraph",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.normalizationFunction.inverse(this.viewportToFramedGraph(t,r))}},{key:"graphToViewport",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.framedGraphToViewport(this.normalizationFunction(t),r)}},{key:"graphToFramedGraph",value:function(t){return this.normalizationFunction(t)}},{key:"framedGraphToGraph",value:function(t){return this.normalizationFunction.inverse(t)}},{key:"getGraphToViewportRatio",value:function(){var t={x:0,y:0},r={x:1,y:1},i=Math.sqrt(Math.pow(t.x-r.x,2)+Math.pow(t.y-r.y,2)),o=this.graphToViewport(t),s=this.graphToViewport(r),l=Math.sqrt(Math.pow(o.x-s.x,2)+Math.pow(o.y-s.y,2));return l/i}},{key:"computeNodeExtent",value:function(){var t=this.nodeGraphCoords,r=Object.keys(t);if(!r.length)return{x:[0,1],y:[0,1]};for(var i=1/0,o=-1/0,s=1/0,l=-1/0,u=0,d=r.length;u<d;u++){var c=t[r[u]],h=c.x,f=c.y;h<i&&(i=h),h>o&&(o=h),f<s&&(s=f),f>l&&(l=f)}return{x:[i,o],y:[s,l]}}},{key:"getBBox",value:function(){return this.nodeExtent}},{key:"getCustomBBox",value:function(){return this.customBBox}},{key:"setCustomBBox",value:function(t){return this.customBBox=t,this.scheduleRender(),this}},{key:"kill",value:function(){var t,r,i,o,s;this.emit("kill"),this.removeAllListeners(),this.camera.cancelAnimation(),this.unbindCameraHandlers(),window.removeEventListener("resize",this.activeListeners.handleResize),this.mouseCaptor.kill(),this.touchCaptor.kill(),this.internals.hoverResolver.kill(),this.unbindGraphHandlers(),this.clearIndices(),this.clearState(),this.internals.nodeDataCache={},this.internals.edgeDataCache={},this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null);for(var l=this.container;l.firstChild;)l.removeChild(l.firstChild);this.nodeProgram.kill(),this.nodeFramePass.kill(),this.edgeProgram.kill(),this.edgeFramePass.kill(),this.internals.labelProgram.kill(),(t=this.internals.edgeLabelProgram)===null||t===void 0||t.kill(),(r=this.internals.edgeLabelBackgroundProgram)===null||r===void 0||r.kill(),this.internals.backdropProgram.kill(),this.internals.labelBackgroundProgram.kill(),(i=this.internals.attachmentProgram)===null||i===void 0||i.kill(),(o=this.internals.attachmentManager)===null||o===void 0||o.kill(),this.internals.attachmentProgram=null,this.internals.attachmentManager=null;var u=H(this.customLayerPrograms.values()),d;try{for(u.s();!(d=u.n()).done;){var c=d.value.program;c.kill()}}catch(g){u.e(g)}finally{u.f()}if(this.customLayerPrograms.clear(),this.sdfAtlas&&(this.sdfAtlas=null),this.internals.nodeDataTexture&&(this.internals.nodeDataTexture.kill(),this.internals.nodeDataTexture=null),this.internals.nodeFrameTexture&&(this.internals.nodeFrameTexture.kill(),this.internals.nodeFrameTexture=null),this.internals.edgeDataTexture&&(this.internals.edgeDataTexture.kill(),this.internals.edgeDataTexture=null),this.internals.edgeFrameTexture&&(this.internals.edgeFrameTexture.kill(),this.internals.edgeFrameTexture=null),this.webGLContext){var h;(h=this.webGLContext.getExtension("WEBGL_lose_context"))===null||h===void 0||h.loseContext(),this.webGLContext=null}(s=this.gestureHint)===null||s===void 0||s.kill(),this.gestureHint=null,this.mouseLayer.remove();for(var f in this.extraElements)this.extraElements[f].remove();this.extraElements={}}},{key:"scaleSize",value:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.camera.ratio;return t/this.internals.settings.zoomToSizeRatioFunction(r)*(this.getSetting("itemSizesReference")==="positions"?r*this.graphToViewportRatio:1)}},{key:"getStageCanvas",value:function(){return this.stageCanvas}},{key:"getMouseLayer",value:function(){return this.mouseLayer}}])})(Sa),sl=jf;var zp=et(Xt());function ll(n,a){return typeof n=="number"?n:(ae(n)==="object"&&n!==null&&"attribute"in n,a)}function cl(n){var a=n??{},e=a.cornerRadius,t=a.rotation,r=ll(e,0),i=ll(t,0),o=`
`.concat($n,`
float sdf_square(vec2 uv, float size, float cornerRadius, float rotation) {
  // Apply rotation if needed
  vec2 p = uv;
  if (rotation != 0.0) {
    p = rotate2D(rotation) * p;
  }

  // Distance to box with given corner radius
  // Based on Inigo Quilez's box SDF: https://iquilezles.org/articles/distfunctions2d/
  vec2 d = abs(p) - vec2(size - cornerRadius);
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - cornerRadius;
}
`);return{name:"square",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}function ul(n,a){return typeof n=="number"?n:(ae(n)==="object"&&n!==null&&"attribute"in n,a)}function hl(n){var a=n??{},e=a.cornerRadius,t=a.rotation,r=ul(e,0),i=ul(t,0),o=`
`.concat($n,`
float sdf_triangle(vec2 uv, float size, float cornerRadius, float rotation) {
  // Apply rotation if needed
  vec2 p = uv;
  if (rotation != 0.0) {
    p = rotate2D(rotation) * p;
  }

  // Equilateral triangle SDF
  // Based on Inigo Quilez's triangle SDF: https://iquilezles.org/articles/distfunctions2d/
  //
  // The IQ formula uses parameter 'r' where the triangle has width = 2r.
  // For circumradius R (distance from centroid to vertex):
  //   R = r * 2 / sqrt(3), so r = R * sqrt(3) / 2
  const float k = sqrt(3.0);
  float r = size * k / 2.0;

  p.x = abs(p.x) - r;
  p.y = p.y + r / k;
  if (p.x + k * p.y > 0.0) {
    p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.0;
  }
  p.x -= clamp(p.x, -2.0 * r, 0.0);
  float dist = -length(p) * sign(p.y);

  // Apply corner radius if specified
  if (cornerRadius > 0.0) {
    dist = dist + cornerRadius;
  }

  return dist;
}
`);return{name:"triangle",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:.5}}function dl(n,a){return typeof n=="number"?n:(ae(n)==="object"&&n!==null&&"attribute"in n,a)}function fl(n){var a=n??{},e=a.cornerRadius,t=a.rotation,r=dl(e,0),i=dl(t,0),o=`
`.concat($n,`
float sdf_diamond(vec2 uv, float size, float cornerRadius, float rotation) {
  // Apply rotation if needed
  vec2 p = uv;
  if (rotation != 0.0) {
    p = rotate2D(rotation) * p;
  }

  // Diamond SDF - using rhombus formula from Inigo Quilez
  // https://iquilezles.org/articles/distfunctions2d/
  // For a diamond (square rotated 45\xB0), b = (size, size)
  vec2 b = vec2(size, -size);
  p = abs(p);
  float h = clamp((dot(b, p) + b.y * b.y) / dot(b, b), 0.0, 1.0);
  p -= b * vec2(h, h - 1.0);
  float d = length(p) * sign(p.x);

  // Apply corner radius if specified
  if (cornerRadius > 0.0) {
    d = d + cornerRadius;
  }

  return d;
}
`);return{name:"diamond",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}var Xf="pixels",Yf="butt";function Kf(n){return n===void 0||n===!1?{tail:!1,head:!1}:n===!0?{tail:!0,head:!0}:n==="head"?{tail:!1,head:!0}:{tail:!0,head:!1}}function Zf(n){var a,e;return n===void 0?{tail:0,head:0}:typeof n=="number"?{tail:n,head:n}:{tail:(a=n.tail)!==null&&a!==void 0?a:0,head:(e=n.head)!==null&&e!==void 0?e:0}}function gl(n){var a,e,t,r,i,o,s,l=n??{},u=(a=l.dashColor)!==null&&a!==void 0?a:{attribute:"color"},d=(e=l.gapColor)!==null&&e!==void 0?e:0,c={dashSize:(t=l.dashSize)!==null&&t!==void 0?t:{value:10,mode:"pixels"},gapSize:(r=l.gapSize)!==null&&r!==void 0?r:{value:10,mode:"pixels"},dashOffset:(i=l.dashOffset)!==null&&i!==void 0?i:{value:0,mode:"pixels"}},h=(o=l.align)!==null&&o!==void 0?o:.5,f=(s=l.cap)!==null&&s!==void 0?s:Yf,g=Kf(l.solidExtremities),b=Zf(l.solidMargin),m=Gn(u,"dashColor"),p=[c.dashSize,c.gapSize,c.dashOffset].map(function(C){var I;return((I=C.mode)!==null&&I!==void 0?I:Xf)==="relative"?1:0}),v=[{name:"u_sizeMode",type:"vec3",value:p},{name:"u_align",type:"float",value:h},{name:"u_solidExtremities",type:"vec2",value:[g.tail?1:0,g.head?1:0]},{name:"u_solidMargin",type:"vec2",value:[b.tail,b.head]}],y=J(m.attributes),T=m.needsNodeColors,_;if(typeof d=="number")_="vec4(dashColor.rgb, dashColor.a * ".concat(_e(d),")");else{var E=Gn(d,"gapColor");_=E.glsl,y.push.apply(y,J(E.attributes)),T=T||E.needsNodeColors}var A=!("value"in c.dashSize),R=!("value"in c.gapSize),S=!("value"in c.dashOffset);["dashSize","gapSize","dashOffset"].forEach(function(C){if("value"in c[C])v.push({name:"u_".concat(C),type:"float",value:c[C].value});else{var I;y.push({name:"a_".concat(C),size:1,type:WebGL2RenderingContext.FLOAT,source:c[C].attribute}),v.push({name:"u_".concat(C),type:"float",value:(I=c[C].default)!==null&&I!==void 0?I:0})}});var L=function(I,k){return k?"(v_".concat(I," > 0.0 ? v_").concat(I," : u_").concat(I,")"):"u_".concat(I)},N=`
// Dashed pattern layer with antialiased boundaries
// Uniforms:
//   u_dashSize: size of each dash (or default when using attribute)
//   u_gapSize: size of gaps between dashes (or default when using attribute)
//   u_dashOffset: offset to shift the pattern (or default when using attribute)
//   u_sizeMode: vec3 indicating if values are thickness-relative (x=dash, y=gap, z=offset)
//   u_align: pattern alignment (0=start, 0.5=center, 1=end)
//   u_solidExtremities: vec2(tail, head) - 1.0 means solid, 0.0 means dashed
//   u_solidMargin: vec2(tail, head) - extra solid margin in pixels
`.concat(A?"// Varying: v_dashSize for per-edge dash size":"",`
`).concat(R?"// Varying: v_gapSize for per-edge gap size":"",`
`).concat(S?"// Varying: v_dashOffset for per-edge dash offset":"",`

vec4 layer_dashed(EdgeContext ctx) {
  // Dash color (straight alpha, matching v_color and blendOver)
  vec4 dashColor = `).concat(m.glsl,`;

  // Check for solid zones first (extremities and margins)
  // v_zone: 0=tail extremity, 1=body, 2=head extremity
  // v_tailLengthRatio and v_headLengthRatio give extremity lengths as ratio of thickness

  // Tail solid zone check
  if (u_solidExtremities.x > 0.5 && v_zone < 0.5) {
    // In tail extremity zone and solidExtremities.tail is enabled
    return dashColor;
  }
  // Head solid zone check
  if (u_solidExtremities.y > 0.5 && v_zone > 1.5) {
    // In head extremity zone and solidExtremities.head is enabled
    return dashColor;
  }

  // Compute extremity lengths in world units for margin calculation
  float tailExtremityLength = v_tailLengthRatio * ctx.thickness;
  float headExtremityLength = v_headLengthRatio * ctx.thickness;

  // Convert pixel margins to world units (same formula as thickness conversion)
  float tailMarginWorld = u_solidMargin.x * u_correctionRatio / u_sizeRatio;
  float headMarginWorld = u_solidMargin.y * u_correctionRatio / u_sizeRatio;

  // Tail margin check (margin starts after extremity zone)
  float tailSolidZone = (u_solidExtremities.x > 0.5 ? tailExtremityLength : 0.0) + tailMarginWorld;
  if (ctx.distanceFromSource < tailSolidZone) {
    return dashColor;
  }

  // Head margin check (margin starts before extremity zone)
  float headSolidZone = (u_solidExtremities.y > 0.5 ? headExtremityLength : 0.0) + headMarginWorld;
  if (ctx.distanceToTarget < headSolidZone) {
    return dashColor;
  }

  // Get dash size values (from attribute if available, otherwise uniform)
  float dashSizeValue = `).concat(L("dashSize",A),`;
  float gapSizeValue = `).concat(L("gapSize",R),`;
  float dashOffsetValue = `).concat(L("dashOffset",S),`;

  // Compute actual sizes (either in pixels converted to world units, or relative to thickness)
  float pixelToWorld = u_correctionRatio / u_sizeRatio;
  float dashSize = dashSizeValue * (u_sizeMode.x > 0.5 ? ctx.thickness : pixelToWorld);
  float gapSize = gapSizeValue * (u_sizeMode.y > 0.5 ? ctx.thickness : pixelToWorld);
  float dashOffset = dashOffsetValue * (u_sizeMode.z > 0.5 ? ctx.thickness : pixelToWorld);

  // Early return when no visible dash pattern:
  // - dashSize \u2248 0: no dashes to show, return transparent (let plain layer show through)
  // - gapSize \u2248 0: all dash/no gap, effectively solid, return transparent (let plain layer handle it)
  // Threshold scales with pixelToWorld so it stays ~0.1px regardless of zoom
  float dashThreshold = 0.1 * pixelToWorld;
  if (dashSize < dashThreshold || gapSize < dashThreshold) {
    return vec4(0.0);
  }

  // Pattern length is dash + gap
  float patternLength = dashSize + gapSize;

  // Adjust distances for solid zones (pattern starts after solid zones)
  float adjustedDistFromSource = ctx.distanceFromSource - tailSolidZone;
  float adjustedDistToTarget = ctx.distanceToTarget - headSolidZone;

  // Compute alignment anchor point
  // - align: 0 \u2192 anchor at start, pattern begins with a dash
  // - align: 1 \u2192 anchor at end, pattern ends with a dash
  // - align: 0.5 \u2192 anchor at center, pattern is symmetric
  float dashedLength = adjustedDistFromSource + adjustedDistToTarget;
  float anchorDist = u_align * dashedLength;

  // Position within the repeating pattern
  // By subtracting anchorDist, we ensure the anchor point maps to position 0 in the pattern
  // This avoids the unstable mod(dashedLength, patternLength) operation
  float posInPattern = mod(adjustedDistFromSource - anchorDist + dashOffset, patternLength);

  // Signed longitudinal distance to the nearest dash center, wrapping across
  // pattern repetitions so both dash edges antialias correctly
  float longFromCenter =
    mod(posInPattern - dashSize * 0.5 + patternLength * 0.5, patternLength) - patternLength * 0.5;

  // Compute signed distance field for the dash
  // Positive inside dash, negative inside gap
`).concat(f==="round"?`  // Capsule SDF: round caps carved inside the dash length, so a dash never
  // exceeds dashSize. Dashes shorter than the thickness degenerate to circles
  // (dots) of diameter dashSize.
  // ctx.sdf is 0 at the stroke boundary, so shift it back to centerline distance
  float transverse = ctx.sdf + ctx.thickness * 0.5;
  float capRadius = min(ctx.thickness, dashSize) * 0.5;
  float halfLength = dashSize * 0.5 - capRadius;
  vec2 q = vec2(max(abs(longFromCenter) - halfLength, 0.0), transverse);
  float sdf = capRadius - length(q);`:"  float sdf = dashSize * 0.5 - abs(longFromCenter);",`

  // Apply antialiasing using smoothstep
  // aaWidth is in world units, same as our distance
  float dashAlpha = smoothstep(-ctx.aaWidth, ctx.aaWidth, sdf);

  // Gap color (straight alpha, like the dash color)
  vec4 gapColor = `).concat(_,`;

  // Blend between gap and dash colors
  return mix(gapColor, dashColor, dashAlpha);
}
`);return{name:"dashed",glsl:N,uniforms:v,attributes:y,needsNodeColors:T}}function pl(n){var a=n??{},e=a.segments,t=e===void 0?16:e,r=`
// Compute control point from curvature
// Control point is placed perpendicular to the midpoint of source-target line
vec2 computeControlPoint(vec2 source, vec2 target, float curvature) {
  vec2 midpoint = 0.5 * (source + target);
  vec2 delta = target - source;
  // Perpendicular direction (rotated 90 degrees)
  vec2 perp = vec2(-delta.y, delta.x);
  float len = length(perp);
  if (len < 0.0001) return midpoint;
  perp = perp / len;
  // Offset by curvature * edge length
  return midpoint + perp * curvature * len;
}

// Position at parameter t \u2208 [0, 1]
vec2 path_curved_position(float t, vec2 source, vec2 target) {
  float curvature = v_curvature;
  vec2 control = computeControlPoint(source, target, curvature);
  float u = 1.0 - t;
  return u * u * source + 2.0 * u * t * control + t * t * target;
}

// Derivative of quadratic Bezier (for efficient arc length computation)
vec2 path_curved_derivative(float t, vec2 source, vec2 target) {
  float curvature = v_curvature;
  vec2 control = computeControlPoint(source, target, curvature);
  // B'(t) = 2(1-t)(P1-P0) + 2t(P2-P1)
  return 2.0 * (1.0 - t) * (control - source) + 2.0 * t * (target - control);
}

// Approximate arc length using 5-point Gauss-Legendre quadrature
float path_curved_length(vec2 source, vec2 target) {
  // Gauss-Legendre 5-point weights and abscissae
  const float x1 = 0.9061798459, x2 = 0.5384693101;
  const float w1 = 0.2369268850, w2 = 0.4786286705, w3 = 0.5688888889;

  // Transform from [-1,1] to [0,1]: t = 0.5 * (x + 1)
  float t1a = 0.5 * (-x1 + 1.0), t1b = 0.5 * (x1 + 1.0);
  float t2a = 0.5 * (-x2 + 1.0), t2b = 0.5 * (x2 + 1.0);

  // Evaluate derivative magnitudes at sample points
  float d1a = length(path_curved_derivative(t1a, source, target));
  float d1b = length(path_curved_derivative(t1b, source, target));
  float d2a = length(path_curved_derivative(t2a, source, target));
  float d2b = length(path_curved_derivative(t2b, source, target));
  float d3 = length(path_curved_derivative(0.5, source, target));

  // Sum weighted samples (factor of 0.5 for interval transformation)
  return 0.5 * (w1 * (d1a + d1b) + w2 * (d2a + d2b) + w3 * d3);
}
`;return{name:"curved",segments:t,glsl:r,uniforms:[],attributes:[{name:"curvature",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{curvature:{type:"number",default:0}},spread:{variable:"curvature",compute:function(o,s,l){return(o-(s-1)/2)*l}}}}function vl(n){var a=n??{},e=a.lengthRatio,t=e===void 0?5:e,r=a.widthRatio,i=r===void 0?4:r,o=a.margin,s=o===void 0?0:o,l=`
// Arrow SDF: triangle with base at x=0, tip at x=lengthRatio
// uv.x: 0 (base) to lengthRatio (tip), uv.y: [-halfW, +halfW]
// Returns signed distance (negative inside, positive outside)
float extremity_arrow(vec2 uv, float lengthRatio, float widthRatio) {
  float x = uv.x;
  float y = abs(uv.y);
  float halfW = widthRatio * 0.5;

  // Past the tip: euclidean distance to tip point
  if (x > lengthRatio) {
    return length(vec2(x - lengthRatio, y));
  }

  // Back edge: signed distance to x=0 line
  float backDist = -x;

  // Side edge: signed distance to sloped triangle edge
  float clampedX = max(0.0, x);
  float maxY = halfW * (1.0 - clampedX / lengthRatio);
  float sideDist = y - maxY;

  // Convex shape SDF = max of half-plane distances
  return max(backDist, sideDist);
}
`;return{name:"arrow",glsl:l,length:t,widthFactor:i,margin:s,uniforms:[],attributes:[]}}var M=n=>document.querySelector(n),Y=n=>String(n??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),K=(n,a=0)=>Number(n||0).toLocaleString("vi-VN",{maximumFractionDigits:a}),Fe=new URLSearchParams(location.search),ni={PERSON:"#6ed8c5",ORGANIZATION:"#83bfff",BANK:"#a2a1ff",REGULATOR:"#e1b5f8",GOVERNMENT_AGENCY:"#e1b5f8",BOND_ISSUE:"#e9c579",BOND:"#e9c579"},yn=new Set(["JOINT_VENTURE_WITH","PARTNERS_WITH"]),Zr=500,Qr=1e3,Dt={CEO_OF:"T\u1ED5ng gi\xE1m \u0111\u1ED1c",CHAIR_OF:"Ch\u1EE7 t\u1ECBch",BOARD_MEMBER_OF:"H\u0110QT",FOUNDED:"S\xE1ng l\u1EADp",OWNS_SHARES_IN:"S\u1EDF h\u1EEFu c\u1ED5 ph\u1EA7n",SUBSIDIARY_OF:"C\xF4ng ty con",ACQUIRED:"Mua l\u1EA1i",LENDS_TO:"Cho vay",ISSUED_BOND:"Ph\xE1t h\xE0nh tr\xE1i phi\u1EBFu",JOINT_VENTURE_WITH:"Li\xEAn doanh",PARTNERS_WITH:"H\u1EE3p t\xE1c",SANCTIONED_BY:"X\u1EED ph\u1EA1t",PROSECUTED_BY:"Kh\u1EDFi t\u1ED1 / truy t\u1ED1"},wl="#f5a524",ai="#5d7488",Qf={leadership:["CHAIR_OF","CEO_OF","BOARD_MEMBER_OF","FOUNDED"],ownership:["OWNS_SHARES_IN","SUBSIDIARY_OF","ACQUIRED"],finance:["LENDS_TO","ISSUED_BOND"],partnership:["PARTNERS_WITH","JOINT_VENTURE_WITH"],legal:["SANCTIONED_BY","PROSECUTED_BY"]},Jf={PERSON:"Ng\u01B0\u1EDDi",ORGANIZATION:"T\u1ED5 ch\u1EE9c",BANK:"Ng\xE2n h\xE0ng",REGULATOR:"C\u01A1 quan qu\u1EA3n l\xFD",GOVERNMENT_AGENCY:"C\u01A1 quan nh\xE0 n\u01B0\u1EDBc",BOND_ISSUE:"L\xF4 tr\xE1i phi\u1EBFu",BOND:"L\xF4 tr\xE1i phi\u1EBFu"},eg={FACT:"\u0111ang hi\u1EC7u l\u1EF1c",HISTORICAL:"tr\u01B0\u1EDBc \u0111\xE2y",ENDED:"\u0111\xE3 k\u1EBFt th\xFAc",PLANNED:"d\u1EF1 ki\u1EBFn",ALLEGED:"b\u1ECB c\xE1o bu\u1ED9c"},ml=Number(Fe.get("community_id")),P={mode:"unified",view:Fe.get("node")?"neighborhood":Fe.get("view")==="community"&&Number.isInteger(ml)&&Fe.has("community_id")?"community":Fe.get("view")==="relation"&&Fe.get("a")&&Fe.get("b")?"relation":["overview","global","special"].includes(Fe.get("view"))?Fe.get("view"):"overview",focusId:Fe.get("node"),communityId:Fe.has("community_id")?ml:null,target:null,metrics:null,options:null,graphData:null,renderer:null,layout:null,request:0,selectedNode:null,communityOffset:0,communityRequest:0,limits:{global:[300,700],neighborhood:[80,200]},relation:{a:null,b:null,result:null,selected:0,request:0},special:{kind:"bridge",result:null,selected:null,request:0}};async function Qe(n,a){let e=await fetch(n,a);if(!e.ok){let t;try{t=(await e.json()).detail}catch{t=e.statusText}throw Error(t||e.statusText)}return e.json()}function tg(n){let a=n>>>0;return()=>(a=1664525*a+1013904223>>>0,a/4294967296)}function qa(){P.layout&&(P.layout.stop(),P.layout=null),P.renderer&&(P.renderer.kill(),P.renderer=null),M("#graph").replaceChildren()}function bl(n,a){let e=[...M(n).querySelectorAll("input[type=checkbox]")],t=e.filter(r=>r.checked).map(r=>r.value);return t.length===e.length?[]:t.length?t:[`__NO_${a}__`]}function ri(){let n=Math.max(1,Math.min(Zr,Number(P.metrics?.node_count||Zr))),a=Math.max(0,Math.min(Qr,Number(P.options?.eligible_edges??Qr))),e=Math.min(n,Math.max(1,Number(M("#node-limit").value)||1)),t=Math.min(a,Math.max(0,Number(M("#edge-limit").value)||0)),r=Math.min(1e3,Math.max(0,Number(M("#min-degree").value)||0));return M("#node-limit").value=e,M("#edge-limit").value=t,M("#min-degree").value=r,{nodeLimit:e,edgeLimit:t,minDegree:r,hops:Number(M("#hops").value),types:bl("#type-filters","TYPE"),predicates:bl("#predicate-filters","RELATION")}}function Dl(n){let a=new URLSearchParams({mode:P.mode,min_incident_edges:n.minDegree});return n.types.forEach(e=>a.append("types",e)),n.predicates.forEach(e=>a.append("predicates",e)),a}function Va(){let n=new URLSearchParams({mode:P.mode,view:P.view});P.focusId&&P.view==="neighborhood"&&n.set("node",P.focusId),P.communityId!==null&&P.view==="community"&&n.set("community_id",P.communityId),P.view==="relation"&&P.relation.a&&P.relation.b&&(n.set("a",P.relation.a.node_id),n.set("b",P.relation.b.node_id)),P.view==="special"&&n.set("kind",P.special.kind),history.replaceState(null,"","?"+n)}function _n(){document.querySelectorAll("#view-tabs button").forEach(a=>a.classList.toggle("active",a.dataset.view===P.view||P.view==="community"&&a.dataset.view==="global")),M("#filter-note").textContent=P.view==="overview"?"\u1EDE T\u1ED5ng quan, gi\u1EDBi h\u1EA1n node/c\u1EA1nh \xE1p d\u1EE5ng sau khi m\u1EDF m\u1EA1ng chi ti\u1EBFt.":"Gi\u1EDBi h\u1EA1n l\xE0 m\u1EE9c t\u1ED1i \u0111a. S\u1ED1 th\u1EF1c v\u1EBD c\xF3 th\u1EC3 th\u1EA5p h\u01A1n khi b\u1ED9 l\u1ECDc lo\u1EA1i c\u1EA1nh ho\u1EB7c node.";let n=P.view==="overview";M("#node-limit").disabled=n,M("#edge-limit").disabled=n,M("#hops").disabled=P.view!=="neighborhood"}function ja(n,a=null,e=null){if(n==="neighborhood"&&!a){M("#graph-note").textContent="H\xE3y t\xECm ho\u1EB7c click m\u1ED9t node \u0111\u1EC3 m\u1EDF m\u1EA1ng quanh n\xF3.";return}if(P.view!==n&&(n==="global"||n==="neighborhood"||n==="community")){let t=P.limits[n==="neighborhood"?"neighborhood":"global"];M("#node-limit").value=t[0],M("#edge-limit").value=t[1]}P.view=n,P.focusId=n==="neighborhood"?a:null,P.communityId=n==="community"?e:null,document.body.classList.remove("filters-open"),_n(),Va(),Tn()}function yl(n,a,e){M(n).replaceChildren(...Object.entries(a).map(([t,r])=>{let i=document.createElement("label");return i.innerHTML=`<input type="checkbox" value="${Y(t)}" checked>
      <span>${Y(e(t))}</span><small>${K(r)}</small>`,i}))}async function xn(n=!1){if(M("#community-browser").hidden||!P.metrics)return;n&&(P.communityOffset=0,M("#community-list").replaceChildren());let a=++P.communityRequest,e=Dl(ri());e.set("q",M("#community-search").value.trim()),e.set("limit",20),e.set("offset",P.communityOffset),M("#community-total").textContent="\u0110ang t\xECm c\u1ED9ng \u0111\u1ED3ng\u2026";try{let t=await Qe("/api/graph/communities?"+e);if(a!==P.communityRequest)return;let r=M("#community-list");for(let i of t.communities){let o=document.createElement("button");o.type="button",o.innerHTML=`<strong>${Y(i.name)}</strong><small>${K(i.node_count)} node \xB7 ${K(i.edge_count)} c\u1EA1nh n\u1ED9i b\u1ED9</small>`,o.onclick=()=>{ja("community",null,i.id),M("#community-browser").hidden=!0},r.append(o)}P.communityOffset+=t.communities.length,M("#community-total").textContent=`${K(t.total)} c\u1ED9ng \u0111\u1ED3ng sau l\u1ECDc \xB7 \u0111ang hi\u1EC7n ${K(P.communityOffset)}`,M("#community-more").hidden=P.communityOffset>=t.total,t.total||(r.textContent="Kh\xF4ng c\xF3 c\u1ED9ng \u0111\u1ED3ng ph\xF9 h\u1EE3p.")}catch(t){a===P.communityRequest&&(M("#community-total").textContent=t.message)}}function Cl(){M("#community-browser").hidden=!1,document.body.classList.add("filters-open"),xn(!0),M("#community-search").focus()}async function ng(){let n=P.mode;try{let[a,e]=await Promise.all([Qe("/api/stats?mode="+n),Qe("/api/graph/options?mode="+n)]);if(P.mode!==n)return;P.metrics=a,P.options=e;let t=a.small_world;M("#summary").innerHTML=`<div><b>${K(a.node_count)}</b><span>th\u1EF1c th\u1EC3</span></div>
      <div><b>${K(a.display_edge_count??a.edge_count)}</b><span>quan h\u1EC7 duy nh\u1EA5t</span></div>
      <div><b>${K(a.relation_types)}</b><span>lo\u1EA1i quan h\u1EC7</span></div>
      <div><b>${K(a.analysis.largest_component)}</b><span>node trong th\xE0nh ph\u1EA7n l\u1EDBn nh\u1EA5t</span></div>
      ${t?`<div class="small-world"><b>${K(t.average_shortest_path,2)} <em>/ ${K(t.random_average_shortest_path,2)}</em></b>
        <span>kho\u1EA3ng c\xE1ch TB \xB7 th\u1EF1c t\u1EBF / ng\u1EABu nhi\xEAn</span></div>`:""}`,M("#mode-note").textContent=`M\u1ED9t \u0111\u1ED3 th\u1ECB g\u1ED3m ${K(a.edge_count)} quan h\u1EC7 duy nh\u1EA5t t\u1EEB b\xE1o ch\xED; c\xE1c b\u1EA3n ghi tr\xF9ng \u0111\u01B0\u1EE3c g\u1ED9p v\xE0 gi\u1EEF b\u1EB1ng ch\u1EE9ng.`+(t?` Th\xE0nh ph\u1EA7n l\u1EDBn nh\u1EA5t (${K(t.nodes)} node): \u0111\u01B0\u1EDDng \u0111i ng\u1EAFn nh\u1EA5t trung b\xECnh ${K(t.average_shortest_path,2)} so v\u1EDBi ${K(t.random_average_shortest_path,2)} \u1EDF \u0111\u1ED3 th\u1ECB ng\u1EABu nhi\xEAn c\xF9ng k\xEDch th\u01B0\u1EDBc, h\u1EC7 s\u1ED1 ph\xE2n c\u1EE5m ${K(t.average_clustering,3)} so v\u1EDBi ${K(t.random_average_clustering,5)}, \u0111\u01B0\u1EDDng k\xEDnh ${K(t.diameter)} \u2014 m\u1EA1ng c\xF3 t\xEDnh ch\u1EA5t th\u1EBF gi\u1EDBi nh\u1ECF (\u03C3 \u2248 ${K(t.sigma,0)}).`:""),M("#legend-relation").textContent="Quan h\u1EC7",M("#snapshot").textContent=`Snapshot: ${a.snapshot_id||"kh\xF4ng r\xF5"}`,yl("#type-filters",e.types,r=>r),yl("#predicate-filters",e.predicates,r=>Dt[r]||r),M("#node-limit").max=Math.min(Zr,a.node_count),M("#edge-limit").max=Math.min(Qr,e.eligible_edges),P.view==="relation"?await xg():P.view==="special"?await _g():Tn(),M("#community-browser").hidden||xn(!0)}catch(a){M("#summary").textContent=a.message}}function Jr(n){qa();let a=document.createElement("div");a.className="graph-message",a.textContent=n,M("#graph").append(a)}function ag(n){let a=n.view==="overview",e=a?new Kt:new pt,t=new Set([...n.nodes].sort((i,o)=>(a?o.member_count-i.member_count:o.incident_edges-i.incident_edges)||i.id.localeCompare(o.id)).slice(0,a?0:10).map(i=>i.id));a&&n.nodes.some(i=>i.id==="community:other")&&t.add("community:other"),n.focus_id&&t.add(n.focus_id);for(let i of n.nodes){let o=a?i.member_count:i.incident_edges,s=a||i.type==="PERSON"?"circle":["REGULATOR","GOVERNMENT_AGENCY"].includes(i.type)?"diamond":["BOND","BOND_ISSUE"].includes(i.type)?"triangle":"square";e.addNode(i.id,{label:i.name,name:i.name,type:i.type,community:a?i.id:i.community,component:a?i.id:i.component,shape:s,showLabel:t.has(i.id),size:a?5+Math.min(16,Math.sqrt(o)*.42):4+Math.min(11,Math.sqrt(o)*.95),color:a?"#70a9d0":ni[i.type]||"#a0b4c8"})}let r=new Map;for(let i of n.edges){if(!e.hasNode(i.source)||!e.hasNode(i.target)||i.source===i.target)continue;let o=`${i.source}|${i.target}`,s=r.get(o)||0;r.set(o,s+1),e.addEdgeWithKey(i.uid,i.source,i.target,{color:P.mode==="quarantine"?"#c18c55":"#668eab",path:"curved",curvature:a?.16:.28+Math.min(s,5)*.12,head:a||yn.has(i.predicate)?void 0:"arrow",size:a?Math.min(3.3,1+Math.log1p(i.weight)/2):1.3})}if(Sl.default.assign(e,{hierarchyAttributes:a?[]:["component","community"],rng:tg(317)}),a&&e.forEachNode(i=>{e.setNodeAttribute(i,"x",e.getNodeAttribute(i,"x")*1.7),e.setNodeAttribute(i,"y",e.getNodeAttribute(i,"y")*1.7)}),n.view==="neighborhood"&&n.focus_id&&e.hasNode(n.focus_id)){e.setNodeAttribute(n.focus_id,"x",0),e.setNodeAttribute(n.focus_id,"y",0);for(let i of[1,2,3]){let o=n.nodes.filter(l=>l.id!==n.focus_id&&(l.hop||1)===i).sort((l,u)=>l.community-u.community||u.incident_edges-l.incident_edges||l.id.localeCompare(u.id)),s=Math.max(30*i,o.length*2.7);o.forEach((l,u)=>{let d=u/o.length*Math.PI*2-Math.PI/2;e.setNodeAttribute(l.id,"x",s*Math.cos(d)),e.setNodeAttribute(l.id,"y",s*Math.sin(d))})}}return e}function ot(n=null,a=null){let e=P.renderer;if(!e)return;let t=e.getGraph();n&&!t.hasNode(n)&&(n=null),a&&!t.hasEdge(a)&&(a=null);let r=new Set;n&&(r.add(n),t.neighbors(n).forEach(o=>r.add(o))),a&&t.extremities(a).forEach(o=>r.add(o));let i=!!(n||a);t.forEachNode(o=>e.setNodeState(o,{isActive:r.has(o)})),t.forEachEdge((o,s,l,u)=>e.setEdgeState(o,{isActive:a?o===a:!!(n&&(l===n||u===n))})),e.setGraphState({hasActiveSubgraph:i}),e.refresh({skipIndexation:!0})}function rg(n){let a={overview:"C\u1ED9ng \u0111\u1ED3ng trong m\u1EA1ng",global:"C\xE1c node trong to\xE0n m\u1EA1ng",community:`C\u1ED9ng \u0111\u1ED3ng ${P.communityId}`,neighborhood:"M\u1EA1ng quanh node \u0111\u01B0\u1EE3c ch\u1ECDn"};M("#graph-title").textContent=a[n.view],M("#graph-eyebrow").textContent=n.view==="overview"?"B\u1EA2N \u0110\u1ED2 T\u1ED4NG QUAN":n.view==="neighborhood"?"CH\xC2N DUNG M\u1EA0NG":"S\u01A0 \u0110\u1ED2 NODE & C\u1EA0NH";let e=n.counts;M("#graph-counts").textContent=n.view==="overview"?`${K(e.filtered_nodes)} node \xB7 ${K(e.filtered_edges)} c\u1EA1nh \u0111\u1EE7 l\u1ECDc \xB7 ${K(e.shown_communities)}/${K(e.total_communities)} c\u1ED9ng \u0111\u1ED3ng \xB7 ${K(e.shown_links)}/${K(e.total_links)} li\xEAn k\u1EBFt n\u1ED5i b\u1EADt`:`${K(e.drawn_nodes)}/${K(e.filtered_nodes)} node \xB7 ${K(e.drawn_edges)}/${K(e.filtered_edges)} c\u1EA1nh \u0111\u01B0\u1EE3c v\u1EBD`,M("#graph-note").textContent=n.view==="overview"?"M\u1ED7i ch\u1EA5m l\xE0 m\u1ED9t c\u1ED9ng \u0111\u1ED3ng; k\xEDch th\u01B0\u1EDBc theo s\u1ED1 node. Ch\u1EC9 v\u1EBD li\xEAn k\u1EBFt n\u1ED5i b\u1EADt; ch\u1ECDn \u0111\u1EC3 m\u1EDF to\xE0n b\u1ED9 quan h\u1EC7 trong c\u1EE5m.":e.truncated_nodes||e.truncated_edges?"\u0110ang v\u1EBD m\u1ED9t ph\u1EA7n m\u1EA1ng. T\u0103ng gi\u1EDBi h\u1EA1n ho\u1EB7c m\u1EDF c\u1ED9ng \u0111\u1ED3ng/node kh\xE1c \u0111\u1EC3 kh\xE1m ph\xE1 ti\u1EBFp.":"K\xE9o \u0111\u1EC3 di chuy\u1EC3n \xB7 cu\u1ED9n \u0111\u1EC3 ph\xF3ng to \xB7 click node \u0111\u1EC3 m\u1EDF m\u1EA1ng quanh n\xF3."}function ii(n,a,e,t){return new sl(n,M("#graph"),{primitives:{nodes:{shapes:[Fn(),cl(),fl(),hl()],layers:[In()]},edges:{paths:[pl()],extremities:[vl()],layers:P.mode==="quarantine"?[gl({dashSize:{value:7,mode:"pixels"},gapSize:{value:5,mode:"pixels"},dashColor:{attribute:"color"},gapColor:0})]:[at({color:{attribute:"color"}})]}},customNodeState:{isActive:!1},customEdgeState:{isActive:!1},customGraphState:{hasActiveSubgraph:!1},styles:{nodes:[Tt.nodes,{color:{attribute:"color"},size:{attribute:"size"},shape:{attribute:"shape"},label:{attribute:"label"},labelColor:"#eaf4fb",labelFont:"Be Vietnam Pro",labelSize:12,backdropColor:"#163249",backdropShadowColor:"rgba(0, 0, 0, 0.72)",backdropBorderColor:"#5fa8c4",backdropBorderWidth:1,backdropCornerRadius:6},{when:(r,i,o)=>o.hasActiveSubgraph&&!i.isActive,then:{opacity:.16,labelVisibility:"hidden"}},{whenState:"isActive",then:{opacity:1,depth:"topNodes"}},{when:(r,i)=>!r.showLabel&&!i.isHovered,then:{labelVisibility:"hidden"}},{when:(r,i,o)=>a&&o.hasActiveSubgraph&&!i.isHovered,then:{labelVisibility:"hidden"}}],edges:[Tt.edges,{path:{attribute:"path"},head:{attribute:"head"},color:{attribute:"color"},size:{attribute:"size"},opacity:.63},{when:(r,i,o)=>o.hasActiveSubgraph&&!i.isActive,then:{opacity:.055}},{whenState:"isActive",then:{opacity:1,size:2.3,depth:"topEdges"}}]},settings:{renderLabels:!0,itemSizesReference:a?"positions":"screen",labelDensity:a?.32:e>40?.42:.9,labelRenderedSizeThreshold:a?10:e>40?7:5,renderEdgeLabels:!1,enableEdgeEvents:!a,hideEdgesOnMove:t>700,minCameraRatio:.015,maxCameraRatio:5}})}async function Tn(){if(!P.metrics)return;if(P.view==="relation"){Pl();return}if(P.view==="special"){let i=P.special.result?.items[P.special.selected??0];if(i){Fl(i);return}P.view="overview"}M("#legend-path").hidden=!0;let n=++P.request,a=ri(),e=Dl(a),t=P.view==="overview",r="/api/graph/"+(t?"overview":"subgraph");t||(e.set("scope",P.view),e.set("max_nodes",a.nodeLimit),e.set("max_edges",a.edgeLimit),e.set("hops",a.hops),P.view==="neighborhood"&&e.set("node_id",P.focusId),P.view==="community"&&e.set("community_id",P.communityId)),r+="?"+e,M("#graph-counts").textContent="\u0110ang l\u1ECDc v\xE0 b\u1ED1 tr\xED m\u1EA1ng\u2026";try{let i=await Qe(r);if(n!==P.request)return;if(P.graphData=i,rg(i),!i.nodes.length){Jr("Kh\xF4ng c\xF3 node th\u1ECFa b\u1ED9 l\u1ECDc. Gi\u1EA3m b\u1EADc t\u1ED1i thi\u1EC3u ho\u1EB7c ch\u1ECDn th\xEAm lo\u1EA1i quan h\u1EC7.");return}qa();let o=ag(i),s=ii(o,t,i.nodes.length,i.edges.length);if(P.renderer=s,s.on("clickNode",({node:l})=>{t?l==="community:other"?Cl():ja("community",null,Number(l.split(":")[1])):Xa(l)}),t||s.on("clickEdge",({edge:l})=>En(l)),s.on("enterNode",({node:l})=>ot(l)),s.on("leaveNode",()=>ot(P.selectedNode)),!t&&P.view!=="neighborhood"&&i.nodes.length<=230&&i.edges.length){P.layout=new Al.default(o,{settings:{...Rl.default.inferSettings(o),barnesHutOptimize:!0,gravity:1.5,slowDown:7}}),P.layout.start();let l=P.layout;setTimeout(()=>{P.layout===l&&(l.stop(),P.layout=null)},1200)}if(P.view==="neighborhood"){let l=i.nodes.find(u=>u.id===P.focusId);l&&(Ll(l),ot(l.id))}}catch(i){n===P.request&&Jr(i.message)}}function Xa(n){ja("neighborhood",n)}function Ll(n){P.selectedNode=n.id,ft("profile"),ot(n.id),M("#inspector").innerHTML=`<div class="subtitle">${Y(n.type)} \xB7 ${Y(n.identity_status||"")}</div>
    <h3>${Y(n.name)}</h3><details class="node-id"><summary>M\xE3 node</summary><span class="subtitle">${Y(n.id)}</span></details>
    <div class="stat-grid"><div class="stat"><b>${K(n.incident_edges)}</b><span>Quan h\u1EC7 k\u1EC1 sau l\u1ECDc</span></div>
      <div class="stat"><b>${K(n.degree)}</b><span>B\u1EADc snapshot</span></div>
      <div class="stat"><b>${K(n.pagerank,6)}</b><span>PageRank snapshot</span></div>
      <div class="stat"><b>${K(n.core_number)}</b><span>k-core snapshot</span></div></div>
    <p class="stat-context">B\u1EADc l\xE0 s\u1ED1 k\u1EBFt n\u1ED1i; PageRank v\xE0 k-core m\xF4 t\u1EA3 v\u1ECB tr\xED trong snapshot, kh\xF4ng \u0111o m\u1EE9c \u0111\u1ED9 quan tr\u1ECDng ngo\xE0i \u0111\u1EDDi.</p>
    <div class="profile-actions"><button type="button" class="inline-action" id="focus-current">V\u1EBD m\u1EA1ng quanh node n\xE0y</button>
      <button type="button" class="inline-action accent" id="relation-from">T\xECm quan h\u1EC7 v\u1EDBi node kh\xE1c</button></div>`,M("#focus-current").onclick=()=>Xa(n.id),M("#relation-from").onclick=()=>si({node_id:n.id,name:n.name,entity_type:n.type});let a=(P.graphData?.edges||[]).filter(t=>t.source===n.id||t.target===n.id),e=new Map((P.graphData?.nodes||[]).map(t=>[t.id,t]));M("#relation-list").innerHTML=`<h4>${K(a.length)} c\u1EA1nh \u0111ang v\u1EBD s\xE1t node n\xE0y</h4>${a.slice(0,40).map(t=>{let r=e.get(t.source===n.id?t.target:t.source),i=yn.has(t.predicate)?"\u2194":t.source===n.id?"\u2192":"\u2190";return`<button type="button" class="relation-item" data-edge="${Y(t.uid)}">
      <strong>${i} ${Y(Dt[t.predicate]||t.predicate)}</strong>
      <span>${Y(r?.name||"Node kh\xE1c")} \xB7 ${K(t.article_count)} b\xE0i</span></button>`}).join("")}${a.length>40?'<p class="help">Hi\u1EC7n 40 c\u1EA1nh \u0111\u1EA7u; t\u0103ng gi\u1EDBi h\u1EA1n v\xE0 click c\u1EA1nh tr\xEAn s\u01A1 \u0111\u1ED3 \u0111\u1EC3 xem ch\u1EE9ng c\u1EE9.</p>':""}`,M("#relation-list").querySelectorAll("[data-edge]").forEach(t=>t.onclick=()=>En(t.dataset.edge))}async function En(n,a=""){let e=P.graphData;if(!a&&(!e||e.view==="overview"))return;P.selectedNode=null,ft("profile"),P.view!=="relation"&&ot(null,n);let t=P.mode;M("#inspector").innerHTML='<p class="muted">\u0110ang t\u1EA3i b\u1EB1ng ch\u1EE9ng\u2026</p>';try{let r=await Qe(`/api/graph/edge/${encodeURIComponent(n)}?mode=${t}&limit=20`);if(t!==P.mode)return;let i=r.edge,o=i.quarantine_classes?JSON.parse(i.quarantine_classes):[];M("#inspector").innerHTML=`<div class="subtitle">${Y(Dt[i.predicate]||i.predicate)} \xB7 ${Y(i.factual_status)}</div>
      <h3>${Y(i.subject_name)} \u2192 ${Y(i.object_name)}</h3>
      <p class="subtitle">${K(i.article_count)} b\xE0i \xB7 ${K(r.total)} b\u1EB1ng ch\u1EE9ng</p>
      ${i.source_edge_uids&&JSON.parse(i.source_edge_uids).length>1?`<p class="help">\u0110\xE3 g\u1ED9p ${K(JSON.parse(i.source_edge_uids).length)} b\u1EA3n ghi ngu\u1ED3n; c\xE1c c\xE2u b\u1EB1ng ch\u1EE9ng v\u1EABn \u0111\u01B0\u1EE3c gi\u1EEF.</p>`:""}
      ${a?`<button id="back-to-origin" class="inline-action" type="button">\u2190 ${a==="special"?"Danh s\xE1ch quan h\u1EC7 \u0111\u1EB7c bi\u1EC7t":"K\u1EBFt qu\u1EA3 quan h\u1EC7 2 node"}</button>`:P.focusId?'<button id="back-to-node" class="inline-action" type="button">\u2190 Ch\xE2n dung node</button>':""}
      ${o.map(d=>`<span class="tag">${Y(d)}</span>`).join("")}
      <div id="edge-evidence">${r.evidence.map(d=>`<div class="evidence">
        ${d.factual_status?`<span class="tag">${Y(d.factual_status)}</span>`:""}
        <p>${Y(d.evidence_text||"")}</p>
        <small><a href="${Y(d.source_url||"#")}" target="_blank" rel="noopener noreferrer">${Y(d.publisher||"B\xE0i b\xE1o")}</a>
        \xB7 ${Y(d.published_at||"Kh\xF4ng r\xF5 ng\xE0y")}</small></div>`).join("")}</div>
      ${r.total>r.evidence.length?'<button id="more-evidence" class="inline-action" type="button">Xem th\xEAm b\u1EB1ng ch\u1EE9ng</button>':""}`,M("#relation-list").innerHTML='<p class="help">Click node \u0111\u1EC3 quay l\u1EA1i danh s\xE1ch quan h\u1EC7 c\u1EE7a node \u0111\xF3.</p>';let s=M("#back-to-origin");s&&(s.onclick=()=>ft(a));let l=M("#back-to-node");l&&(l.onclick=()=>{let d=P.graphData?.nodes.find(c=>c.id===P.focusId);d&&Ll(d)});let u=M("#more-evidence");u&&(u.onclick=()=>kl(n,r.evidence.length,r.total,t))}catch(r){M("#inspector").textContent=r.message}}async function kl(n,a,e,t){let r=await Qe(`/api/graph/edge/${encodeURIComponent(n)}?mode=${t}&offset=${a}&limit=20`);if(P.mode!==t)return;let i=M("#edge-evidence");for(let s of r.evidence){let l=document.createElement("div");l.className="evidence",l.innerHTML=`${s.factual_status?`<span class="tag">${Y(s.factual_status)}</span>`:""}
      <p>${Y(s.evidence_text||"")}</p><small><a href="${Y(s.source_url||"#")}"
      target="_blank" rel="noopener noreferrer">${Y(s.publisher||"B\xE0i b\xE1o")}</a> \xB7 ${Y(s.published_at||"")}</small>`,i.append(l)}let o=a+r.evidence.length;o>=e||!r.evidence.length?M("#more-evidence")?.remove():M("#more-evidence").onclick=()=>kl(n,o,e,t)}function oi(n,a,e){let t;n.addEventListener("input",()=>{clearTimeout(t);let r=n.value.trim();if(r.length<2){a.replaceChildren();return}let i=P.mode;t=setTimeout(async()=>{try{let o=await Qe(`/api/search?mode=${i}&q=${encodeURIComponent(r)}&limit=15`);if(i!==P.mode||n.value.trim()!==r)return;a.replaceChildren(...o.map(s=>{let l=document.createElement("button");return l.type="button",l.innerHTML=`${Y(s.name)}<small>${Y(s.entity_type)} \xB7 b\u1EADc ${K(s.degree)}</small>`,l.onclick=()=>{a.replaceChildren(),n.value=s.name,e(s)},l})),o.length||(a.textContent="Kh\xF4ng t\xECm th\u1EA5y node.")}catch(o){a.textContent=o.message}},200)})}function ft(n){for(let a of["profile","relation","special"])M(`#tab-${a}`).setAttribute("aria-selected",String(a===n)),M(`#pane-${a}`).hidden=a!==n;document.body.classList.add("inspector-open")}function gt(n,a){P.relation[n]=a?{node_id:a.node_id,name:a.name,entity_type:a.entity_type}:null,M(`#rel-${n}`).value=a?a.name:"",M("#rel-find").disabled=!(P.relation.a&&P.relation.b)}function si(n=null){n&&gt("a",n),ft("relation"),(P.relation.a?M("#rel-b"):M("#rel-a")).focus()}function ig(){let n=new URLSearchParams({start_id:P.relation.a.node_id,target_id:P.relation.b.node_id,k:M("#rel-k").value,max_hops:M("#rel-hops").value,exclude_authorities:M("#rel-no-authority").checked,current_only:M("#rel-current").checked,corroborated_only:M("#rel-strong").checked});return document.querySelectorAll("#rel-groups button[aria-pressed=true]").forEach(a=>Qf[a.dataset.group].forEach(e=>n.append("predicates",e))),n}function wt(n,a=""){return`<span class="chain-node t-${Y((n.entity_type||"").toLowerCase())}${a?" "+a:""}"
    title="${Y(Jf[n.entity_type]||n.entity_type)}">${Y(n.name)}</span>`}function og(n){let e=yn.has(n.predicate)?"\u2194":n.forward?"\u2192":"\u2190";return`<button type="button" class="chain-edge" data-edge="${Y(n.edge_uid)}"
    title="Xem c\xE2u b\u1EB1ng ch\u1EE9ng">${e} ${Y(Dt[n.predicate]||n.predicate)}</button>
    <small>${K(n.article_count)} b\xE0i \xB7 ${Y(eg[n.factual_status]||n.factual_status)}</small>`}function sg(n,a){let e=n.nodes.map((r,i)=>`<li>${wt(r,i===0||i===n.nodes.length-1?"end":"")}</li>`+(i<n.edges.length?`<li class="chain-step">${og(n.edges[i])}</li>`:"")).join(""),t=Math.round(n.strength*100);return`<article class="path-card${a===P.relation.selected?" selected":""}" data-index="${a}">
    <header><span class="path-rank">\u0110\u01B0\u1EDDng ${n.rank}</span><span class="path-hops">${K(n.hops)} b\u01B0\u1EDBc</span>
      <span class="strength" title="\u0110\u1ED9 m\u1EA1nh ${K(n.strength,2)}: c\u1EA1nh c\xF3 nhi\u1EC1u b\xE0i b\xE1o, \u0111\u01B0\u1EE3c x\xE1c nh\u1EADn ch\xE9o v\xE0 tr\u1EA1ng th\xE1i r\xF5 r\xE0ng th\xEC m\u1EA1nh h\u01A1n">
        <i style="width:${t}%"></i></span><span class="strength-value">${K(n.strength,2)}</span></header>
    <ol class="chain">${e}</ol>
    <footer><button type="button" class="inline-action" data-show="${a}">T\xF4 tr\xEAn \u0111\u1ED3 th\u1ECB</button>
      <button type="button" class="inline-action" data-explain="${a}">Gi\u1EA3i th\xEDch \u0111\u01B0\u1EDDng n\xE0y</button></footer>
    <div class="explain" id="explain-${a}" hidden></div>
  </article>`}function lg(n){let a=[`\u2264 ${n.max_hops} b\u01B0\u1EDBc`],e=[...document.querySelectorAll("#rel-groups button[aria-pressed=true]")].map(t=>t.textContent.trim());return a.push(e.length?e.join(", "):"m\u1ECDi quan h\u1EC7"),n.exclude_authorities&&a.push("kh\xF4ng qua c\u01A1 quan"),n.current_only&&a.push("\u0111ang hi\u1EC7u l\u1EF1c"),n.corroborated_only&&a.push("x\xE1c nh\u1EADn ch\u1EAFc"),"\xB7 "+a.join(" \xB7 ")}function _l(n){let a=[];return a.push(n.shortest_hops?`<span class="chip strong">Ng\u1EAFn nh\u1EA5t: ${K(n.shortest_hops)} b\u01B0\u1EDBc</span>`:'<span class="chip warn">Kh\xF4ng c\xF3 \u0111\u01B0\u1EDDng trong gi\u1EDBi h\u1EA1n</span>'),n.shortest_path_count&&a.push(`<span class="chip">${K(n.shortest_path_count)} \u0111\u01B0\u1EDDng ng\u1EAFn nh\u1EA5t</span>`),n.neo4j&&a.push(`<span class="chip ${n.neo4j.agrees?"ok":"warn"}"
    title="${Y(n.neo4j.cypher)}">Neo4j: ${n.neo4j.hops?K(n.neo4j.hops)+" b\u01B0\u1EDBc":"kh\xF4ng th\u1EA5y"}
    ${n.neo4j.agrees?"\xB7 kh\u1EDBp":"\xB7 l\u1EC7ch"}</span>`),a.push(`<span class="chip">${n.same_community?"C\xF9ng c\u1ED9ng \u0111\u1ED3ng":"Kh\xE1c c\u1ED9ng \u0111\u1ED3ng"}</span>`),`<div class="chips summary-chips">${a.join("")}</div>`}function ug(n){return n.brokers.length?`<section class="rel-section"><h4>Node trung gian then ch\u1ED1t</h4>
    <p class="help">T\u1EC9 l\u1EC7 \u0111\u01B0\u1EDDng ng\u1EAFn nh\u1EA5t ph\u1EA3i \u0111i qua node \u0111\xF3 (tr\xEAn ${K(n.shortest_path_count)} \u0111\u01B0\u1EDDng).</p>
    ${n.brokers.map(a=>`<button type="button" class="broker" data-node="${Y(a.node_id)}">
      <span class="broker-name">${wt(a)}</span><span class="bar"><i style="width:${Math.round(a.share*100)}%"></i></span>
      <span class="broker-share">${K(a.share*100,0)}%</span></button>`).join("")}</section>`:""}function xl(n){if(!n.common_neighbors.length)return"";let a=e=>`${yn.has(e.predicate)?"\u2194":e.forward?"\u2192":"\u2190"} ${Y(Dt[e.predicate]||e.predicate)}`;return`<section class="rel-section"><h4>\u0110i\u1EC3m chung tr\u1EF1c ti\u1EBFp</h4>
    <p class="help">Th\u1EF1c th\u1EC3 n\u1ED1i th\u1EB3ng v\u1EDBi c\u1EA3 hai: ${Y(n.start.name)} v\xE0 ${Y(n.target.name)}.</p>
    ${n.common_neighbors.map(e=>`<div class="common-row">${wt(e)}
      <small><button type="button" class="link-button" data-edge="${Y(e.via_start.edge_uid)}">${Y(n.start.name)} ${a(e.via_start)}</button>
      \xB7 <button type="button" class="link-button" data-edge="${Y(e.via_target.edge_uid)}">${Y(n.target.name)} ${a(e.via_target)}</button></small>
    </div>`).join("")}</section>`}function dg(n){let a=[];return n.shortest_hops&&n.shortest_hops>n.filters.max_hops&&a.push(`Hai node c\xE1ch nhau ${K(n.shortest_hops)} b\u01B0\u1EDBc; t\u0103ng "T\u1ED1i \u0111a s\u1ED1 b\u01B0\u1EDBc".`),n.filters.exclude_authorities&&a.push('B\u1ECF ch\u1ECDn "Kh\xF4ng \u0111i qua c\u01A1 quan nh\xE0 n\u01B0\u1EDBc".'),n.filters.predicates.length&&a.push("B\u1ECF b\u1EDBt nh\xF3m quan h\u1EC7 \u0111ang ch\u1ECDn."),(n.filters.current_only||n.filters.corroborated_only)&&a.push("B\u1ECF c\xE1c b\u1ED9 l\u1ECDc tr\u1EA1ng th\xE1i v\xE0 m\u1EE9c x\xE1c nh\u1EADn."),`<div class="empty-state"><strong>Kh\xF4ng t\xECm th\u1EA5y \u0111\u01B0\u1EDDng li\xEAn h\u1EC7</strong>
    <p>${a.length?a.map(Y).join(" "):"Hai th\u1EF1c th\u1EC3 n\u1EB1m \u1EDF hai th\xE0nh ph\u1EA7n r\u1EDDi nhau c\u1EE7a m\u1EA1ng: b\xE1o ch\xED ch\u01B0a ghi nh\u1EADn chu\u1ED7i quan h\u1EC7 n\xE0o n\u1ED1i ch\xFAng."}</p></div>`}function cg(){let n=P.relation.result;if(!n)return;let a=n.paths.length?_l(n)+`<div class="path-list">${n.paths.map(sg).join("")}</div>`+ug(n)+xl(n):_l(n)+dg(n)+xl(n);M("#rel-result").innerHTML=a+`<p class="help backend">${Y(n.backend||"")} \xB7 m\u1EA1ng sau l\u1ECDc
    ${K(n.graph_view.nodes)} node, ${K(n.graph_view.edges)} c\u1EB7p quan h\u1EC7.</p>`,M("#rel-result").querySelectorAll("[data-show]").forEach(e=>e.onclick=()=>Tl(Number(e.dataset.show))),M("#rel-result").querySelectorAll(".path-card").forEach(e=>e.addEventListener("click",t=>{t.target.closest("button")||Tl(Number(e.dataset.index))})),M("#rel-result").querySelectorAll("[data-explain]").forEach(e=>e.onclick=()=>hg(Number(e.dataset.explain))),M("#rel-result").querySelectorAll("[data-edge]").forEach(e=>e.onclick=()=>En(e.dataset.edge,"relation")),M("#rel-result").querySelectorAll("[data-node]").forEach(e=>e.onclick=()=>ot(e.dataset.node))}function Tl(n){P.relation.selected=n,M("#rel-result").querySelectorAll(".path-card").forEach(a=>a.classList.toggle("selected",Number(a.dataset.index)===n)),ei()}async function li(){if(!P.relation.a||!P.relation.b)return;let n=++P.relation.request;M("#rel-find").disabled=!0,M("#rel-result").innerHTML='<p class="muted">\u0110ang t\xECm c\xE1c \u0111\u01B0\u1EDDng ng\u1EAFn nh\u1EA5t\u2026</p>';try{let a=await Qe("/api/relation?"+ig());if(n!==P.relation.request)return;P.relation.result=a,P.relation.selected=0,M("#rel-filters").open=!1,M("#rel-filter-summary").textContent=lg(a.filters),P.view="relation",_n(),Va(),cg(),Pl()}catch(a){n===P.relation.request&&(M("#rel-result").innerHTML=`<div class="empty-state">${Y(a.message)}</div>`)}finally{M("#rel-find").disabled=!(P.relation.a&&P.relation.b)}}async function hg(n){let a=P.relation.result?.paths[n],e=M(`#explain-${n}`);if(!(!a||!e)){e.hidden=!1,e.innerHTML='<p class="muted">\u0110ang \u0111\u1ECDc c\xE1c c\xE2u b\u1EB1ng ch\u1EE9ng tr\xEAn \u0111\u01B0\u1EDDng n\xE0y\u2026</p>';try{let t=await Qe("/api/relation/explain",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({start_id:a.nodes[0].node_id,target_id:a.nodes.at(-1).node_id,edge_uids:a.edges.map(r=>r.edge_uid)})});e.innerHTML=`<p>${Y(t.answer)}</p>
      <small class="muted">${t.model_used?"Di\u1EC5n gi\u1EA3i b\u1EDFi Qwen 3.5 9B, ch\u1EC9 t\u1EEB c\xE1c c\xE2u b\u1EB1ng ch\u1EE9ng b\xEAn d\u01B0\u1EDBi":"Ch\u01B0a b\u1EADt Qwen: hi\u1EC3n th\u1ECB c\xE1c c\xE2u b\u1EB1ng ch\u1EE9ng c\u1EE7a t\u1EEBng b\u01B0\u1EDBc"}</small>
      ${t.sources.map(r=>`<div class="source"><b>[${r.number}]</b> ${Y(r.subject)} \u2014
        ${Y(Dt[r.predicate]||r.predicate)} \u2014 ${Y(r.object)}
        ${r.evidence[0]?`<q>${Y(r.evidence[0].evidence_text.slice(0,260))}</q>
        <a href="${Y(r.evidence[0].source_url||"#")}" target="_blank" rel="noopener noreferrer">${Y(r.evidence[0].publisher||"B\xE0i b\xE1o")}</a>`:""}</div>`).join("")}`}catch(t){e.textContent=t.message}}}function Pl(){let n=P.relation.result;if(!n)return;if(qa(),M("#graph-eyebrow").textContent="LI\xCAN H\u1EC6 GI\u1EEEA HAI NODE",M("#graph-title").textContent=`${n.start.name} \u2194 ${n.target.name}`,M("#graph-counts").textContent=n.paths.length?`${K(n.paths.length)} \u0111\u01B0\u1EDDng \xB7 ng\u1EAFn nh\u1EA5t ${K(n.shortest_hops)} b\u01B0\u1EDBc`:"Kh\xF4ng c\xF3 \u0111\u01B0\u1EDDng trong gi\u1EDBi h\u1EA1n \u0111\xE3 ch\u1ECDn",M("#graph-note").textContent="Click m\u1ED9t c\u1EA1nh \u0111\u1EC3 \u0111\u1ECDc c\xE2u b\u1EB1ng ch\u1EE9ng \xB7 ch\u1ECDn \u0111\u01B0\u1EDDng \u1EDF b\u1EA3ng b\xEAn ph\u1EA3i \u0111\u1EC3 t\xF4 m\xE0u.",M("#legend-path").hidden=!1,M("#legend-path-text").textContent="\u0110\u01B0\u1EDDng \u0111ang ch\u1ECDn",!n.paths.length){Jr("Kh\xF4ng c\xF3 \u0111\u01B0\u1EDDng li\xEAn h\u1EC7 trong gi\u1EDBi h\u1EA1n \u0111\xE3 ch\u1ECDn. Xem g\u1EE3i \xFD \u1EDF b\u1EA3ng b\xEAn ph\u1EA3i.");return}let a=new pt,e=100,t=[0,-1,1,-2,2,-3,3,-4,4,-5],r=new Map,i=new Map;n.paths.forEach((s,l)=>{s.nodes.forEach((u,d)=>{if(r.has(u.node_id))return;let c=d===0||d===s.nodes.length-1,h=d===0?0:d===s.nodes.length-1?e:e*d/s.hops;r.set(u.node_id,{...u,x:h,y:c?0:t[l%t.length]*24+(d%2?6:-6),end:c})}),s.edges.forEach(u=>i.set(u.edge_uid,u))});for(let s of r.values()){let l=s.entity_type==="PERSON"?"circle":["REGULATOR","GOVERNMENT_AGENCY"].includes(s.entity_type)?"diamond":["BOND","BOND_ISSUE"].includes(s.entity_type)?"triangle":"square";a.addNode(s.node_id,{label:s.name,name:s.name,type:s.entity_type,x:s.x,y:-s.y,shape:l,showLabel:!0,size:s.end?13:8,color:ni[s.entity_type]||"#a0b4c8"})}for(let s of i.values())a.addEdgeWithKey(s.edge_uid,s.subject_id,s.object_id,{color:ai,size:1.4,path:"curved",curvature:.12,head:yn.has(s.predicate)?void 0:"arrow",predicate:s.predicate});P.graphData={view:"relation",nodes:[...r.values()].map(s=>({id:s.node_id,name:s.name,type:s.entity_type,degree:s.degree,pagerank:s.pagerank})),edges:[...i.values()].map(s=>({uid:s.edge_uid,source:s.subject_id,target:s.object_id,predicate:s.predicate,article_count:s.article_count}))};let o=ii(a,!1,r.size,i.size);P.renderer=o,o.on("clickEdge",({edge:s})=>En(s,"relation")),o.on("clickNode",({node:s})=>ot(s)),o.on("enterNode",({node:s})=>ot(s)),o.on("leaveNode",()=>ei()),ei()}function ei(){let n=P.renderer,a=P.relation.result?.paths[P.relation.selected];if(!n||P.view!=="relation"||!a)return;let e=n.getGraph(),t=new Set(a.edges.map(i=>i.edge_uid)),r=new Set(a.nodes.map(i=>i.node_id));e.forEachEdge(i=>{e.setEdgeAttribute(i,"color",t.has(i)?wl:ai),e.setEdgeAttribute(i,"size",t.has(i)?3.4:1.2)}),e.forEachNode(i=>n.setNodeState(i,{isActive:r.has(i)})),e.forEachEdge(i=>n.setEdgeState(i,{isActive:t.has(i)})),n.setGraphState({hasActiveSubgraph:!1}),n.refresh()}var ui={bridge:"C\u1EA7u n\u1ED1i",interlock:"Ng\u01B0\u1EDDi k\u1EBFt n\u1ED1i",multiplex:"Nhi\u1EC1u m\u1EB7t",cycle:"S\u1EDF h\u1EEFu v\xF2ng"},fg={bridge:"C\u1EA1nh n\u1ED1i hai c\u1EE5m doanh nghi\u1EC7p kh\xE1c nhau m\xE0 hai \u0111\u1EA7u kh\xF4ng c\xF3 \u0111\u1ED1i t\xE1c chung. C\u1EA1nh c\xE0ng hi\u1EBFm gi\u1EEFa hai c\u1EE5m v\xE0 b\u1ECF \u0111i th\xEC hai b\xEAn c\xE0ng xa nhau, \u0111i\u1EC3m c\xE0ng cao.",interlock:"M\u1ED9t ng\u01B0\u1EDDi gi\u1EEF gh\u1EBF l\xE3nh \u0111\u1EA1o \u1EDF nh\u1EEFng t\u1ED5 ch\u1EE9c thu\u1ED9c c\xE1c c\u1EE5m kh\xE1c nhau, v\u1ED1n kh\xF4ng li\xEAn h\u1EC7 g\xEC (ho\u1EB7c r\u1EA5t xa) n\u1EBFu kh\xF4ng c\xF3 ng\u01B0\u1EDDi \u0111\xF3.",multiplex:"Hai t\u1ED5 ch\u1EE9c g\u1EAFn v\u1EDBi nhau theo nhi\u1EC1u ki\u1EC3u c\xF9ng l\xFAc: s\u1EDF h\u1EEFu, t\xEDn d\u1EE5ng, h\u1EE3p t\xE1c.",cycle:"V\u1ED1n \u0111i m\u1ED9t v\xF2ng: A s\u1EDF h\u1EEFu B, B (c\xF3 th\u1EC3 qua C, D) s\u1EDF h\u1EEFu l\u1EA1i A."},gg={A_CORROBORATED:"x\xE1c nh\u1EADn ch\xE9o",B_SINGLE_EVENT:"s\u1EF1 ki\u1EC7n c\xF3 c\u01A1 quan",B_SINGLE_RULE:"lu\u1EADt m\u1ED9t c\xE2u",C_SINGLE_LLM:"ch\u1EC9 LLM, m\u1ED9t c\xE2u"};function pg(){ft("special"),P.special.result||Ya()}async function Ya(){let{kind:n}=P.special,a=++P.special.request;document.querySelectorAll("#special-kinds button").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.kind===n))),M("#special-help").textContent=fg[n],M("#special-result").innerHTML='<p class="muted">\u0110ang ph\xE2n t\xEDch c\u1EA5u tr\xFAc m\u1EA1ng\u2026</p>';try{let e=new URLSearchParams({kind:n,include_llm:M("#special-llm").checked,limit:40}),t=await Qe("/api/special?"+e);if(a!==P.special.request)return;P.special.result=t,P.special.selected=null,document.querySelectorAll("#special-kinds button").forEach(r=>{r.querySelector(".count").textContent=K(t.counts[r.dataset.kind])}),bg(),P.view==="special"&&t.items.length&&ti(0)}catch(e){a===P.special.request&&(M("#special-result").innerHTML=`<div class="empty-state">${Y(e.message)}</div>`)}}function vg(n){return n.kind==="interlock"?`${wt(n.person,"end")} <span class="arrow">gi\u1EEF gh\u1EBF \u1EDF</span> `+n.nodes.slice(1).map(a=>`<span class="org">${wt(a,n.pair.includes(a.node_id)?"end":"")}
        <small class="roles">${Y(a.roles.map(e=>Dt[e]||e).join(", "))}</small></span>`).join(""):n.kind==="cycle"?[...n.nodes,n.nodes[0]].map(a=>wt(a,"end")).join(' <span class="arrow">\u2192</span> '):`${wt(n.nodes[0],"end")} <span class="arrow">\u2194</span> ${wt(n.nodes[1],"end")}`}function mg(n,a){let e=n.edges.slice(0,5).map(r=>`<div><button type="button" class="chain-edge" data-edge="${Y(r.edge_uid)}"
      title="Xem c\xE2u b\u1EB1ng ch\u1EE9ng">${Y(r.subject_name)} \u2192 ${Y(Dt[r.predicate]||r.predicate)} \u2192 ${Y(r.object_name)}</button>
      <small>${K(r.article_count)} b\xE0i \xB7 ${Y(gg[r.support_tier]||r.support_tier||"")}</small></div>`).join(""),t=n.edges.find(r=>r.evidence)?.evidence;return`<article class="special-card${a===P.special.selected?" selected":""}" data-index="${a}">
    <header><span class="rank">#${a+1}</span><span class="tag">${Y(ui[n.kind])}</span>
      <span class="score" title="\u0110i\u1EC3m x\u1EBFp h\u1EA1ng trong c\xF9ng lo\u1EA1i, kh\xF4ng ph\u1EA3i x\xE1c su\u1EA5t">\u0111i\u1EC3m ${K(n.score,0)}</span></header>
    <div class="special-title">${vg(n)}</div>
    <ul class="reasons">${n.reasons.map(r=>`<li>${Y(r)}</li>`).join("")}</ul>
    <div class="special-edges">${e}${n.edges.length>5?`<small>\u2026 v\xE0 ${K(n.edges.length-5)} c\u1EA1nh kh\xE1c</small>`:""}</div>
    ${t?`<q>${Y((t.evidence_text||"").slice(0,240))}</q>
      <a class="source-link" href="${Y(t.source_url||"#")}" target="_blank" rel="noopener noreferrer">${Y(t.publisher||"B\xE0i b\xE1o")}
        \xB7 ${Y(t.published_at||"")}</a>`:""}
    <footer><button type="button" class="inline-action accent" data-draw="${a}">V\u1EBD tr\xEAn \u0111\u1ED3 th\u1ECB</button>
      <button type="button" class="inline-action" data-route="${a}">T\xECm \u0111\u01B0\u1EDDng gi\u1EEFa hai \u0111\u1EA7u</button></footer>
  </article>`}function bg(){let n=P.special.result;if(!n)return;let a=n.network;M("#special-result").innerHTML=n.items.length?`<p class="help">${K(n.total)} k\u1EBFt qu\u1EA3 \xB7 m\u1EA1ng doanh nghi\u1EC7p ${K(a.nodes)} node, ${K(a.pairs)} c\u1EB7p quan h\u1EC7,
        ${K(a.worlds_with_8_or_more)} c\u1EE5m t\u1EEB 8 node tr\u1EDF l\xEAn (kh\xF4ng t\xEDnh c\u01A1 quan nh\xE0 n\u01B0\u1EDBc v\xE0 tr\xE1i phi\u1EBFu).</p>
       <div class="special-list">${n.items.map(mg).join("")}</div>`:'<div class="empty-state"><strong>Kh\xF4ng c\xF3 k\u1EBFt qu\u1EA3</strong><p>Th\u1EED b\u1EADt "G\u1ED3m c\u1EA3 c\u1EA1nh ch\u1EC9 do LLM tr\xEDch".</p></div>';let e=M("#special-result");e.querySelectorAll("[data-draw]").forEach(t=>t.onclick=()=>ti(Number(t.dataset.draw))),e.querySelectorAll("[data-route]").forEach(t=>t.onclick=()=>yg(Number(t.dataset.route))),e.querySelectorAll("[data-edge]").forEach(t=>t.onclick=()=>En(t.dataset.edge,"special")),e.querySelectorAll(".special-card").forEach(t=>t.addEventListener("click",r=>{r.target.closest("button, a")||ti(Number(t.dataset.index))}))}function ti(n){P.special.selected=n,M("#special-result").querySelectorAll(".special-card").forEach(a=>a.classList.toggle("selected",Number(a.dataset.index)===n)),Fl(P.special.result.items[n])}function yg(n){let a=P.special.result.items[n],e=new Map(a.graph.nodes.map(i=>[i.node_id,i])),[t,r]=a.pair.map(i=>e.get(i));gt("a",t),gt("b",r),ft("relation"),li()}function Fl(n){if(!n)return;qa(),P.view="special",_n(),Va(),M("#graph-eyebrow").textContent="QUAN H\u1EC6 \u0110\u1EB6C BI\u1EC6T",M("#graph-title").textContent=ui[n.kind]+": "+(n.kind==="interlock"?n.person.name:n.nodes.map(r=>r.name).join(n.kind==="cycle"?" \u2192 ":" \u2194 ")),M("#graph-counts").textContent=`${K(n.graph.nodes.length)} node \xB7 ${K(n.graph.edges.length)} c\u1EA1nh trong khung`,M("#graph-note").textContent=n.kind==="bridge"?"Hai b\xEAn l\xE0 h\xE0ng x\xF3m g\u1EA7n nh\u1EA5t c\u1EE7a hai \u0111\u1EA7u c\u1EA1nh; c\u1EA1nh t\xF4 m\xE0u l\xE0 c\u1EA7u n\u1ED1i duy nh\u1EA5t gi\u1EEFa ch\xFAng. Click c\u1EA1nh \u0111\u1EC3 \u0111\u1ECDc b\u1EB1ng ch\u1EE9ng.":"C\u1EA1nh t\xF4 m\xE0u l\xE0 quan h\u1EC7 \u0111\u1EB7c bi\u1EC7t; c\xE1c node m\u1EDD l\xE0 h\xE0ng x\xF3m \u0111\u1EC3 th\u1EA5y b\u1ED1i c\u1EA3nh. Click c\u1EA1nh \u0111\u1EC3 \u0111\u1ECDc b\u1EB1ng ch\u1EE9ng.",M("#legend-path").hidden=!1,M("#legend-path-text").textContent="Quan h\u1EC7 \u0111\u1EB7c bi\u1EC7t";let a=new pt;for(let r of n.graph.nodes){let i=r.entity_type==="PERSON"?"circle":["REGULATOR","GOVERNMENT_AGENCY"].includes(r.entity_type)?"diamond":["BOND","BOND_ISSUE"].includes(r.entity_type)?"triangle":"square";a.addNode(r.node_id,{label:r.name,name:r.name,type:r.entity_type,x:r.x,y:-r.y,shape:i,showLabel:r.focus||n.graph.nodes.length<=14,size:r.focus?12:6,color:ni[r.entity_type]||"#a0b4c8"})}let e=new Map;for(let r of n.graph.edges){let i=[r.subject_id,r.object_id].sort().join("|"),o=e.get(i)||0;e.set(i,o+1),a.addEdgeWithKey(r.edge_uid,r.subject_id,r.object_id,{color:r.focus?wl:ai,size:r.focus?3.2:1.1,path:"curved",curvature:.1+o*.18,head:yn.has(r.predicate)?void 0:"arrow",predicate:r.predicate})}P.graphData={view:"special",nodes:n.graph.nodes.map(r=>({id:r.node_id,name:r.name,type:r.entity_type,pagerank:r.pagerank})),edges:n.graph.edges.map(r=>({uid:r.edge_uid,source:r.subject_id,target:r.object_id,predicate:r.predicate,article_count:r.article_count}))};let t=ii(a,!1,n.graph.nodes.length,n.graph.edges.length);P.renderer=t,t.on("clickEdge",({edge:r})=>En(r,"special")),t.on("enterNode",({node:r})=>ot(r)),t.on("leaveNode",()=>ot(null)),t.on("clickNode",({node:r})=>{let i=P.graphData.nodes.find(o=>o.id===r);i&&Xa(i.id)})}async function _g(){let n=Fe.get("kind");ui[n]&&(P.special.kind=n),ft("special"),await Ya(),P.special.result?.items.length||(P.view="overview",_n(),Tn())}async function xg(){let n=[Fe.get("a"),Fe.get("b")];try{let[a,e]=await Promise.all(n.map(t=>Qe(`/api/profile/${encodeURIComponent(t)}?mode=unified&limit=1`)));gt("a",a.node),gt("b",e.node),ft("relation"),await li()}catch{P.view="overview",_n(),Tn()}}M("#view-tabs").querySelectorAll("button").forEach(n=>n.onclick=()=>ja(n.dataset.view,n.dataset.view==="neighborhood"?P.focusId:null));M("#apply").onclick=()=>{let{nodeLimit:n,edgeLimit:a}=ri();(P.view==="global"||P.view==="community")&&(P.limits.global=[n,a]),P.view==="neighborhood"&&(P.limits.neighborhood=[n,a]),Tn(),M("#community-browser").hidden||xn(!0),document.body.classList.remove("filters-open")};M("#reset").onclick=()=>{M("#min-degree").value=1,M("#hops").value=1,document.querySelectorAll(".checks input").forEach(a=>{a.checked=!0}),P.limits={global:[300,700],neighborhood:[80,200]};let n=P.view==="neighborhood"?P.limits.neighborhood:P.limits.global;M("#node-limit").value=n[0],M("#edge-limit").value=n[1],Tn(),M("#community-browser").hidden||xn(!0)};M("#browse-communities").onclick=Cl;M("#community-close").onclick=()=>{M("#community-browser").hidden=!0};M("#community-more").onclick=()=>xn();var El;M("#community-search").oninput=()=>{clearTimeout(El),El=setTimeout(()=>xn(!0),180)};M("#open-filters").onclick=()=>document.body.classList.add("filters-open");M("#close-controls").onclick=()=>document.body.classList.remove("filters-open");M("#close-inspector").onclick=()=>document.body.classList.remove("inspector-open");M("#fit").onclick=()=>P.renderer?.getCamera().animate({x:.5,y:.5,ratio:1},{duration:350});oi(M("#search"),M("#search-results"),n=>Xa(n.node_id));oi(M("#rel-a"),M("#rel-a-results"),n=>gt("a",n));oi(M("#rel-b"),M("#rel-b-results"),n=>gt("b",n));M("#rel-a").addEventListener("input",()=>{P.relation.a=null,M("#rel-find").disabled=!0});M("#rel-b").addEventListener("input",()=>{P.relation.b=null,M("#rel-find").disabled=!0});M("#rel-swap").onclick=()=>{let{a:n,b:a}=P.relation;gt("a",a),gt("b",n)};M("#rel-find").onclick=li;document.querySelectorAll("#rel-groups button").forEach(n=>n.onclick=()=>n.setAttribute("aria-pressed",String(n.getAttribute("aria-pressed")!=="true")));M("#tab-profile").onclick=()=>ft("profile");M("#tab-relation").onclick=()=>si();M("#tab-special").onclick=()=>pg();document.querySelectorAll("#special-kinds button").forEach(n=>n.onclick=()=>{P.special.kind=n.dataset.kind,P.view==="special"&&Va(),Ya()});M("#special-llm").onchange=()=>Ya();M("#open-relation").onclick=()=>si(P.focusId&&P.graphData?.nodes.find(n=>n.id===P.focusId)?(n=>({node_id:n.id,name:n.name,entity_type:n.type}))(P.graphData.nodes.find(n=>n.id===P.focusId)):null);_n();ng();})();
/*! Bundled license information:

sigma/dist/edge-data-texture-e4fbbc22.esm.js:
  (*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE *)
*/
