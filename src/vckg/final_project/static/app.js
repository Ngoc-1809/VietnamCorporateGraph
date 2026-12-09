(()=>{var Dl=Object.create;var er=Object.defineProperty;var kl=Object.getOwnPropertyDescriptor;var Ll=Object.getOwnPropertyNames;var Cl=Object.getPrototypeOf,Pl=Object.prototype.hasOwnProperty;var Mt=(a,n)=>()=>(n||a((n={exports:{}}).exports,n),n.exports),Dn=(a,n)=>{for(var e in n)er(a,e,{get:n[e],enumerable:!0})},Fl=(a,n,e,t)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of Ll(n))!Pl.call(a,r)&&r!==e&&er(a,r,{get:()=>n[r],enumerable:!(t=kl(n,r))||t.enumerable});return a};var yt=(a,n,e)=>(e=a!=null?Dl(Cl(a)):{},Fl(n||!a||!a.__esModule?er(e,"default",{value:a,enumerable:!0}):e,a));var an=Mt((Zg,gr)=>{"use strict";var nn=typeof Reflect=="object"?Reflect:null,Ni=nn&&typeof nn.apply=="function"?nn.apply:function(n,e,t){return Function.prototype.apply.call(n,e,t)},la;nn&&typeof nn.ownKeys=="function"?la=nn.ownKeys:Object.getOwnPropertySymbols?la=function(n){return Object.getOwnPropertyNames(n).concat(Object.getOwnPropertySymbols(n))}:la=function(n){return Object.getOwnPropertyNames(n)};function pd(a){console&&console.warn&&console.warn(a)}var Mi=Number.isNaN||function(n){return n!==n};function de(){de.init.call(this)}gr.exports=de;gr.exports.once=yd;de.EventEmitter=de;de.prototype._events=void 0;de.prototype._eventsCount=0;de.prototype._maxListeners=void 0;var zi=10;function da(a){if(typeof a!="function")throw new TypeError('The "listener" argument must be of type Function. Received type '+typeof a)}Object.defineProperty(de,"defaultMaxListeners",{enumerable:!0,get:function(){return zi},set:function(a){if(typeof a!="number"||a<0||Mi(a))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+a+".");zi=a}});de.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0};de.prototype.setMaxListeners=function(n){if(typeof n!="number"||n<0||Mi(n))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+n+".");return this._maxListeners=n,this};function $i(a){return a._maxListeners===void 0?de.defaultMaxListeners:a._maxListeners}de.prototype.getMaxListeners=function(){return $i(this)};de.prototype.emit=function(n){for(var e=[],t=1;t<arguments.length;t++)e.push(arguments[t]);var r=n==="error",i=this._events;if(i!==void 0)r=r&&i.error===void 0;else if(!r)return!1;if(r){var o;if(e.length>0&&(o=e[0]),o instanceof Error)throw o;var s=new Error("Unhandled error."+(o?" ("+o.message+")":""));throw s.context=o,s}var l=i[n];if(l===void 0)return!1;if(typeof l=="function")Ni(l,this,e);else for(var d=l.length,c=Hi(l,d),t=0;t<d;++t)Ni(c[t],this,e);return!0};function Oi(a,n,e,t){var r,i,o;if(da(e),i=a._events,i===void 0?(i=a._events=Object.create(null),a._eventsCount=0):(i.newListener!==void 0&&(a.emit("newListener",n,e.listener?e.listener:e),i=a._events),o=i[n]),o===void 0)o=i[n]=e,++a._eventsCount;else if(typeof o=="function"?o=i[n]=t?[e,o]:[o,e]:t?o.unshift(e):o.push(e),r=$i(a),r>0&&o.length>r&&!o.warned){o.warned=!0;var s=new Error("Possible EventEmitter memory leak detected. "+o.length+" "+String(n)+" listeners added. Use emitter.setMaxListeners() to increase limit");s.name="MaxListenersExceededWarning",s.emitter=a,s.type=n,s.count=o.length,pd(s)}return a}de.prototype.addListener=function(n,e){return Oi(this,n,e,!1)};de.prototype.on=de.prototype.addListener;de.prototype.prependListener=function(n,e){return Oi(this,n,e,!0)};function vd(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function Bi(a,n,e){var t={fired:!1,wrapFn:void 0,target:a,type:n,listener:e},r=vd.bind(t);return r.listener=e,t.wrapFn=r,r}de.prototype.once=function(n,e){return da(e),this.on(n,Bi(this,n,e)),this};de.prototype.prependOnceListener=function(n,e){return da(e),this.prependListener(n,Bi(this,n,e)),this};de.prototype.removeListener=function(n,e){var t,r,i,o,s;if(da(e),r=this._events,r===void 0)return this;if(t=r[n],t===void 0)return this;if(t===e||t.listener===e)--this._eventsCount===0?this._events=Object.create(null):(delete r[n],r.removeListener&&this.emit("removeListener",n,t.listener||e));else if(typeof t!="function"){for(i=-1,o=t.length-1;o>=0;o--)if(t[o]===e||t[o].listener===e){s=t[o].listener,i=o;break}if(i<0)return this;i===0?t.shift():md(t,i),t.length===1&&(r[n]=t[0]),r.removeListener!==void 0&&this.emit("removeListener",n,s||e)}return this};de.prototype.off=de.prototype.removeListener;de.prototype.removeAllListeners=function(n){var e,t,r;if(t=this._events,t===void 0)return this;if(t.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):t[n]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete t[n]),this;if(arguments.length===0){var i=Object.keys(t),o;for(r=0;r<i.length;++r)o=i[r],o!=="removeListener"&&this.removeAllListeners(o);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(e=t[n],typeof e=="function")this.removeListener(n,e);else if(e!==void 0)for(r=e.length-1;r>=0;r--)this.removeListener(n,e[r]);return this};function Wi(a,n,e){var t=a._events;if(t===void 0)return[];var r=t[n];return r===void 0?[]:typeof r=="function"?e?[r.listener||r]:[r]:e?bd(r):Hi(r,r.length)}de.prototype.listeners=function(n){return Wi(this,n,!0)};de.prototype.rawListeners=function(n){return Wi(this,n,!1)};de.listenerCount=function(a,n){return typeof a.listenerCount=="function"?a.listenerCount(n):Ui.call(a,n)};de.prototype.listenerCount=Ui;function Ui(a){var n=this._events;if(n!==void 0){var e=n[a];if(typeof e=="function")return 1;if(e!==void 0)return e.length}return 0}de.prototype.eventNames=function(){return this._eventsCount>0?la(this._events):[]};function Hi(a,n){for(var e=new Array(n),t=0;t<n;++t)e[t]=a[t];return e}function md(a,n){for(;n+1<a.length;n++)a[n]=a[n+1];a.pop()}function bd(a){for(var n=new Array(a.length),e=0;e<n.length;++e)n[e]=a[e].listener||a[e];return n}function yd(a,n){return new Promise(function(e,t){function r(o){a.removeListener(n,i),t(o)}function i(){typeof a.removeListener=="function"&&a.removeListener("error",r),e([].slice.call(arguments))}qi(a,n,i,{once:!0}),n!=="error"&&xd(a,r,{once:!0})})}function xd(a,n,e){typeof a.on=="function"&&qi(a,"error",n,e)}function qi(a,n,e,t){if(typeof a.on=="function")t.once?a.once(n,e):a.on(n,e);else if(typeof a.addEventListener=="function")a.addEventListener(n,function r(i){t.once&&a.removeEventListener(n,r),e(i)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof a)}});var ma=Mt((Jg,io)=>{io.exports=function(n){return n!==null&&typeof n=="object"&&typeof n.addUndirectedEdgeWithKey=="function"&&typeof n.dropNode=="function"&&typeof n.multi=="boolean"}});var so=Mt(ba=>{function Ac(a){return typeof a!="number"||isNaN(a)?1:a}function Rc(a,n){var e={},t=function(o){return typeof o>"u"?n:o};typeof n=="function"&&(t=n);var r=function(o){return t(o[a])},i=function(){return t(void 0)};return typeof a=="string"?(e.fromAttributes=r,e.fromGraph=function(o,s){return r(o.getNodeAttributes(s))},e.fromEntry=function(o,s){return r(s)}):typeof a=="function"?(e.fromAttributes=function(){throw new Error("graphology-utils/getters/createNodeValueGetter: irrelevant usage.")},e.fromGraph=function(o,s){return t(a(s,o.getNodeAttributes(s)))},e.fromEntry=function(o,s){return t(a(o,s))}):(e.fromAttributes=i,e.fromGraph=i,e.fromEntry=i),e}function oo(a,n){var e={},t=function(o){return typeof o>"u"?n:o};typeof n=="function"&&(t=n);var r=function(o){return t(o[a])},i=function(){return t(void 0)};return typeof a=="string"?(e.fromAttributes=r,e.fromGraph=function(o,s){return r(o.getEdgeAttributes(s))},e.fromEntry=function(o,s){return r(s)},e.fromPartialEntry=e.fromEntry,e.fromMinimalEntry=e.fromEntry):typeof a=="function"?(e.fromAttributes=function(){throw new Error("graphology-utils/getters/createEdgeValueGetter: irrelevant usage.")},e.fromGraph=function(o,s){var l=o.extremities(s);return t(a(s,o.getEdgeAttributes(s),l[0],l[1],o.getNodeAttributes(l[0]),o.getNodeAttributes(l[1]),o.isUndirected(s)))},e.fromEntry=function(o,s,l,d,c,u,f){return t(a(o,s,l,d,c,u,f))},e.fromPartialEntry=function(o,s,l,d){return t(a(o,s,l,d))},e.fromMinimalEntry=function(o,s){return t(a(o,s))}):(e.fromAttributes=i,e.fromGraph=i,e.fromEntry=i,e.fromMinimalEntry=i),e}ba.createNodeValueGetter=Rc;ba.createEdgeValueGetter=oo;ba.createEdgeWeightGetter=function(a){return oo(a,Ac)}});var fo=Mt((tp,ho)=>{var be=0,he=1,ie=2,oe=3,pt=4,vt=5,se=6,lo=7,ya=8,co=9,Dc=0,kc=1,Lc=2,Te=0,Ye=1,Pe=2,Wt=3,wt=4,pe=5,ze=6,ot=7,st=8,uo=3,nt=10,Cc=3,De=9,xr=10;ho.exports=function(n,e,t){var r,i,o,s,l,d,c,u,f,g,h=e.length,p=t.length,v=n.adjustSizes,m=n.barnesHutTheta*n.barnesHutTheta,b,y,_,x,E,T,w,S=[];for(o=0;o<h;o+=nt)e[o+pt]=e[o+ie],e[o+vt]=e[o+oe],e[o+ie]=0,e[o+oe]=0;if(n.outboundAttractionDistribution){for(b=0,o=0;o<h;o+=nt)b+=e[o+se];b/=h/nt}if(n.barnesHutOptimize){var C=1/0,A=-1/0,R=1/0,L=-1/0,k,F,z;for(o=0;o<h;o+=nt)C=Math.min(C,e[o+be]),A=Math.max(A,e[o+be]),R=Math.min(R,e[o+he]),L=Math.max(L,e[o+he]);var N=A-C,I=L-R;for(N>I?(R-=(N-I)/2,L=R+N):(C-=(I-N)/2,A=C+I),S[0+Te]=-1,S[0+Ye]=(C+A)/2,S[0+Pe]=(R+L)/2,S[0+Wt]=Math.max(A-C,L-R),S[0+wt]=-1,S[0+pe]=-1,S[0+ze]=0,S[0+ot]=0,S[0+st]=0,r=1,o=0;o<h;o+=nt)for(i=0,z=uo;;)if(S[i+pe]>=0){e[o+be]<S[i+Ye]?e[o+he]<S[i+Pe]?k=S[i+pe]:k=S[i+pe]+De:e[o+he]<S[i+Pe]?k=S[i+pe]+De*2:k=S[i+pe]+De*3,S[i+ot]=(S[i+ot]*S[i+ze]+e[o+be]*e[o+se])/(S[i+ze]+e[o+se]),S[i+st]=(S[i+st]*S[i+ze]+e[o+he]*e[o+se])/(S[i+ze]+e[o+se]),S[i+ze]+=e[o+se],i=k;continue}else if(S[i+Te]<0){S[i+Te]=o;break}else{if(S[i+pe]=r*De,u=S[i+Wt]/2,f=S[i+pe],S[f+Te]=-1,S[f+Ye]=S[i+Ye]-u,S[f+Pe]=S[i+Pe]-u,S[f+Wt]=u,S[f+wt]=f+De,S[f+pe]=-1,S[f+ze]=0,S[f+ot]=0,S[f+st]=0,f+=De,S[f+Te]=-1,S[f+Ye]=S[i+Ye]-u,S[f+Pe]=S[i+Pe]+u,S[f+Wt]=u,S[f+wt]=f+De,S[f+pe]=-1,S[f+ze]=0,S[f+ot]=0,S[f+st]=0,f+=De,S[f+Te]=-1,S[f+Ye]=S[i+Ye]+u,S[f+Pe]=S[i+Pe]-u,S[f+Wt]=u,S[f+wt]=f+De,S[f+pe]=-1,S[f+ze]=0,S[f+ot]=0,S[f+st]=0,f+=De,S[f+Te]=-1,S[f+Ye]=S[i+Ye]+u,S[f+Pe]=S[i+Pe]+u,S[f+Wt]=u,S[f+wt]=S[i+wt],S[f+pe]=-1,S[f+ze]=0,S[f+ot]=0,S[f+st]=0,r+=4,e[S[i+Te]+be]<S[i+Ye]?e[S[i+Te]+he]<S[i+Pe]?k=S[i+pe]:k=S[i+pe]+De:e[S[i+Te]+he]<S[i+Pe]?k=S[i+pe]+De*2:k=S[i+pe]+De*3,S[i+ze]=e[S[i+Te]+se],S[i+ot]=e[S[i+Te]+be],S[i+st]=e[S[i+Te]+he],S[k+Te]=S[i+Te],S[i+Te]=-1,e[o+be]<S[i+Ye]?e[o+he]<S[i+Pe]?F=S[i+pe]:F=S[i+pe]+De:e[o+he]<S[i+Pe]?F=S[i+pe]+De*2:F=S[i+pe]+De*3,k===F)if(z--){i=k;continue}else{z=uo;break}S[F+Te]=o;break}}if(n.barnesHutOptimize)for(y=n.scalingRatio,o=0;o<h;o+=nt)for(i=0;;)if(S[i+pe]>=0)if(T=Math.pow(e[o+be]-S[i+ot],2)+Math.pow(e[o+he]-S[i+st],2),g=S[i+Wt],4*g*g/T<m){if(_=e[o+be]-S[i+ot],x=e[o+he]-S[i+st],v===!0?T>0?(w=y*e[o+se]*S[i+ze]/T,e[o+ie]+=_*w,e[o+oe]+=x*w):T<0&&(w=-y*e[o+se]*S[i+ze]/Math.sqrt(T),e[o+ie]+=_*w,e[o+oe]+=x*w):T>0&&(w=y*e[o+se]*S[i+ze]/T,e[o+ie]+=_*w,e[o+oe]+=x*w),i=S[i+wt],i<0)break;continue}else{i=S[i+pe];continue}else{if(d=S[i+Te],d>=0&&d!==o&&(_=e[o+be]-e[d+be],x=e[o+he]-e[d+he],T=_*_+x*x,v===!0?T>0?(w=y*e[o+se]*e[d+se]/T,e[o+ie]+=_*w,e[o+oe]+=x*w):T<0&&(w=-y*e[o+se]*e[d+se]/Math.sqrt(T),e[o+ie]+=_*w,e[o+oe]+=x*w):T>0&&(w=y*e[o+se]*e[d+se]/T,e[o+ie]+=_*w,e[o+oe]+=x*w)),i=S[i+wt],i<0)break;continue}else for(y=n.scalingRatio,s=0;s<h;s+=nt)for(l=0;l<s;l+=nt)_=e[s+be]-e[l+be],x=e[s+he]-e[l+he],v===!0?(T=Math.sqrt(_*_+x*x)-e[s+ya]-e[l+ya],T>0?(w=y*e[s+se]*e[l+se]/T/T,e[s+ie]+=_*w,e[s+oe]+=x*w,e[l+ie]-=_*w,e[l+oe]-=x*w):T<0&&(w=100*y*e[s+se]*e[l+se],e[s+ie]+=_*w,e[s+oe]+=x*w,e[l+ie]-=_*w,e[l+oe]-=x*w)):(T=Math.sqrt(_*_+x*x),T>0&&(w=y*e[s+se]*e[l+se]/T/T,e[s+ie]+=_*w,e[s+oe]+=x*w,e[l+ie]-=_*w,e[l+oe]-=x*w));for(f=n.gravity/n.scalingRatio,y=n.scalingRatio,o=0;o<h;o+=nt)w=0,_=e[o+be],x=e[o+he],T=Math.sqrt(Math.pow(_,2)+Math.pow(x,2)),n.strongGravityMode?T>0&&(w=y*e[o+se]*f):T>0&&(w=y*e[o+se]*f/T),e[o+ie]-=_*w,e[o+oe]-=x*w;for(y=1*(n.outboundAttractionDistribution?b:1),c=0;c<p;c+=Cc)s=t[c+Dc],l=t[c+kc],u=t[c+Lc],E=Math.pow(u,n.edgeWeightInfluence),_=e[s+be]-e[l+be],x=e[s+he]-e[l+he],v===!0?(T=Math.sqrt(_*_+x*x)-e[s+ya]-e[l+ya],n.linLogMode?n.outboundAttractionDistribution?T>0&&(w=-y*E*Math.log(1+T)/T/e[s+se]):T>0&&(w=-y*E*Math.log(1+T)/T):n.outboundAttractionDistribution?T>0&&(w=-y*E/e[s+se]):T>0&&(w=-y*E)):(T=Math.sqrt(Math.pow(_,2)+Math.pow(x,2)),n.linLogMode?n.outboundAttractionDistribution?T>0&&(w=-y*E*Math.log(1+T)/T/e[s+se]):T>0&&(w=-y*E*Math.log(1+T)/T):n.outboundAttractionDistribution?(T=1,w=-y*E/e[s+se]):(T=1,w=-y*E)),T>0&&(e[s+ie]+=_*w,e[s+oe]+=x*w,e[l+ie]-=_*w,e[l+oe]-=x*w);var G,M,q,H,K,V;if(v===!0)for(o=0;o<h;o+=nt)e[o+co]!==1&&(G=Math.sqrt(Math.pow(e[o+ie],2)+Math.pow(e[o+oe],2)),G>xr&&(e[o+ie]=e[o+ie]*xr/G,e[o+oe]=e[o+oe]*xr/G),M=e[o+se]*Math.sqrt((e[o+pt]-e[o+ie])*(e[o+pt]-e[o+ie])+(e[o+vt]-e[o+oe])*(e[o+vt]-e[o+oe])),q=Math.sqrt((e[o+pt]+e[o+ie])*(e[o+pt]+e[o+ie])+(e[o+vt]+e[o+oe])*(e[o+vt]+e[o+oe]))/2,H=.1*Math.log(1+q)/(1+Math.sqrt(M)),K=e[o+be]+e[o+ie]*(H/n.slowDown),e[o+be]=K,V=e[o+he]+e[o+oe]*(H/n.slowDown),e[o+he]=V);else for(o=0;o<h;o+=nt)e[o+co]!==1&&(M=e[o+se]*Math.sqrt((e[o+pt]-e[o+ie])*(e[o+pt]-e[o+ie])+(e[o+vt]-e[o+oe])*(e[o+vt]-e[o+oe])),q=Math.sqrt((e[o+pt]+e[o+ie])*(e[o+pt]+e[o+ie])+(e[o+vt]+e[o+oe])*(e[o+vt]+e[o+oe]))/2,H=e[o+lo]*Math.log(1+q)/(1+Math.sqrt(M)),e[o+lo]=Math.min(1,Math.sqrt(H*(Math.pow(e[o+ie],2)+Math.pow(e[o+oe],2))/(1+Math.sqrt(M)))),K=e[o+be]+e[o+ie]*(H/n.slowDown),e[o+be]=K,V=e[o+he]+e[o+oe]*(H/n.slowDown),e[o+he]=V);return{}}});var po=Mt(At=>{var Gn=10,go=3;At.assign=function(a){a=a||{};var n=Array.prototype.slice.call(arguments).slice(1),e,t,r;for(e=0,r=n.length;e<r;e++)if(n[e])for(t in n[e])a[t]=n[e][t];return a};At.validateSettings=function(a){return"linLogMode"in a&&typeof a.linLogMode!="boolean"?{message:"the `linLogMode` setting should be a boolean."}:"outboundAttractionDistribution"in a&&typeof a.outboundAttractionDistribution!="boolean"?{message:"the `outboundAttractionDistribution` setting should be a boolean."}:"adjustSizes"in a&&typeof a.adjustSizes!="boolean"?{message:"the `adjustSizes` setting should be a boolean."}:"edgeWeightInfluence"in a&&typeof a.edgeWeightInfluence!="number"?{message:"the `edgeWeightInfluence` setting should be a number."}:"scalingRatio"in a&&!(typeof a.scalingRatio=="number"&&a.scalingRatio>=0)?{message:"the `scalingRatio` setting should be a number >= 0."}:"strongGravityMode"in a&&typeof a.strongGravityMode!="boolean"?{message:"the `strongGravityMode` setting should be a boolean."}:"gravity"in a&&!(typeof a.gravity=="number"&&a.gravity>=0)?{message:"the `gravity` setting should be a number >= 0."}:"slowDown"in a&&!(typeof a.slowDown=="number"||a.slowDown>=0)?{message:"the `slowDown` setting should be a number >= 0."}:"barnesHutOptimize"in a&&typeof a.barnesHutOptimize!="boolean"?{message:"the `barnesHutOptimize` setting should be a boolean."}:"barnesHutTheta"in a&&!(typeof a.barnesHutTheta=="number"&&a.barnesHutTheta>=0)?{message:"the `barnesHutTheta` setting should be a number >= 0."}:null};At.graphToByteArrays=function(a,n){var e=a.order,t=a.size,r={},i,o=new Float32Array(e*Gn),s=new Float32Array(t*go);return i=0,a.forEachNode(function(l,d){r[l]=i,o[i]=d.x,o[i+1]=d.y,o[i+2]=0,o[i+3]=0,o[i+4]=0,o[i+5]=0,o[i+6]=1,o[i+7]=1,o[i+8]=d.size||1,o[i+9]=d.fixed?1:0,i+=Gn}),i=0,a.forEachEdge(function(l,d,c,u,f,g,h){var p=r[c],v=r[u],m=n(l,d,c,u,f,g,h);o[p+6]+=m,o[v+6]+=m,s[i]=p,s[i+1]=v,s[i+2]=m,i+=go}),{nodes:o,edges:s}};At.assignLayoutChanges=function(a,n,e){var t=0;a.updateEachNodeAttributes(function(r,i){return i.x=n[t],i.y=n[t+1],t+=Gn,e?e(r,i):i})};At.readGraphPositions=function(a,n){var e=0;a.forEachNode(function(t,r){n[e]=r.x,n[e+1]=r.y,e+=Gn})};At.collectLayoutChanges=function(a,n,e){for(var t=a.nodes(),r={},i=0,o=0,s=n.length;i<s;i+=Gn){if(e){var l=Object.assign({},a.getNodeAttributes(t[o]));l.x=n[i],l.y=n[i+1],l=e(t[o],l),r[t[o]]={x:l.x,y:l.y}}else r[t[o]]={x:n[i],y:n[i+1]};o++}return r};At.createWorker=function(n){var e=window.URL||window.webkitURL,t=n.toString(),r=e.createObjectURL(new Blob(["("+t+").call(this);"],{type:"text/javascript"})),i=new Worker(r);return e.revokeObjectURL(r),i}});var mo=Mt((ap,vo)=>{vo.exports={linLogMode:!1,outboundAttractionDistribution:!1,adjustSizes:!1,edgeWeightInfluence:1,scalingRatio:1,strongGravityMode:!1,gravity:1,slowDown:1,barnesHutOptimize:!1,barnesHutTheta:.5}});var xo=Mt((rp,yo)=>{var Pc=ma(),Fc=so().createEdgeWeightGetter,Ic=fo(),Nn=po(),Gc=mo();function bo(a,n,e){if(!Pc(n))throw new Error("graphology-layout-forceatlas2: the given graph is not a valid graphology instance.");typeof e=="number"&&(e={iterations:e});var t=e.iterations;if(typeof t!="number")throw new Error("graphology-layout-forceatlas2: invalid number of iterations.");if(t<=0)throw new Error("graphology-layout-forceatlas2: you should provide a positive number of iterations.");var r=Fc("getEdgeWeight"in e?e.getEdgeWeight:"weight").fromEntry,i=typeof e.outputReducer=="function"?e.outputReducer:null,o=Nn.assign({},Gc,e.settings),s=Nn.validateSettings(o);if(s)throw new Error("graphology-layout-forceatlas2: "+s.message);var l=Nn.graphToByteArrays(n,r),d;for(d=0;d<t;d++)Ic(o,l.nodes,l.edges);if(a){Nn.assignLayoutChanges(n,l.nodes,i);return}return Nn.collectLayoutChanges(n,l.nodes)}function Nc(a){var n=typeof a=="number"?a:a.order;return{barnesHutOptimize:n>2e3,strongGravityMode:!0,gravity:.05,scalingRatio:10,slowDown:1+Math.log(n)}}var _r=bo.bind(null,!1);_r.assign=bo.bind(null,!0);_r.inferSettings=Nc;yo.exports=_r});var xt=new Map,na=new Map,Il=60;async function We(a,{cacheable:n=!0,signal:e}={}){if(n&&xt.has(a))return xt.get(a);if(n&&na.has(a))return na.get(a);let t=fetch(a,{signal:e,headers:{Accept:"application/json"}}).then(async r=>{if(!r.ok){let i=`${r.status}`;try{i=(await r.json()).detail||i}catch{}throw new Error(i)}return r.json()});n&&na.set(a,t);try{let r=await t;return n&&(xt.set(a,r),xt.size>Il&&xt.delete(xt.keys().next().value)),r}finally{na.delete(a)}}var vi=a=>xt.get(a),Ee={home:()=>We("/api/site/home"),search:(a,n=8)=>We(`/api/site/search?q=${encodeURIComponent(a)}&limit=${n}`),entityUrl:a=>`/api/site/entity/${encodeURIComponent(a)}`,entity:a=>We(`/api/site/entity/${encodeURIComponent(a)}`),network:()=>We("/api/site/network"),relation:(a,n,{excludeAuthorities:e=!0,currentOnly:t=!1}={})=>We(`/api/relation?start_id=${encodeURIComponent(a)}&target_id=${encodeURIComponent(n)}&k=4&max_hops=5&exclude_authorities=${e}&current_only=${t}`),community:(a,n=260)=>We(`/api/graph/subgraph?scope=community&community_id=${a}&max_nodes=${n}&max_edges=${n*3}`),edges:a=>We(`/api/site/edges?${a.map(n=>`uids=${encodeURIComponent(n)}`).join("&")}`),edge:a=>We(`/api/graph/edge/${encodeURIComponent(a)}?limit=6`)},kn=new Map;function Re(a){!a||xt.has(Ee.entityUrl(a))||kn.has(a)||kn.set(a,setTimeout(()=>{kn.delete(a),Ee.entity(a).catch(()=>{})},120))}function mi(a){clearTimeout(kn.get(a)),kn.delete(a)}async function bi(a,n,e){let t=await fetch("/api/chat/stream",{method:"POST",headers:{"Content-Type":"application/json; charset=utf-8"},body:JSON.stringify(a),signal:e});if(!t.ok||!t.body)throw new Error(`HTTP ${t.status}`);let r=t.body.getReader(),i=new TextDecoder,o="";for(;;){let{value:s,done:l}=await r.read();if(l)break;o+=i.decode(s,{stream:!0});let d;for(;(d=o.indexOf(`

`))>=0;){let c=o.slice(0,d);o=o.slice(d+2);let u=(c.match(/^event: (.*)$/m)||[])[1]||"message",f=(c.match(/^data: (.*)$/m)||[])[1];f&&n(u,JSON.parse(f))}}}var it={lead:{label:"L\xE3nh \u0111\u1EA1o",color:"var(--lead)"},own:{label:"S\u1EDF h\u1EEFu v\u1ED1n",color:"var(--own)"},deal:{label:"Giao d\u1ECBch",color:"var(--deal)"},partner:{label:"H\u1EE3p t\xE1c",color:"var(--partner)"},legal:{label:"Ph\xE1p l\xFD",color:"var(--legal)"}},_t=["lead","own","deal","partner","legal"],Me={CHAIR_OF:{family:"lead",role:"Ch\u1EE7 t\u1ECBch",verb:"l\xE0 ch\u1EE7 t\u1ECBch",past:"t\u1EEBng l\xE0 ch\u1EE7 t\u1ECBch"},CEO_OF:{family:"lead",role:"T\u1ED5ng gi\xE1m \u0111\u1ED1c",verb:"l\xE0 t\u1ED5ng gi\xE1m \u0111\u1ED1c",past:"t\u1EEBng l\xE0 t\u1ED5ng gi\xE1m \u0111\u1ED1c"},BOARD_MEMBER_OF:{family:"lead",role:"Th\xE0nh vi\xEAn H\u0110QT",verb:"l\xE0 th\xE0nh vi\xEAn H\u0110QT",past:"t\u1EEBng l\xE0 th\xE0nh vi\xEAn H\u0110QT"},FOUNDED:{family:"lead",role:"S\xE1ng l\u1EADp",verb:"s\xE1ng l\u1EADp",past:"s\xE1ng l\u1EADp"},OWNS_SHARES_IN:{family:"own",role:"C\u1ED5 \u0111\xF4ng",verb:"s\u1EDF h\u1EEFu c\u1ED5 ph\u1EA7n t\u1EA1i",past:"t\u1EEBng s\u1EDF h\u1EEFu c\u1ED5 ph\u1EA7n t\u1EA1i"},SUBSIDIARY_OF:{family:"own",role:"C\xF4ng ty con",verb:"l\xE0 c\xF4ng ty con c\u1EE7a",past:"t\u1EEBng l\xE0 c\xF4ng ty con c\u1EE7a"},ACQUIRED:{family:"deal",role:"Mua l\u1EA1i",verb:"mua l\u1EA1i",past:"\u0111\xE3 mua l\u1EA1i"},LENDS_TO:{family:"deal",role:"Cho vay",verb:"cho vay",past:"t\u1EEBng cho vay"},ISSUED_BOND:{family:"deal",role:"Ph\xE1t h\xE0nh tr\xE1i phi\u1EBFu",verb:"ph\xE1t h\xE0nh",past:"\u0111\xE3 ph\xE1t h\xE0nh"},JOINT_VENTURE_WITH:{family:"partner",role:"Li\xEAn doanh",verb:"li\xEAn doanh v\u1EDBi",past:"t\u1EEBng li\xEAn doanh v\u1EDBi"},PARTNERS_WITH:{family:"partner",role:"H\u1EE3p t\xE1c",verb:"h\u1EE3p t\xE1c v\u1EDBi",past:"t\u1EEBng h\u1EE3p t\xE1c v\u1EDBi"},SANCTIONED_BY:{family:"legal",role:"X\u1EED ph\u1EA1t",verb:"b\u1ECB x\u1EED ph\u1EA1t b\u1EDFi",past:"t\u1EEBng b\u1ECB x\u1EED ph\u1EA1t b\u1EDFi"},PROSECUTED_BY:{family:"legal",role:"Kh\u1EDFi t\u1ED1 / truy t\u1ED1",verb:"b\u1ECB kh\u1EDFi t\u1ED1/truy t\u1ED1 b\u1EDFi",past:"t\u1EEBng b\u1ECB kh\u1EDFi t\u1ED1/truy t\u1ED1 b\u1EDFi"}},Ue={ORGANIZATION:"Doanh nghi\u1EC7p",BANK:"Ng\xE2n h\xE0ng",PERSON:"C\xE1 nh\xE2n",REGULATOR:"C\u01A1 quan qu\u1EA3n l\xFD",GOVERNMENT_AGENCY:"C\u01A1 quan nh\xE0 n\u01B0\u1EDBc",BOND_ISSUE:"\u0110\u1EE3t tr\xE1i phi\u1EBFu"},Le=a=>a==="REGULATOR"||a==="GOVERNMENT_AGENCY",ut=a=>a==="PERSON",ee=a=>(Me[a]||{}).family||"partner",Gl=new Set(["HISTORICAL","ENDED"]);function Ce(a){return a.successor||a.superseded_by||Gl.has(a.factual_status)?"past":a.factual_status==="PLANNED"?"planned":a.factual_status==="ALLEGED"?"alleged":a.factual_status==="UNKNOWN"?"unknown":"current"}var yi={current:"Hi\u1EC7n h\xE0nh",past:"\u0110\xE3 k\u1EBFt th\xFAc",planned:"D\u1EF1 ki\u1EBFn",alleged:"B\u1ECB c\xE1o bu\u1ED9c",unknown:"Ch\u01B0a r\xF5"};function ht(a){let n=Ce(a);return n==="current"&&ee(a.predicate)==="lead"?"\u0110\u01B0\u01A1ng nhi\u1EC7m":n==="past"&&ee(a.predicate)==="lead"?"\u0110\xE3 th\xF4i":a.predicate==="ISSUED_BOND"?n==="planned"?"K\u1EBF ho\u1EA1ch ph\xE1t h\xE0nh":"\u0110\xE3 ph\xE1t h\xE0nh":yi[n]}function Ie(a,{html:n=!1,link:e=null}={}){let t=Me[a.predicate]||{verb:a.predicate,past:a.predicate},r=Ce(a),i=(s,l)=>n&&e?e(s,l):n?P(l):l,o=r==="past"?t.past:r==="planned"?`d\u1EF1 ki\u1EBFn ${t.verb.replace(/^là /,"l\xE0 ")}`:t.verb;return`${i(a.subject_id,a.subject_name)} ${o} ${i(a.object_id,a.object_name)}`}function Jt(a){let n=a.center_is==="subject";switch(a.predicate){case"CHAIR_OF":return n?"Ch\u1EE7 t\u1ECBch t\u1EA1i":"Ch\u1EE7 t\u1ECBch";case"CEO_OF":return n?"T\u1ED5ng gi\xE1m \u0111\u1ED1c t\u1EA1i":"T\u1ED5ng gi\xE1m \u0111\u1ED1c";case"BOARD_MEMBER_OF":return n?"Th\xE0nh vi\xEAn H\u0110QT t\u1EA1i":"Th\xE0nh vi\xEAn H\u0110QT";case"FOUNDED":return n?"\u0110\xE3 s\xE1ng l\u1EADp":"Ng\u01B0\u1EDDi s\xE1ng l\u1EADp";case"OWNS_SHARES_IN":return n?"N\u1EAFm c\u1ED5 ph\u1EA7n":"C\u1ED5 \u0111\xF4ng";case"SUBSIDIARY_OF":return n?"C\xF4ng ty m\u1EB9":"C\xF4ng ty con";case"ACQUIRED":return n?"\u0110\xE3 mua l\u1EA1i":"B\xEAn mua l\u1EA1i";case"LENDS_TO":return n?"B\xEAn vay":"B\xEAn cho vay";case"ISSUED_BOND":return n?"Tr\xE1i phi\u1EBFu ph\xE1t h\xE0nh":"T\u1ED5 ch\u1EE9c ph\xE1t h\xE0nh";case"JOINT_VENTURE_WITH":return"Li\xEAn doanh";case"PARTNERS_WITH":return"\u0110\u1ED1i t\xE1c";case"SANCTIONED_BY":return n?"C\u01A1 quan x\u1EED ph\u1EA1t":"\u0110\xE3 x\u1EED ph\u1EA1t";case"PROSECUTED_BY":return n?"C\u01A1 quan kh\u1EDFi t\u1ED1":"\u0110\xE3 kh\u1EDFi t\u1ED1/truy t\u1ED1";default:return a.predicate}}function ye(a){if(!a)return"";let[n,e,t]=a.split("-");return t?`${t}/${e}/${n}`:`${e}/${n}`}var B=a=>a==null?"\u2013":Number(a).toLocaleString("vi-VN"),we=(a,n=2)=>a==null?"\u2013":Number(a).toLocaleString("vi-VN",{maximumFractionDigits:n});function Ln(a){return!a||a.amount==null?"\u2013":a.currency==="USD"?a.amount>=1e3?`${we(a.amount/1e3)} t\u1EF7 USD`:`${we(a.amount)} tri\u1EC7u USD`:a.amount>=1?`${we(a.amount,1)} t\u1EF7 \u0111\u1ED3ng`:`${we(a.amount*1e3)} tri\u1EC7u \u0111\u1ED3ng`}function tr(a){return!a||!a.term_months?"\u2013":a.term_months%12===0?`${a.term_months/12} n\u0103m`:`${a.term_months} th\xE1ng`}var nr=a=>a&&a.rate!=null?`${we(a.rate)}%/n\u0103m`:"\u2013",Ge=a=>({"cafef.vn":"CafeF","vietstock.vn":"Vietstock","baodautu.vn":"B\xE1o \u0110\u1EA7u t\u01B0"})[a]||a||"";function P(a){return String(a??"").replace(/[&<>"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n])}var re=a=>`#/e/${encodeURIComponent(a)}`;function ne(a,n){return a=String(a||""),a.length>n?a.slice(0,n-1).trimEnd()+"\u2026":a}var Se={search:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="9" r="6"/><path d="m14 14 4 4"/></svg>',org:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 17V6l7-3 7 3v11"/><path d="M7 17v-4h6v4M7 8h1M12 8h1"/></svg>',bank:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 7 10 3l8 4H2Z"/><path d="M4 8v6M8 8v6M12 8v6M16 8v6M2 17h16"/></svg>',person:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="7" r="3.2"/><path d="M3.5 17c1.2-3.3 3.7-5 6.5-5s5.3 1.7 6.5 5" stroke-linecap="round"/></svg>',authority:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M10 2.5 16.5 5v4.5c0 4-2.8 6.9-6.5 8-3.7-1.1-6.5-4-6.5-8V5L10 2.5Z"/></svg>',bond:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="14" height="12" rx="2"/><path d="M6 8h8M6 11h5" stroke-linecap="round"/></svg>',swap:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h11l-3-3M16 13H5l3 3"/></svg>',send:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h13M11 4.5 16.5 10 11 15.5"/></svg>',chat:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3.5 4.5h13v9H9l-4 3v-3H3.5z"/></svg>',link:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8.5 11.5 11.5 8.5M7 9.5 5.5 11a2.5 2.5 0 0 0 3.5 3.5l1.5-1.5M13 10.5 14.5 9A2.5 2.5 0 0 0 11 5.5L9.5 7"/></svg>',stop:'<svg viewBox="0 0 20 20" fill="currentColor"><rect x="5" y="5" width="10" height="10" rx="2"/></svg>'};function Ne(a,n=""){let e=a==="PERSON"?Se.person:a==="BANK"?Se.bank:Le(a)?Se.authority:a==="BOND_ISSUE"?Se.bond:Se.org;return`<span class="type-icon type-${P(a)} ${n}" aria-hidden="true">${e}</span>`}var He=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;function aa(a){let n=/-188(\d{2})(\d{2})(\d{2})\d+\.chn/.exec(a||"");if(n)return`20${n[1]}-${n[2]}-${n[3]}`;let e=/vietstock\.vn\/(20\d{2})\/(\d{2})\//.exec(a||"");return e?`${e[1]}-${e[2]}`:""}var U=(a,n=document)=>n.querySelector(a),le=(a,n=document)=>[...n.querySelectorAll(a)];function ue(a){let n=document.createElement("template");return n.innerHTML=a.trim(),n.content.firstElementChild}function Tt(a){document.title=a?`${a} \xB7 VCKG`:"VCKG \xB7 B\u1EA3n \u0111\u1ED3 doanh nghi\u1EC7p Vi\u1EC7t Nam"}var xi=()=>document.getElementById("route-progress");function Et(){let a=xi();a.className="route-progress",a.offsetWidth,a.classList.add("on")}function qe(){let a=xi();a.classList.remove("on"),a.classList.add("done")}function ra(a,n,e){let t=document.getElementById("tooltip");t.innerHTML=a,t.hidden=!1;let r=t.offsetWidth,i=t.offsetHeight,o=Math.min(window.innerWidth-r-12,n+14),s=e+i+24>window.innerHeight?e-i-12:e+16;t.style.left=`${Math.max(8,o)}px`,t.style.top=`${Math.max(8,s)}px`}function St(){document.getElementById("tooltip").hidden=!0}function ar(a){let n=a.headline;return n?Ie(n):Ue[a.entity_type]||""}function $t({placeholder:a="T\xECm doanh nghi\u1EC7p, ng\u01B0\u1EDDi, m\xE3 CK\u2026",big:n=!1,onPick:e,autofocus:t=!1,shortcut:r=!1}={}){let i=ue(`<div class="search ${n?"big":""}" role="combobox" aria-haspopup="listbox" aria-expanded="false">
    <span class="search-icon">${Se.search}</span>
    <input type="search" placeholder="${P(a)}" autocomplete="off" spellcheck="false" aria-autocomplete="list">
    ${r?"<kbd>/</kbd>":""}
  </div>`),o=U("input",i),s=null,l=[],d=-1,c=null,u=0,f=e||(m=>{location.hash=`#/e/${encodeURIComponent(m.node_id)}`});function g(){s?.remove(),s=null,d=-1,i.setAttribute("aria-expanded","false")}function h(){g(),s=ue('<div class="suggest" role="listbox"></div>'),l.length||s.append(ue(`<div class="suggest-empty">Kh\xF4ng t\xECm th\u1EA5y \u201C${P(o.value)}\u201D. Th\u1EED t\xEAn kh\xE1c ho\u1EB7c m\xE3 c\u1ED5 phi\u1EBFu.</div>`)),l.forEach((m,b)=>{let y=ue(`<div class="suggest-item" role="option" id="sg-${b}" aria-selected="false">
        ${Ne(m.entity_type)}
        <div style="min-width:0"><div class="name">${P(m.name)}</div><div class="sub">${P(ar(m))}</div></div>
        ${m.ticker?`<span class="ticker">${P(m.ticker)}</span>`:""}
      </div>`);y.addEventListener("mousedown",_=>{_.preventDefault(),v(b)}),y.addEventListener("mouseenter",()=>{Re(m.node_id)}),s.append(y)}),i.append(s),i.setAttribute("aria-expanded","true")}function p(m){!s||!l.length||(d=(m+l.length)%l.length,[...s.children].forEach((b,y)=>b.setAttribute("aria-selected",String(y===d))),o.setAttribute("aria-activedescendant",`sg-${d}`),s.children[d]?.scrollIntoView({block:"nearest"}),Re(l[d].node_id))}function v(m){let b=l[m];b&&(g(),o.value="",o.blur(),f(b))}return o.addEventListener("input",()=>{clearTimeout(c);let m=o.value.trim();if(!m){g();return}c=setTimeout(async()=>{let b=++u;try{let y=await Ee.search(m,8);if(b!==u||o.value.trim()!==m)return;l=y,h(),l.length&&p(0)}catch{}},110)}),o.addEventListener("keydown",m=>{m.key==="ArrowDown"?(m.preventDefault(),p(d+1)):m.key==="ArrowUp"?(m.preventDefault(),p(d-1)):m.key==="Enter"?(m.preventDefault(),v(d<0?0:d)):m.key==="Escape"&&(g(),o.blur())}),o.addEventListener("blur",()=>setTimeout(g,120)),t&&requestAnimationFrame(()=>o.focus()),i.focusInput=()=>o.focus(),i}function _i(a){document.addEventListener("keydown",n=>{n.key==="/"&&!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||"")&&(n.preventDefault(),a.focusInput())})}function en(a,n){let e=ue(`<div class="container"><div class="empty-state"><h3>Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u</h3><p>${P(a)}</p>
    <p style="margin-top:14px"><button class="btn">Th\u1EED l\u1EA1i</button></p></div></div>`);return U("button",e).addEventListener("click",n),e}var je=150,Ti="14, 84, 156";function Ei(){let a=document.createElement("canvas");a.className="backdrop",a.setAttribute("aria-hidden","true"),document.body.prepend(a);let n=a.getContext("2d"),e=0,t=0,r=[],i=0,o=0;function s(){let g=Math.min(window.devicePixelRatio||1,2);e=window.innerWidth,t=window.innerHeight,a.width=Math.round(e*g),a.height=Math.round(t*g),n.setTransform(g,0,0,g,0,0);let h=Math.max(36,Math.min(110,Math.round(e*t/15e3))),p=r.filter(v=>v.x<e&&v.y<t).slice(0,h);for(;p.length<h;){let v=Math.random()<.4,m=(v?.22:.12)*(.5+Math.random()),b=Math.random()*Math.PI*2;p.push({x:Math.random()*e,y:Math.random()*t,vx:Math.cos(b)*m,vy:Math.sin(b)*m,r:v?2+Math.random()*1.2:1.1+Math.random()*.7,a:v?.42:.26,phase:Math.random()*6.3})}r=p}function l(g){n.clearRect(0,0,e,t);for(let h=0;h<r.length;h++){let p=r[h];for(let v=h+1;v<r.length;v++){let m=r[v],b=p.x-m.x,y=p.y-m.y;if(Math.abs(b)>je||Math.abs(y)>je)continue;let _=Math.hypot(b,y);_>=je||(n.strokeStyle=`rgba(${Ti}, ${(1-_/je)*.16*Math.min(p.a,m.a)/.26})`,n.lineWidth=p.r>1.9&&m.r>1.9?1:.7,n.beginPath(),n.moveTo(p.x,p.y),n.lineTo(m.x,m.y),n.stroke())}}for(let h of r){let p=.8+.2*Math.sin(g/1400+h.phase);n.fillStyle=`rgba(${Ti}, ${h.a*p})`,n.beginPath(),n.arc(h.x,h.y,h.r,0,Math.PI*2),n.fill()}}function d(g){i=requestAnimationFrame(d);let h=Math.min(48,g-(o||g));if(o=g,!(h<1)){for(let p of r)p.x+=p.vx*h/16,p.y+=p.vy*h/16,p.x<-je/2?p.x=e+je/2:p.x>e+je/2&&(p.x=-je/2),p.y<-je/2?p.y=t+je/2:p.y>t+je/2&&(p.y=-je/2);l(g)}}function c(){!i&&!He()&&(o=0,i=requestAnimationFrame(d))}function u(){cancelAnimationFrame(i),i=0}let f=0;window.addEventListener("resize",()=>{clearTimeout(f),f=setTimeout(()=>{s(),l(performance.now())},120)}),document.addEventListener("visibilitychange",()=>document.hidden?u():c()),s(),l(0),c()}var sr={};Dn(sr,{mount:()=>Ri});var Nl="http://www.w3.org/2000/svg",ia=["top","left","bottom","right"],zl={top:0,left:1,bottom:2,right:3},Si={left:0,top:1,bottom:2,right:3},Ml={current:3,planned:1,alleged:1,unknown:1,past:0};function me(a,n={},e=null){let t=document.createElementNS(Nl,a);for(let[r,i]of Object.entries(n))i!=null&&t.setAttribute(r,i);return e&&e.append(t),t}var Ot=a=>a.predicate==="ISSUED_BOND"&&a.center_is==="subject",Ai=a=>`bonds:${a}`;function $l(a){return new Set(a.map(n=>{let e=n.bond||{};return e.code||[e.amount,e.currency,e.term_months,e.rate,n.factual_status,(e.issue_date||n.first_date||"").slice(0,4)].join("|")})).size}function ir(a,n){let e=ee(a.predicate);if(e==="lead")return"left";let t=a.predicate,r=a.center_is;return e==="own"||t==="ACQUIRED"?t==="OWNS_SHARES_IN"&&r==="object"||t==="SUBSIDIARY_OF"&&r==="subject"||t==="ACQUIRED"&&r==="object"?"top":"bottom":e==="legal"&&Le(n)?"bottom":"right"}function rr(a){return Ml[Ce(a)]*1e3+(a.article_count||0)*12+Math.min(200,a.other_degree||0)}function or(a){let n=ut(a),e=Le(a);return{top:"C\u1ED5 \u0111\xF4ng & c\xF4ng ty m\u1EB9",left:n?"Ch\u1EE9c v\u1EE5":"Ban l\xE3nh \u0111\u1EA1o",bottom:e?"\u0110\xE3 x\u1EED ph\u1EA1t / kh\u1EDFi t\u1ED1":n?"S\u1EDF h\u1EEFu & \u0111\u1EA7u t\u01B0":"C\xF4ng ty con & \u0111\u1EA7u t\u01B0",right:e?"\u0110\u1ED1i t\xE1c & giao d\u1ECBch":"\u0110\u1ED1i t\xE1c \xB7 giao d\u1ECBch \xB7 ph\xE1p l\xFD"}}function Ol(a,{expanded:n={},cap:e=8,width:t=1e3,height:r=640}={}){let i=a.node,o=new Map,s=a.relations.filter(h=>Ot(h)),l=s.length>1;for(let h of a.relations){let p=l&&Ot(h)?Ai(i.node_id):h.other_id,v=o.get(p);v||(v=p===h.other_id?{id:h.other_id,name:h.other_name,type:h.other_type,degree:h.other_degree,ticker:h.other_ticker,rels:[],side:null,score:0}:{id:p,name:`${$l(s)} l\xF4 tr\xE1i phi\u1EBFu`,type:"BOND_ISSUE",degree:s.length,rels:[],side:null,score:0,group:!0},o.set(p,v)),v.rels.push(h);let m=ir(h,i.entity_type);(v.side==null||Si[m]<Si[v.side])&&(v.side=m),v.score=Math.max(v.score,rr(h))}for(let h of o.values())h.rels.sort((p,v)=>rr(v)-rr(p)),h.primary=h.rels.find(p=>ir(p,i.entity_type)===h.side)||h.rels[0],h.family=ee(h.primary.predicate),h.families=[...new Set(h.rels.map(p=>ee(p.predicate)))],h.status=Ce(h.primary);let d=t/2,c=r/2,u=Object.fromEntries(ia.map(h=>[h,[]]));for(let h of o.values())u[h.side].push(h);let f=[],g={};for(let h of ia){let p=u[h].sort((b,y)=>y.score-b.score),v=n[h]?h==="top"||h==="bottom"?22:13:e,m=p.slice(0,p.length>v?v-1:v);g[h]=p.length-m.length,g[h]>0&&m.push({id:`more:${h}`,more:!0,side:h,count:g[h],name:`+${g[h]}`}),Bl(m,h,{width:t,height:r,cx:d,cy:c}),f.push(...m)}return{center:{id:i.node_id,x:d,y:c,name:i.name,type:i.entity_type,ticker:i.ticker},nodes:f,counts:Object.fromEntries(ia.map(h=>[h,u[h].length])),width:t,height:r}}function Bl(a,n,{width:e,height:t}){let r=a.length;if(r)if(n==="top"||n==="bottom"){let i=r>11?2:1,o=Math.ceil(r/i),s=e*.13,l=e*.87;a.forEach((d,c)=>{let u=i===2?c%2:0,f=i===2?Math.floor(c/2):c,g=o>1?(l-s)/(o-1):0;d.x=o>1?s+f*g+(i===2&&u?g/2:0):e/2,d.x=Math.min(l,d.x),d.spacing=i===2?g:g||200;let h=n==="top"?i===2?112:96:t-(i===2?112:96);d.y=h+(n==="top"?-1:1)*u*52;let p=n==="top"?"above":"below",v=n==="top"?"below":"above";d.labelPos=i===2&&u===0?v:p})}else{let i=n==="left"?e*.2:e*.8,o=t*.3,s=t*.7,l=r>1?Math.min(46,(s-o)/(r-1)):0,d=t/2-l*(r-1)/2;a.forEach((c,u)=>{c.x=i,c.y=d+u*l,c.labelPos=n,c.spacing=l,c.room=(n==="left"?i:e-i)-26})}}function Wl(a,n){let{x:e,y:t}=a,r=112,i=34,o,s,l,d;if(n.side==="top"||n.side==="bottom"){let c=n.side==="top"?-1:1;o=e+Math.max(-r+16,Math.min(r-16,(n.x-e)*.3)),s=t+c*i;let u=Math.abs(n.y-s)*.55;l=[o,s+c*u],d=[n.x,n.y-c*u]}else{let c=n.side==="left"?-1:1;o=e+c*r,s=t+Math.max(-i+10,Math.min(i-10,(n.y-t)*.25));let u=Math.abs(n.x-o)*.5;l=[o+c*u,s],d=[n.x-c*u,n.y]}return`M${o.toFixed(1)},${s.toFixed(1)} C${l[0].toFixed(1)},${l[1].toFixed(1)} ${d[0].toFixed(1)},${d[1].toFixed(1)} ${n.x.toFixed(1)},${n.y.toFixed(1)}`}function Ul(a){return a.more?13:6+Math.min(5,Math.log2((a.degree||1)+1))}function Hl(a,n,e){return n.more?me("circle",{r:e,class:"shape"},a):ut(n.type)?me("circle",{r:e,class:"shape"},a):Le(n.type)?me("path",{d:`M0,${-e-1} L${e+1},0 L0,${e+1} L${-e-1},0Z`,class:"shape"},a):me("rect",{x:-e,y:-e,width:2*e,height:2*e,rx:3,class:"shape"},a)}function ql(a,n,e){let t=n.labelPos==="left"||n.labelPos==="right"?Math.min(22,Math.floor((n.room||170)/7.4)):Math.max(7,Math.floor((n.spacing||120)/7.8)),r=n.more?`+${n.count} kh\xE1c`:ne(n.name,t),i=0,o=0,s="middle";switch(n.labelPos){case"left":i=-e-8,o=4,s="end";break;case"right":i=e+8,o=4,s="start";break;case"above":o=-e-8;break;default:o=e+15}n.more&&(i=0,o=4,s="middle");let l=me("text",{x:i,y:o,"text-anchor":s,class:"label"},a);if(l.textContent=n.more?`+${n.count}`:r,!n.more&&(n.labelPos==="left"||n.labelPos==="right")&&(n.spacing||99)>=30){let d=me("text",{x:i,y:o+13,"text-anchor":s,class:"sub"},a);d.textContent=ne(Jt(n.primary)+(n.status==="past"?" \xB7 \u0111\xE3 th\xF4i":""),26)}return l}function wi(a,n,e){let t=String(a||"").split(/\s+/),r=[],i="";for(let o of t)i&&(i+" "+o).length>n?(r.push(i),i=o):i=i?`${i} ${o}`:o;return i&&r.push(i),r.length<=e?r:[...r.slice(0,e-1),ne(r.slice(e-1).join(" "),n)]}var tn=class{constructor(n,{onOpen:e,onSelect:t,cap:r=8,showSideLabels:i=!0,width:o=1e3,height:s=640}={}){this.container=n,this.onOpen=e,this.onSelect=t,this.cap=r,this.height=s,this.width=o,this.showSideLabels=i,this.expanded={},this.positions=new Map,this.root=me("svg",{viewBox:`0 0 ${o} ${s}`,role:"img"}),n.append(this.root),this.layer=null,this.selected=null,this.focusFam=null}render(n,{reset:e=!0}={}){e&&this.data?.node?.node_id!==n.node.node_id&&(this.expanded={}),this.data=n;let t=Ol(n,{expanded:this.expanded,cap:this.cap,width:this.width,height:this.height});this.lay=t,this.root.setAttribute("aria-label",`S\u01A1 \u0111\u1ED3 quan h\u1EC7 c\u1EE7a ${n.node.name}: ${n.relations.length} quan h\u1EC7`);let r=!He(),i=this.positions,o=this.layer,s=r&&o&&i.size>0,l=me("g",{class:"dg-layer"}),d=me("g",{class:"dg-edges"},l),c=me("g",{class:"dg-nodes"},l);this.showSideLabels&&this.drawSideLabels(l,t,n.node.entity_type),this.root.append(l),this.layer=l,this.nodeEls=new Map,this.edgeEls=new Map;let u=[],f=new Set;t.nodes.forEach((T,w)=>{if(T.more)return;let S=T.family,C=me("path",{d:Wl(t.center,T),class:`dg-edge fam-${S} ${T.status==="past"?"past":""} ${["planned","alleged","unknown"].includes(T.status)?"planned":""}`},d),A=me("path",{d:C.getAttribute("d"),class:"dg-hit"},d);if(A.addEventListener("click",()=>this.select(T.id)),A.addEventListener("mouseenter",R=>this.hover(T,R)),A.addEventListener("mousemove",R=>this.moveTip(T,R)),A.addEventListener("mouseleave",()=>this.unhover()),this.edgeEls.set(T.id,C),r){let R=C.getTotalLength(),L=(s?420:160)+zl[T.side]*110+w%14*32;C.style.strokeDasharray=`${R} ${R}`,C.style.strokeDashoffset=`${R}`;let k=C.animate([{strokeDashoffset:R},{strokeDashoffset:0}],{duration:460,delay:L,easing:"cubic-bezier(.3,.6,.2,1)",fill:"forwards"});k.onfinish=()=>{C.style.strokeDasharray="",C.style.strokeDashoffset="",k.cancel()},T.revealAt=L+300,u.push(k)}});for(let T of t.nodes){let w=me("g",{class:`dg-node fam-${T.family||"lead"} ${T.more?"more":""}`},c);w.style.transform=`translate(${T.x}px, ${T.y}px)`;let S=me("g",{},w);S.style.transformOrigin="0px 0px";let C=Ul(T);Hl(S,T,C);let A=ql(S,T,C);if(!T.more)for(let L of S.querySelectorAll("text"))this.fit(L,T.x);if(w.setAttribute("tabindex","0"),w.setAttribute("role","button"),w.setAttribute("aria-label",T.more?`Hi\u1EC7n th\xEAm ${T.count} th\u1EF1c th\u1EC3`:`${T.name}: ${T.rels.map(L=>Jt(L)).join(", ")}`),w.addEventListener("click",()=>T.more?this.expand(T.side):this.select(T.id,!0)),w.addEventListener("dblclick",()=>!T.more&&this.onOpen?.(T.id)),w.addEventListener("keydown",L=>{L.key==="Enter"&&(T.more?this.expand(T.side):this.onOpen?.(T.id)),L.key===" "&&(L.preventDefault(),T.more||this.select(T.id))}),T.more||(w.addEventListener("mouseenter",L=>{this.hover(T,L),Re(T.id)}),w.addEventListener("mousemove",L=>this.moveTip(T,L)),w.addEventListener("mouseleave",()=>{this.unhover(),mi(T.id)})),this.nodeEls.set(T.id,w),!r)continue;let R=i.get(T.id);if(s&&R)f.add(T.id),u.push(w.animate([{transform:`translate(${R.x}px, ${R.y}px)`},{transform:`translate(${T.x}px, ${T.y}px)`}],{duration:560,easing:"cubic-bezier(.4,0,.2,1)"})),A.animate([{opacity:0},{opacity:1}],{duration:260,delay:420,fill:"backwards"});else{let L=T.revealAt??(s?760:520);u.push(S.animate([{transform:"scale(.2)",opacity:0},{transform:"scale(1)",opacity:1}],{duration:280,delay:L,easing:"cubic-bezier(.3,1.4,.5,1)",fill:"backwards"})),A.animate([{opacity:0},{opacity:1}],{duration:240,delay:L+140,fill:"backwards"})}}let g=t.center,h=me("g",{class:"dg-center"},c);h.style.transform=`translate(${g.x}px, ${g.y}px)`;let p=me("g",{},h);p.style.transformOrigin="0px 0px",me("rect",{x:-112,y:-34,width:224,height:68,rx:12},p);let v=wi(g.name,24,2).length>1?9:0,m=wi(g.name,24,2),b=(g.ticker?-2:5)-(m.length-1)*9;m.forEach((T,w)=>{let S=me("text",{x:0,y:b+w*18,"text-anchor":"middle"},p);S.textContent=T});let y=me("text",{x:0,y:17+v,"text-anchor":"middle",class:"sub"},p);if(y.textContent=g.ticker?`M\xE3 CK ${g.ticker} \xB7 ${Ue[g.type]||""}`:"",r){let T=i.get(g.id);s&&T?(u.push(h.animate([{transform:`translate(${T.x}px, ${T.y}px)`},{transform:`translate(${g.x}px, ${g.y}px)`}],{duration:560,easing:"cubic-bezier(.4,0,.2,1)"})),p.animate([{transform:"scale(.35)",opacity:.4},{transform:"scale(1)",opacity:1}],{duration:560,easing:"cubic-bezier(.4,0,.2,1)"})):p.animate([{transform:"scale(.86)",opacity:0},{transform:"scale(1)",opacity:1}],{duration:320,easing:"cubic-bezier(.3,1.3,.5,1)",fill:"backwards"})}if(o)if(r){for(let T of o.querySelectorAll(".dg-node, .dg-center"))T.dataset.id&&(f.has(T.dataset.id)||T.dataset.id===g.id)&&(T.style.opacity="0");o.style.pointerEvents="none",o.animate([{opacity:1},{opacity:0}],{duration:240,easing:"ease-out",fill:"forwards"}).onfinish=()=>o.remove()}else o.remove();for(let[T,w]of this.nodeEls)w.dataset.id=T;h.dataset.id=g.id,this.positions=new Map([[g.id,{x:g.x,y:g.y}],...t.nodes.filter(T=>!T.more).map(T=>[T.id,{x:T.x,y:T.y}])]);let _=[g.y-50,g.y+50,...t.nodes.map(T=>T.y)],x=t.counts.top?0:Math.max(0,Math.min(..._)-60),E=t.counts.bottom?this.height:Math.min(this.height,Math.max(..._)+60);return this.frameTo(x,E-x,s),this.focusFam&&this.focusFamily(this.focusFam),this.selected&&this.nodeEls.has(this.selected)?this.markSelected(this.selected):this.selected=null,t}frameTo(n,e,t){cancelAnimationFrame(this.frameAnim);let r=this.box||{y:n,h:e};this.box={y:n,h:e};let i=(l,d)=>this.root.setAttribute("viewBox",`0 ${l.toFixed(1)} ${this.width} ${d.toFixed(1)}`);if(!t||r.y===n&&r.h===e){i(n,e);return}let o=performance.now(),s=l=>{let d=Math.min(1,(l-o)/520),c=d<.5?2*d*d:1-Math.pow(-2*d+2,2)/2;i(r.y+(n-r.y)*c,r.h+(e-r.h)*c),d<1&&(this.frameAnim=requestAnimationFrame(s))};this.frameAnim=requestAnimationFrame(s)}fit(n,e){let t=this.showSideLabels?30:6,r=()=>{let o=n.getBBox();return e+o.x>=t&&e+o.x+o.width<=this.width-t},i=n.textContent;if(!(!i||r()))for(;i.length>4&&!r();)i=i.replace(/…$/,"").slice(0,-1).trimEnd()+"\u2026",n.textContent=i}drawSideLabels(n,e,t){let r=or(t),i=this.width,o=e.center.y,s={top:[i/2,22,0],bottom:[i/2,this.height-10,0],left:[14,o,-90],right:[i-14,o,90]};for(let l of ia){if(!e.counts[l])continue;let[d,c,u]=s[l],f=me("text",{x:d,y:c,"text-anchor":"middle",class:"dg-side-label",transform:u?`rotate(${u} ${d} ${c})`:null},n);f.textContent=`${r[l]} \xB7 ${e.counts[l]}`}}expand(n){this.expanded={...this.expanded,[n]:!0},this.render(this.data,{reset:!1})}hover(n,e){this.layer.classList.add("focusing"),this.nodeEls.get(n.id)?.classList.add("on","hot"),this.edgeEls.get(n.id)?.classList.add("on"),this.moveTip(n,e)}moveTip(n,e){let t=n.rels.slice(0,5).map(o=>`<li>${P(Jt(o))} <span style="opacity:.7">\xB7 ${P(ht(o))}</span></li>`).join(""),r=n.rels.length>5?`<li>\u2026 v\xE0 ${n.rels.length-5} quan h\u1EC7 kh\xE1c</li>`:"",i=n.rels.reduce((o,s)=>o+(s.article_count||0),0);ra(`<b>${P(n.name)}</b>${n.ticker?` <span style="opacity:.7">\xB7 ${P(n.ticker)}</span>`:""}
      <ul>${t}${r}</ul><div class="tip-sub">${i} b\xE0i b\xE1o \xB7 b\u1EA5m \u0111\u1EC3 xem b\u1EB1ng ch\u1EE9ng, b\u1EA5m \u0111\xFAp \u0111\u1EC3 m\u1EDF h\u1ED3 s\u01A1</div>`,e.clientX,e.clientY)}unhover(){if(St(),!!this.layer){for(let n of this.layer.querySelectorAll(".on, .hot"))n.classList.remove("on","hot");this.focusFam?this.focusFamily(this.focusFam):this.layer.classList.remove("focusing"),this.selected&&this.markSelected(this.selected)}}focusFamily(n){if(this.focusFam=n,!!this.layer){for(let e of this.layer.querySelectorAll(".on"))e.classList.remove("on");if(!n){this.layer.classList.remove("focusing");return}this.layer.classList.add("focusing");for(let e of this.lay.nodes)e.more||!e.families.includes(n)||(this.nodeEls.get(e.id)?.classList.add("on"),this.edgeEls.get(e.id)?.classList.add("on"))}}select(n,e=!1){this.markSelected(n);let t=this.lay.nodes.find(r=>r.id===n);t&&this.onSelect?.(t,{fromNode:e})}markSelected(n){this.selected=n;for(let e of this.root.querySelectorAll(".dg-edge.selected"))e.classList.remove("selected");this.edgeEls?.get(n)?.classList.add("selected")}reveal(n){if(this.lay.nodes.find(o=>o.id===n)){this.markSelected(n);return}let t=this.data.relations.find(o=>o.other_id===n);if(!t)return;let r=Ot(t)&&this.lay.nodes.find(o=>o.id===Ai(this.data.node.node_id));if(r){this.markSelected(r.id);return}let i=ir(t,this.data.node.entity_type);this.expanded={...this.expanded,[i]:!0},this.render(this.data,{reset:!1}),this.markSelected(n)}};var oa=a=>`<svg class="fact-icon" viewBox="0 0 24 24" aria-hidden="true">${a}</svg>`,sa={org:oa('<path d="M4 21V5l8-3 8 3v16"/><path d="M9 21v-5h6v5M8 8h2M14 8h2M8 12h2M14 12h2"/>'),person:oa('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),link:oa('<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="8" r="2.5"/><circle cx="10" cy="18" r="2.5"/><path d="M8.3 7l7.3.7M7 8.3l2.2 7.4M16.6 10l-5 6"/>'),paper:oa('<path d="M5 3h11l3 3v15H5z"/><path d="M8 9h8M8 13h8M8 17h5"/>')};function jl(a){if(He()||!("IntersectionObserver"in window))return;let n=[...a.querySelectorAll(".facts .num[data-count]")],e=new IntersectionObserver(r=>{if(!r.some(s=>s.isIntersecting))return;e.disconnect();let i=performance.now(),o=s=>{let l=Math.min(1,(s-i)/1100),d=1-(1-l)**3;for(let c of n)c.textContent=B(Math.round(Number(c.dataset.count)*d));l<1&&a.isConnected&&requestAnimationFrame(o)};requestAnimationFrame(o)},{threshold:.4}),t=a.querySelector(".facts");t&&e.observe(t)}var Vl=["org:vingroup","org:masan","org:a-chau","org:fpt","org:quan-doi","org:hoa-phat"];function Xl(a){let n=a.map(e=>`<a class="tape-item" href="${re(e.link_id)}" title="${P(Ge(e.publisher))}">
      <span class="tape-tag fam-${ee(e.predicate)}">${P(e.category)}</span><time>${P(ye(e.date))}</time>
      <span>${P(e.headline)}</span></a>`).join("");return n?`<div class="tape" aria-label="Tin doanh nghi\u1EC7p m\u1EDBi">
    <div class="tape-label"><span class="live"></span>TIN DOANH NGHI\u1EC6P</div>
    <div class="tape-track">${n}<span aria-hidden="true" style="display:contents">${n}</span></div></div>`:""}function Yl(a){return`<a class="card entity-card fade-in" href="${re(a.node_id)}" data-id="${P(a.node_id)}">
    <div class="top">${Ne(a.entity_type)}<div class="name">${P(a.name)}</div></div>
    <div class="headline">${P(ar(a))}</div>
    <div class="foot"><span>${a.ticker?`<span class="ticker">${P(a.ticker)}</span>`:P(Ue[a.entity_type]||"")}</span>
      <span>${B(a.degree)} quan h\u1EC7</span></div></a>`}function Kl(a){let n=(o,s)=>`<a href="${re(o)}" data-id="${P(o)}">${P(s)}</a>`,e=a.center,t=a.edges[0],r=t?.evidence?.[0],i=["kh\xF4ng c\xF3 b\xEAn li\xEAn h\u1EC7 chung",a.span==null?"b\u1ECF quan h\u1EC7 n\xE0y th\xEC hai b\xEAn kh\xF4ng c\xF2n \u0111\u01B0\u1EDDng n\u1ED1i":`b\u1ECF quan h\u1EC7 n\xE0y ph\u1EA3i \u0111i v\xF2ng ${B(a.span)} b\u01B0\u1EDBc`,`m\u1EDF th\xEAm ${B(a.gained)} th\u1EF1c th\u1EC3 trong 3 b\u01B0\u1EDBc`];return`<article class="card sc-card fade-in">
    <div class="sc-pair">${Ne(e.entity_type)}${n(e.node_id,ne(e.name,24))}<span class="sc-x" aria-hidden="true">\u27F7</span>${Ne(a.entity_type)}${n(a.node_id,ne(a.name,24))}</div>
    ${t?`<div class="small muted">${Ie(t)}</div>`:""}
    <p class="small sc-facts">${P(i.join(" \xB7 "))}</p>
    <div class="sc-via small"><span class="muted">Qua ${P(ne(a.name,24))} n\u1ED1i t\u1EDBi:</span> ${a.via.slice(0,3).map(o=>`<a class="chip" href="${re(o.node_id)}" data-id="${P(o.node_id)}">${P(ne(o.name,24))}</a>`).join("")}</div>
    ${r?`<blockquote class="quote fam-${ee(t.predicate)}"><p>${P(ne(r.evidence_text,150))}</p>
      <footer><span>${P(Ge(r.publisher))}</span>${r.date?`<span>${P(ye(r.date))}</span>`:""}<a href="${P(r.source_url)}" target="_blank" rel="noopener">B\xE0i g\u1ED1c \u2197</a></footer></blockquote>`:""}
    <a class="sc-open" href="${re(e.node_id)}" data-id="${P(e.node_id)}">Xem ph\xE2n t\xEDch ${P(ne(e.name,26))} \u2192</a>
  </article>`}function Zl(){return ue(`<div>
    <div class="tape"></div>
    <div class="container"><div class="hero"><div><div class="skel title"></div><div class="skel line" style="width:80%"></div>
      <div class="skel line" style="width:60%"></div><div class="skel" style="height:54px;margin-top:24px;border-radius:12px"></div></div>
      <div class="card" style="height:420px"><div class="skel block" style="height:100%"></div></div></div></div></div>`)}async function Ri(a){let n=ue('<div class="page-home"></div>');a.append(n);let e=Zl();n.append(e),Et();let t;try{t=await Ee.home()}catch(x){return qe(),e.replaceWith(en(x.message,()=>{n.remove(),Ri(a)})),{}}if(qe(),!n.isConnected)return{};let r=t.totals,i=t.groups,o=Object.fromEntries(i.map(x=>[x.key,x.items])),s=[...(o.corporates||[]).slice(0,3),...(o.banks||[]).slice(0,2)].filter(x=>x.ticker).slice(0,5),l=(r.first_date||"").slice(0,4),d=(r.last_date||"").slice(0,4);n.innerHTML=`
    ${Xl(t.events)}
    <div class="container">
      <section class="hero">
        <div class="fade-in">
          <div class="eyebrow">Tra c\u1EE9u quan h\u1EC7 doanh nghi\u1EC7p</div>
          <h1 style="margin-top:8px">Ai \u0111i\u1EC1u h\xE0nh, ai s\u1EDF h\u1EEFu,<br><em>ai giao d\u1ECBch v\u1EDBi ai.</em></h1>
          <p class="lede">B\u1EA3n \u0111\u1ED3 l\xE3nh \u0111\u1EA1o, s\u1EDF h\u1EEFu v\u1ED1n, giao d\u1ECBch v\xE0 ph\xE1p l\xFD c\u1EE7a doanh nghi\u1EC7p Vi\u1EC7t Nam, d\u1EF1ng t\u1EEB
            ${B(r.articles)} b\xE0i b\xE1o t\xE0i ch\xEDnh. M\u1ED7i quan h\u1EC7 d\u1EABn v\u1EC1 \u0111\xFAng c\xE2u trong b\xE0i b\xE1o g\u1ED1c.</p>
          <div id="hero-search"></div>
          <div class="quick"><span>Th\u1EED:</span>${s.map(x=>`<a class="chip" href="${re(x.node_id)}" data-id="${P(x.node_id)}">
            <b class="num">${P(x.ticker)}</b>${x.name.toUpperCase()!==x.ticker&&x.name.length<=18?` ${P(x.name)}`:""}</a>`).join("")}</div>
        </div>
        <figure class="card hero-figure" style="margin:0">
          <div class="figure-cap"><span>S\u01A1 \u0111\u1ED3 c\u01A1 c\u1EA5u: <b id="hero-name">\u2026</b></span><a id="hero-open" href="#/">M\u1EDF h\u1ED3 s\u01A1 \u2192</a></div>
          <div class="diagram" id="hero-diagram"></div>
        </figure>
      </section>
      <div class="facts">
        <div class="fact fam-own">${sa.org}<div><b class="num" data-count="${r.companies}">${B(r.companies)}</b>
          <span>doanh nghi\u1EC7p, ng\xE2n h\xE0ng v\xE0 c\u01A1 quan</span></div></div>
        <div class="fact fam-lead">${sa.person}<div><b class="num" data-count="${r.people}">${B(r.people)}</b>
          <span>c\xE1 nh\xE2n gi\u1EEF ch\u1EE9c v\u1EE5 ho\u1EB7c s\u1EDF h\u1EEFu v\u1ED1n</span></div></div>
        <div class="fact fam-partner">${sa.link}<div><b class="num" data-count="${r.relations}">${B(r.relations)}</b>
          <span>quan h\u1EC7, m\u1ED7i quan h\u1EC7 k\xE8m c\xE2u tr\xEDch d\u1EABn</span></div></div>
        <div class="fact fam-deal">${sa.paper}<div><b class="num">${l}\u2013${d}</b>
          <span>${B(r.articles)} b\xE0i t\u1EEB ${r.publishers.filter(x=>x.articles>10).map(x=>Ge(x.publisher)).join(" v\xE0 ")}</span></div></div>
      </div>
    </div>
    ${(t.showcase||[]).length?`<section class="section"><div class="container">
      <div class="section-head"><div><h2>M\u1ED1i n\u1ED1i \u0111\xE1ng ch\xFA \xFD c\u1EE7a c\xE1c doanh nghi\u1EC7p l\u1EDBn</h2>
        <p>V\u1EDBi m\u1ED7i doanh nghi\u1EC7p c\xF3 PageRank cao, quan h\u1EC7 h\u1EE3p t\xE1c v\u01B0\u01A1n xa nh\u1EA5t ra ngo\xE0i v\xF2ng quen thu\u1ED9c c\u1EE7a n\xF3: hai b\xEAn kh\xF4ng c\xF3 \u0111\u1ED1i t\xE1c chung,
          b\u1ECF quan h\u1EC7 \u0111i th\xEC c\xE1ch nhau r\u1EA5t xa, v\xE0 qua \u0111\xF3 ch\u1EA1m t\u1EDBi c\u1EA3 m\u1ED9t nh\xF3m th\u1EF1c th\u1EC3 m\u1EDBi (c\u1EA7u n\u1ED1i c\u1EE5c b\u1ED9).</p></div></div>
      <div class="sc-grid">${t.showcase.map(Kl).join("")}</div>
    </div></section>`:""}
    <section class="section"><div class="container">
      <div class="section-head"><div><h2>Danh b\u1EA1 theo l\u0129nh v\u1EF1c</h2>
        <p>Nh\u1EEFng th\u1EF1c th\u1EC3 c\xF3 nhi\u1EC1u quan h\u1EC7 nh\u1EA5t trong t\u1EEBng nh\xF3m. D\xF2ng m\xF4 t\u1EA3 l\xE0 quan h\u1EC7 \u0111\u01B0\u1EE3c nhi\u1EC1u b\xE0i b\xE1o nh\u1EAFc nh\u1EA5t.</p></div></div>
      <div class="tabs" role="tablist">${i.map((x,E)=>`<button class="tab" role="tab" aria-selected="${E===0}" data-key="${x.key}">${P(x.title)}</button>`).join("")}</div>
      <div class="grid-cards" id="dir-grid"></div>
    </div></section>
    <section class="section"><div class="container two-col" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:28px">
      <div>
        <div class="eyebrow">Tra quan h\u1EC7 hai b\xEAn</div>
        <h2 style="font-size:24px;margin:6px 0 8px">Hai doanh nghi\u1EC7p, hai ng\u01B0\u1EDDi, li\xEAn quan v\u1EDBi nhau th\u1EBF n\xE0o?</h2>
        <p class="muted" style="max-width:52ch">Ch\u1ECDn hai b\xEAn; h\u1EC7 th\u1ED1ng t\xECm c\xE1c chu\u1ED7i quan h\u1EC7 ng\u1EAFn nh\u1EA5t qua l\xE3nh \u0111\u1EA1o chung, c\u1ED5 \u0111\xF4ng chung,
          c\xF4ng ty m\u1EB9 con hay \u0111\u1ED1i t\xE1c, k\xE8m b\u1EB1ng ch\u1EE9ng cho t\u1EEBng b\u01B0\u1EDBc.</p>
      </div>
      <div class="card pair-form" style="grid-template-columns:1fr 1fr;align-items:end">
        <div><label>B\xEAn th\u1EE9 nh\u1EA5t</label><div id="pair-a"></div></div>
        <div><label>B\xEAn th\u1EE9 hai</label><div id="pair-b"></div></div>
        <div style="grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:10px">
          <span class="muted small">V\xED d\u1EE5: <a href="#/quan-he?a=org%3Avingroup&b=org%3Aa-chau">Vingroup v\xE0 ACB</a></span>
          <button class="btn primary" id="pair-go" disabled>T\xECm quan h\u1EC7</button></div>
      </div>
    </div></section>
    <section class="section"><div class="container">
      <div class="section-head"><div><h2>C\xE1ch \u0111\u1ECDc d\u1EEF li\u1EC7u</h2></div></div>
      <div class="grid-cards" style="grid-template-columns:repeat(3,1fr)">
        <div class="card" style="padding:16px"><h3 style="font-size:15px;margin-bottom:8px">N\u0103m nh\xF3m quan h\u1EC7</h3>
          <div style="display:flex;flex-direction:column;gap:6px;font-size:14px">${Object.entries(it).map(([x,E])=>`<span><span class="dot fam fam-${x}" style="margin-right:8px"></span>${E.label}</span>`).join("")}</div></div>
        <div class="card" style="padding:16px"><h3 style="font-size:15px;margin-bottom:8px">Tr\u1EA1ng th\xE1i</h3>
          <p class="small" style="display:flex;flex-direction:column;gap:7px">
            <span><span class="badge current">\u0110\u01B0\u01A1ng nhi\u1EC7m</span> b\xE0i b\xE1o m\u1EDBi nh\u1EA5t v\u1EABn n\xF3i \u0111ang gi\u1EEF.</span>
            <span><span class="badge past">\u0110\xE3 th\xF4i</span> b\xE0i b\xE1o n\xF3i \u0111\xE3 r\u1EDDi, ho\u1EB7c \u0111\xE3 c\xF3 ng\u01B0\u1EDDi \u0111\u01B0\u1EE3c b\u1EA7u thay.</span>
            <span><span class="badge planned">D\u1EF1 ki\u1EBFn</span> k\u1EBF ho\u1EA1ch, ch\u01B0a x\xE1c nh\u1EADn \u0111\xE3 x\u1EA3y ra.</span></p></div>
        <div class="card" style="padding:16px"><h3 style="font-size:15px;margin-bottom:8px">L\u01B0u \xFD</h3>
          <p class="small" style="color:var(--ink-2)">D\u1EEF li\u1EC7u l\xE0 nh\u1EEFng g\xEC b\xE1o ch\xED \u0111\u01B0a tin v\xE0 h\u1EC7 th\u1ED1ng tr\xEDch xu\u1EA5t \u0111\u01B0\u1EE3c; c\xF3 th\u1EC3 thi\u1EBFu
            ho\u1EB7c l\u1EABn t\xEAn tr\xF9ng. B\u1ECB kh\u1EDFi t\u1ED1, b\u1ECB x\u1EED ph\u1EA1t kh\xF4ng \u0111\u1ED3ng ngh\u0129a v\u1EDBi b\u1ECB k\u1EBFt t\u1ED9i. Lu\xF4n \u0111\u1ECDc c\xE2u tr\xEDch d\u1EABn g\u1ED1c.</p></div>
      </div>
    </div></section>`,U("#hero-search",n).append($t({big:!0,placeholder:"T\xEAn c\xF4ng ty, ng\u01B0\u1EDDi ho\u1EB7c m\xE3 c\u1ED5 phi\u1EBFu (VD: HPG, Vingroup)"}));let c=U("#dir-grid",n),u=x=>{let E=i.find(T=>T.key===x);c.innerHTML=E.items.map(Yl).join(""),le(".tab",n).forEach(T=>T.setAttribute("aria-selected",String(T.dataset.key===x)))};le(".tab",n).forEach(x=>x.addEventListener("click",()=>u(x.dataset.key))),u(i[0].key),n.addEventListener("mouseover",x=>{let E=x.target.closest("[data-id]");E&&Re(E.dataset.id)});let f={a:null,b:null},g=U("#pair-go",n);for(let x of["a","b"]){let E=U(`#pair-${x}`,n),T=()=>{if(E.replaceChildren(),f[x]){let w=ue(`<div class="picked">${Ne(f[x].entity_type)}<span class="name">${P(f[x].name)}</span>
          <button aria-label="B\u1ECF ch\u1ECDn">\xD7</button></div>`);U("button",w).addEventListener("click",()=>{f[x]=null,T()}),E.append(w)}else E.append($t({placeholder:"G\xF5 t\xEAn ho\u1EB7c m\xE3\u2026",onPick:w=>{f[x]=w,T()}}));g.disabled=!(f.a&&f.b)};T()}g.addEventListener("click",()=>{location.hash=`#/quan-he?a=${encodeURIComponent(f.a.node_id)}&b=${encodeURIComponent(f.b.node_id)}`}),jl(n);let h=U("#hero-diagram",n),p=new tn(h,{cap:4,showSideLabels:!1,width:620,height:470,onOpen:x=>{location.hash=re(x)},onSelect:x=>{location.hash=re(x.id)}}),v=[...Vl],m=0,b=null,y=!1;async function _(){if(y||!n.isConnected)return;let x=v[m%v.length];m+=1;try{let E=await Ee.entity(x);if(y||!n.isConnected)return;p.render(E),U("#hero-name",n).textContent=E.node.name,U("#hero-open",n).href=re(x)}catch{if(v.splice(v.indexOf(x),1),!v.length)return}b=setTimeout(_,7e3)}return h.addEventListener("mouseenter",()=>clearTimeout(b)),h.addEventListener("mouseleave",()=>{clearTimeout(b),b=setTimeout(_,4e3)}),_(),{unmount(){y=!0,clearTimeout(b)}}}var ur={};Dn(ur,{mount:()=>cd,sideTitles:()=>or});var Ql={current:"current",past:"past",planned:"planned",alleged:"alleged",unknown:"past"},Di=a=>a.charAt(0).toLowerCase()+a.slice(1),Bt=(a,n)=>`<a href="${re(a)}" data-id="${P(a)}">${P(n)}</a>`;function Fi(a){let n=ye(a.first_date),e=ye(a.last_date);return!n&&!e?"\u2013":n===e?n:`${n} \u2013 ${e}`}function dr(a){let n=Ce(a),e=`<span class="badge ${Ql[n]}">${P(ht(a))}</span>`;return a.successor&&(e+=`<div class="small muted" style="margin-top:4px">Ng\u01B0\u1EDDi \u0111\u01B0\u1EE3c b\u1EA7u/b\u1ED5 nhi\u1EC7m thay: ${Bt(a.successor.node_id,a.successor.name)}</div>`),e}function Jl(a){return a==="VERIFIED"?'<span class="badge verified" title="Kh\u1EDBp v\u1EDBi danh m\u1EE5c doanh nghi\u1EC7p ni\xEAm y\u1EBFt">\u0110\xE3 x\xE1c minh danh t\xEDnh</span>':a==="ARTICLE_GROUNDED"?'<span class="badge grounded" title="Danh t\xEDnh d\u1EF1a tr\xEAn c\xE1ch b\xE0i b\xE1o n\xEAu t\xEAn \u0111\u1EA7y \u0111\u1EE7">Danh t\xEDnh theo b\xE0i b\xE1o</span>':'<span class="badge past" title="Ch\u01B0a \u0111\u1EE7 c\u0103n c\u1EE9 \u0111\u1ECBnh danh">Danh t\xEDnh t\u1EA1m</span>'}function ed(a,n){let e=P(a);for(let t of n.filter(r=>r&&r.length>2)){let r=P(t).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");e=e.replace(new RegExp(r,"gi"),i=>`<b>${i}</b>`)}return e}function cr(a,n,e){return`<blockquote class="quote fam-${ee(n.predicate)}"><p>${ed(a.evidence_text,[n.other_name,e])}</p>
    <footer><span>${P(Ge(a.publisher))}</span>${a.date?`<span>${P(ye(a.date))}</span>`:""}
    <a href="${P(a.source_url)}" target="_blank" rel="noopener">\u0110\u1ECDc b\xE0i g\u1ED1c \u2197</a></footer></blockquote>`}function Cn(a,n=3){let e=a.slice(0,n).map(r=>Bt(r.other_id,r.other_name)),t=a.length>n?` v\xE0 ${a.length-n} ng\u01B0\u1EDDi/b\xEAn kh\xE1c`:"";return e.join(", ")+t}function td(a){let n=a.node,e=a.relations,t=(s,l)=>e.filter(d=>d.predicate===s&&d.center_is===l&&Ce(d)==="current").sort((d,c)=>(c.last_date||"").localeCompare(d.last_date||"")||c.article_count-d.article_count),r=[];if(ut(n.entity_type)){let s=e.filter(u=>ee(u.predicate)==="lead"&&u.center_is==="subject"),l=s.filter(u=>Ce(u)==="current"),d=s.filter(u=>Ce(u)==="past");l.length&&r.push(`Theo b\xE1o ch\xED, ${P(n.name)} hi\u1EC7n l\xE0 ${l.slice(0,3).map(u=>`${P(Di(Me[u.predicate].role))} ${Bt(u.other_id,u.other_name)}`).join("; ")}${l.length>3?`; v\xE0 ${l.length-3} v\u1ECB tr\xED kh\xE1c`:""}.`),d.length&&r.push(`T\u1EEBng gi\u1EEF: ${d.slice(0,3).map(u=>`${P(Di(Me[u.predicate].role))} ${Bt(u.other_id,u.other_name)}`).join("; ")}.`);let c=e.filter(u=>u.predicate==="OWNS_SHARES_IN"&&u.center_is==="subject");c.length&&r.push(`S\u1EDF h\u1EEFu c\u1ED5 ph\u1EA7n t\u1EA1i ${Cn(c)}.`)}else if(Le(n.entity_type)){let s=a.predicate_counts||{},l=s.SANCTIONED_BY||0,d=s.PROSECUTED_BY||0,c=[l&&`x\u1EED ph\u1EA1t ${B(l)} doanh nghi\u1EC7p ho\u1EB7c c\xE1 nh\xE2n`,d&&`kh\u1EDFi t\u1ED1/truy t\u1ED1 ${B(d)} tr\u01B0\u1EDDng h\u1EE3p`].filter(Boolean);r.push(c.length?`Theo b\xE1o ch\xED, ${P(n.name)} \u0111\xE3 ${c.join(" v\xE0 ")}.`:`${P(n.name)} c\xF3 ${B(a.total)} quan h\u1EC7 trong \u0111\u1ED3 th\u1ECB.`)}else{let s=t("CHAIR_OF","object"),l=t("CEO_OF","object");s.length&&r.push(`Ch\u1EE7 t\u1ECBch theo b\xE0i b\xE1o g\u1EA7n nh\u1EA5t: ${Cn(s,2)}.`),l.length&&r.push(`T\u1ED5ng gi\xE1m \u0111\u1ED1c: ${Cn(l,2)}.`),s.length>1&&r.push('<span class="muted">C\xF3 nhi\u1EC1u h\u01A1n m\u1ED9t ch\u1EE7 t\u1ECBch \u0111\u01B0\u1EE3c ghi nh\u1EADn l\xE0 \u0111\u01B0\u01A1ng nhi\u1EC7m; c\xF3 th\u1EC3 do b\xE0i b\xE1o thu\u1ED9c c\xE1c th\u1EDDi \u0111i\u1EC3m kh\xE1c nhau ho\u1EB7c nh\u1EA7m c\xF4ng ty c\xF9ng t\xEAn.</span>');let d=e.filter(f=>f.predicate==="SUBSIDIARY_OF"&&f.center_is==="subject"),c=e.filter(f=>f.predicate==="OWNS_SHARES_IN"&&f.center_is==="object").sort((f,g)=>g.article_count-f.article_count);d.length&&r.push(`L\xE0 c\xF4ng ty con c\u1EE7a ${Cn(d,2)}.`),c.length&&r.push(`C\u1ED5 \u0111\xF4ng \u0111\u01B0\u1EE3c nh\u1EAFc: ${Cn(c)}.`);let u=e.filter(f=>f.predicate==="SUBSIDIARY_OF"&&f.center_is==="object"||f.predicate==="OWNS_SHARES_IN"&&f.center_is==="subject");u.length&&r.push(`N\u1EAFm v\u1ED1n ho\u1EB7c l\xE0 c\xF4ng ty m\u1EB9 c\u1EE7a ${B(new Set(u.map(f=>f.other_id)).size)} doanh nghi\u1EC7p.`)}let i=Ii(e);if(i.length){let s=i.filter(u=>u.rels[0].factual_status!=="PLANNED"),l=i.length-s.length,d=s.map(u=>u.bond).filter(u=>u&&u.currency==="VND"&&u.amount!=null),c=d.reduce((u,f)=>u+f.amount,0);r.push(`B\xE1o ch\xED ghi nh\u1EADn ${B(s.length)} l\xF4 tr\xE1i phi\u1EBFu \u0111\xE3 ph\xE1t h\xE0nh${d.length?` (${d.length} l\xF4 c\xF3 quy m\xF4, t\u1ED5ng ${Ln({amount:c,currency:"VND"})})`:""}${l?` v\xE0 ${B(l)} k\u1EBF ho\u1EA1ch ph\xE1t h\xE0nh`:""}; xem m\u1EE5c Tr\xE1i phi\u1EBFu.`)}n.entity_type==="BOND_ISSUE"&&n.bond&&r.unshift(nd(n.bond));let o=Le(n.entity_type)?0:Gi(a,"legal");return o&&r.push(`C\xF3 ${B(o)} quan h\u1EC7 ph\xE1p l\xFD (x\u1EED ph\u1EA1t, kh\u1EDFi t\u1ED1/truy t\u1ED1) \u0111\u01B0\u1EE3c b\xE1o ch\xED nh\u1EAFc; xem m\u1EE5c Ph\xE1p l\xFD.`),r.length||r.push(`${P(n.name)} c\xF3 ${B(a.total)} quan h\u1EC7 trong \u0111\u1ED3 th\u1ECB.`),r.map(s=>`<p>${s}</p>`).join("")}function nd(a){return`<dl class="bond-facts">${[["M\xE3 tr\xE1i phi\u1EBFu",a.code],["Quy m\xF4",a.amount!=null&&Ln(a)],["M\u1EC7nh gi\xE1",a.face_value!=null&&Ln({amount:a.face_value,currency:a.currency})],["K\u1EF3 h\u1EA1n",a.term_months&&tr(a)],["L\xE3i su\u1EA5t",a.rate!=null&&nr(a)],["Ng\xE0y ph\xE1t h\xE0nh",a.issue_date&&ye(a.issue_date)],["Ng\xE0y \u0111\xE1o h\u1EA1n",a.maturity_date&&ye(a.maturity_date)],["H\xECnh th\u1EE9c",a.kinds.length&&a.kinds.join(", ")],["Tr\u1EA1ng th\xE1i",a.status==="PLANNED"?"K\u1EBF ho\u1EA1ch ph\xE1t h\xE0nh":"\u0110\xE3 ph\xE1t h\xE0nh"]].filter(([,e])=>e).map(([e,t])=>`<dt>${P(e)}</dt><dd>${P(String(t))}</dd>`).join("")}</dl>`}function ad(a){let n=a.node,e=ut(n.entity_type),t=Le(n.entity_type),r=Object.fromEntries(_t.map(o=>[o,[]]));for(let o of a.relations)Ot(o)||r[ee(o.predicate)].push(o);let i={lead:e?"Ch\u1EE9c v\u1EE5":"Ban l\xE3nh \u0111\u1EA1o",own:e?"S\u1EDF h\u1EEFu & \u0111\u1EA7u t\u01B0":"C\u01A1 c\u1EA5u s\u1EDF h\u1EEFu",deal:"Giao d\u1ECBch: mua l\u1EA1i, cho vay, tr\xE1i phi\u1EBFu",partner:"\u0110\u1ED1i t\xE1c & li\xEAn doanh",legal:t?"X\u1EED ph\u1EA1t / kh\u1EDFi t\u1ED1 do c\u01A1 quan n\xE0y th\u1EF1c hi\u1EC7n":"Ph\xE1p l\xFD"};return _t.filter(o=>r[o].length).map(o=>({fam:o,title:i[o],rels:r[o]}))}function lr(a){let n={current:0,planned:1,alleged:1,unknown:2,past:3};return[...a].sort((e,t)=>n[Ce(e)]-n[Ce(t)]||t.article_count-e.article_count||(t.last_date||"").localeCompare(e.last_date||""))}function rd(a,n){let e=lr(a.rels).map(r=>`
    <tr class="row" data-uid="${P(r.edge_uid)}" data-other="${P(r.other_id)}" tabindex="0">
      <td><span class="caret">\u25B8</span></td>
      <td><div style="display:flex;gap:8px;align-items:center">${Ne(r.other_type)}<div>
        <a class="who" href="${re(r.other_id)}" data-id="${P(r.other_id)}">${P(r.other_name)}</a>
        ${r.other_ticker?` <span class="ticker">${P(r.other_ticker)}</span>`:""}</div></div></td>
      <td>${P(Jt(r))}</td>
      <td>${dr(r)}</td>
      <td class="num">${P(Fi(r))}</td>
      <td class="n num">${B(r.article_count)}</td>
    </tr>
    <tr class="quotes" data-for="${P(r.edge_uid)}" hidden><td colspan="6">${r.evidence.map(i=>cr(i,r,n)).join("")||'<p class="muted small">Kh\xF4ng c\xF3 c\xE2u tr\xEDch d\u1EABn.</p>'}</td></tr>`).join(""),t=a.fam==="legal"?'<div class="note" style="margin:0 18px 10px">B\u1ECB kh\u1EDFi t\u1ED1, truy t\u1ED1 hay x\u1EED ph\u1EA1t h\xE0nh ch\xEDnh kh\xF4ng \u0111\u1ED3ng ngh\u0129a v\u1EDBi b\u1ECB k\u1EBFt t\u1ED9i. B\u1EA3ng ch\u1EC9 ghi l\u1EA1i nh\u1EEFng g\xEC b\xE1o ch\xED \u0111\u01B0a tin t\u1EA1i th\u1EDDi \u0111i\u1EC3m \u0111\xF3.</div>':"";return`<section class="card fade-in" id="sec-${a.fam}">
    <div class="card-head"><h2><span class="dot fam fam-${a.fam}"></span>${P(a.title)}</h2>
      <span class="muted">${B(a.rels.length)} quan h\u1EC7</span></div>${t}
    <div class="table-wrap"><table class="data"><thead><tr><th style="width:26px"></th><th>B\xEAn li\xEAn quan</th><th>Vai tr\xF2</th>
      <th>Tr\u1EA1ng th\xE1i</th><th>Th\u1EDDi gian theo b\xE0i b\xE1o</th><th class="n">S\u1ED1 b\xE0i</th></tr></thead><tbody>${e}</tbody></table></div>
  </section>`}function Ii(a){let n=[],e=new Map;for(let t of a.filter(Ot)){let r=t.bond||{kinds:[]};if(r.code){n.push({rels:[t],bond:r});continue}let i=[r.amount,r.currency,r.term_months,r.rate,t.factual_status,(r.issue_date||t.first_date||"").slice(0,4)].join("|"),o=e.get(i);o||(o={rels:[],bond:r},e.set(i,o),n.push(o)),o.rels.push(t)}for(let t of n)t.first=t.rels.map(r=>r.first_date).filter(Boolean).sort()[0]||"",t.articles=t.rels.reduce((r,i)=>r+i.article_count,0);return n.sort((t,r)=>(r.bond.issue_date||r.first).localeCompare(t.bond.issue_date||t.first))}function id(a){let n=Ii(a.relations);if(!n.length)return"";let e=n.map(t=>{let r=t.rels[0],i=t.bond,o=i.issue_date?ye(i.issue_date):t.first?`tin ${ye(t.first)}`:"\u2013",s=t.rels.length>1?`<div class="small muted">${t.rels.length} b\xE0i n\xEAu c\xF9ng quy m\xF4 v\xE0 \u0111i\u1EC1u kho\u1EA3n, kh\xF4ng n\xEAu m\xE3: c\xF3 th\u1EC3 l\xE0 m\u1ED9t l\xF4</div>`:"";return`<tr class="row" data-uid="${P(r.edge_uid)}" data-other="${P(r.other_id)}" tabindex="0">
      <td><span class="caret">\u25B8</span></td>
      <td><a class="who" href="${re(r.other_id)}" data-id="${P(r.other_id)}">${P(i.code||"L\xF4 kh\xF4ng c\xF3 m\xE3")}</a>
        ${i.kinds.length?`<div class="small muted">${P(i.kinds.join(", "))}</div>`:""}${s}</td>
      <td class="num">${P(Ln(i))}</td><td class="num">${P(tr(i))}</td><td class="num">${P(nr(i))}</td>
      <td class="num">${P(o)}</td><td>${dr(r)}</td><td class="n num">${B(t.articles)}</td>
    </tr>
    <tr class="quotes" data-for="${P(r.edge_uid)}" hidden><td colspan="8">${t.rels.flatMap(l=>l.evidence.map(d=>cr(d,l,a.node.name))).join("")||'<p class="muted small">Kh\xF4ng c\xF3 c\xE2u tr\xEDch d\u1EABn.</p>'}</td></tr>`}).join("");return`<section class="card fade-in" id="sec-bonds">
    <div class="card-head"><h2><span class="dot fam fam-deal"></span>Tr\xE1i phi\u1EBFu \u0111\xE3 ph\xE1t h\xE0nh</h2>
      <span class="muted">${B(n.length)} d\xF2ng \xB7 ng\xE0y ph\xE1t h\xE0nh theo b\xE0i b\xE1o, ho\u1EB7c ng\xE0y \u0111\u01B0a tin khi b\xE0i kh\xF4ng n\xEAu</span></div>
    <div class="table-wrap"><table class="data"><thead><tr><th style="width:26px"></th><th>L\xF4 tr\xE1i phi\u1EBFu</th><th>Quy m\xF4</th>
      <th>K\u1EF3 h\u1EA1n</th><th>L\xE3i su\u1EA5t</th><th>Ph\xE1t h\xE0nh</th><th>Tr\u1EA1ng th\xE1i</th><th class="n">S\u1ED1 b\xE0i</th></tr></thead><tbody>${e}</tbody></table></div>
  </section>`}function od(a){let n=a.relations.filter(e=>e.last_date&&!Ot(e)).sort((e,t)=>t.last_date.localeCompare(e.last_date)).slice(0,14);return n.length?`<section class="card fade-in"><div class="card-head"><h2>D\xF2ng th\u1EDDi gian</h2>
    <span class="muted">theo ng\xE0y b\xE0i b\xE1o g\u1EA7n nh\u1EA5t c\u1EE7a m\u1ED7i quan h\u1EC7</span></div>
    <ol class="timeline">${n.map(e=>`<li class="fam-${ee(e.predicate)}"><time>${P(ye(e.last_date))}</time><span class="dot"></span>
      <div><div class="what">${Ie(e,{html:!0,link:Bt})}</div>
      <div class="src">${P(ht(e))} \xB7 ${B(e.article_count)} b\xE0i${e.evidence[0]?` \xB7 ${P(Ge(e.evidence[0].publisher))}`:""}</div></div></li>`).join("")}</ol></section>`:""}function sd(a){let n=a.network;if(!n)return"";let e=a.node,t=ut(e.entity_type),r=n.neighbours+n.two_hop,i=(l,d,c,u="")=>`<div class="np-tile"${u?` title="${P(u)}"`:""}>
    <div class="np-label">${l}</div><div class="np-value">${d}</div><div class="np-text">${c}</div></div>`,o=n.community_members.map(l=>`<a class="chip" href="${re(l.node_id)}" data-id="${P(l.node_id)}">${P(ne(l.name,34))}</a>`).join(""),s=[i("K\u1EBFt n\u1ED1i tr\u1EF1c ti\u1EBFp",`${B(n.neighbours)} <small>b\xEAn</small>`,`${B(n.in_degree)} quan h\u1EC7 chi\u1EC1u v\xE0o \xB7 ${B(n.out_degree)} chi\u1EC1u ra<br>H\u1EA1ng <b>#${B(n.degree_rank)}</b> theo s\u1ED1 quan h\u1EC7`,"B\u1EADc c\u1EE7a node: s\u1ED1 quan h\u1EC7 n\u1ED1i v\u1EDBi th\u1EF1c th\u1EC3 n\xE0y"),i("\u1EA2nh h\u01B0\u1EDFng (PageRank)",`#${B(n.pagerank_rank)} <small>/ ${B(n.node_count)}</small>`,`Thu\u1ED9c top ${we(n.pagerank_top_pct,2)}% \xB7 PageRank ${we(n.pagerank,5)}`+(t?'<br><span class="muted">C\xE1 nh\xE2n ch\u1EE7 y\u1EBFu c\xF3 quan h\u1EC7 \u0111i ra (gi\u1EEF ch\u1EE9c, s\u1EDF h\u1EEFu) n\xEAn PageRank th\u01B0\u1EDDng th\u1EA5p; n\xEAn xem s\u1ED1 k\u1EBFt n\u1ED1i.</span>':""),"PageRank: m\u1EE9c \u0111\u01B0\u1EE3c c\xE1c th\u1EF1c th\u1EC3 quan tr\u1ECDng kh\xE1c tr\u1ECF t\u1EDBi"),i("L\xF5i m\u1EA1ng (k-core)",`k = ${B(n.core_number)} <small>/ t\u1ED1i \u0111a ${B(n.max_core)}</small>`,n.core_number>1?`N\u1EB1m trong nh\xF3m ${B(n.core_members)} th\u1EF1c th\u1EC3 m\xE0 m\u1ED7i b\xEAn n\u1ED1i v\u1EDBi \xEDt nh\u1EA5t ${B(n.core_number)} b\xEAn kh\xE1c trong nh\xF3m`:"N\u1EB1m \u1EDF r\xECa m\u1EA1ng, ch\u01B0a thu\u1ED9c l\xF5i n\xE0o","k-core: nh\xF3m con l\u1EDBn nh\u1EA5t trong \u0111\xF3 m\u1ED7i node c\xF3 \xEDt nh\u1EA5t k k\u1EBFt n\u1ED1i"),i("C\u1ED9ng \u0111\u1ED3ng (Louvain)",`${B(n.community_size)} <small>th\u1EF1c th\u1EC3</small>`,`L\u1EDBn th\u1EE9 ${B(n.community_rank)} trong ${B(n.community_count)} c\u1ED9ng \u0111\u1ED3ng`,"C\u1ED9ng \u0111\u1ED3ng do thu\u1EADt to\xE1n Louvain chia, d\u1EF1a tr\xEAn m\u1EADt \u0111\u1ED9 quan h\u1EC7"),i("Ph\u1EA1m vi lan t\u1ECFa",`${B(r)} <small>th\u1EF1c th\u1EC3</small>`,"ch\u1EA1m t\u1EDBi trong t\u1ED1i \u0111a 2 b\u01B0\u1EDBc"+(n.clustering!=null?`<br>T\u1EE5 c\u1EE5m ${we(n.clustering,3)}: ${B(n.neighbour_links)} c\u1EB7p b\xEAn li\xEAn h\u1EC7 c\u0169ng n\u1ED1i tr\u1EF1c ti\u1EBFp v\u1EDBi nhau`:""),"S\u1ED1 th\u1EF1c th\u1EC3 c\xE1ch t\u1ED1i \u0111a 2 b\u01B0\u1EDBc; h\u1EC7 s\u1ED1 t\u1EE5 c\u1EE5m c\u1EE5c b\u1ED9 c\u1EE7a node"),i("Th\xE0nh ph\u1EA7n li\xEAn th\xF4ng",n.in_largest_component?"L\u1EDBn nh\u1EA5t":`${B(n.component_size)} <small>th\u1EF1c th\u1EC3</small>`,n.in_largest_component?`Thu\u1ED9c th\xE0nh ph\u1EA7n l\u1EDBn nh\u1EA5t (${B(n.largest_component)} th\u1EF1c th\u1EC3), n\u1ED1i \u0111\u01B0\u1EE3c t\u1EDBi c\xE1c t\u1EADp \u0111o\xE0n l\u1EDBn`:`M\u1ED9t c\u1EE5m t\xE1ch ri\xEAng, kh\xF4ng n\u1ED1i \u0111\u01B0\u1EE3c t\u1EDBi th\xE0nh ph\u1EA7n l\u1EDBn nh\u1EA5t (${B(n.largest_component)} th\u1EF1c th\u1EC3)`,"Th\xE0nh ph\u1EA7n li\xEAn th\xF4ng: c\xE1c node n\u1ED1i \u0111\u01B0\u1EE3c v\u1EDBi nhau qua chu\u1ED7i quan h\u1EC7")];return`<section class="card fade-in" id="sec-network"><div class="card-head"><h2>V\u1ECB tr\xED trong m\u1EA1ng</h2>
    <span class="muted">ch\u1EC9 s\u1ED1 ph\xE2n t\xEDch m\u1EA1ng, t\xEDnh tr\xEAn to\xE0n \u0111\u1ED3 th\u1ECB ${B(n.node_count)} th\u1EF1c th\u1EC3</span></div>
    <div class="np-grid">${s.join("")}</div>
    ${o?`<div class="np-community"><span class="muted small">C\xF9ng c\u1ED9ng \u0111\u1ED3ng:</span> ${o}
      <a class="btn" href="#/mang?c=${encodeURIComponent(n.community)}">Xem c\u1ED9ng \u0111\u1ED3ng tr\xEAn b\u1EA3n \u0111\u1ED3 m\u1EA1ng \u2192</a></div>`:""}
  </section>`}var ki={ecosystem:"thu\u1ED9c h\u1EC7 sinh th\xE1i",parent:"c\u1ED5 \u0111\xF4ng / c\xF4ng ty m\u1EB9",partner:"\u0111\u1ED1i t\xE1c"};function ld(a){let n=a.highlights;if(!n)return"";let e=a.node,t=P(e.name),r=n.sectors.sectors,i=r.filter(p=>p.key!=="khac"),o=r.find(p=>p.key==="khac"),s=Math.max(1,...i.map(p=>p.members.length)),l=p=>`<a class="chip hl-${p.role}" href="${re(p.node_id)}" data-id="${P(p.node_id)}" title="${P(ki[p.role])}">${P(ne(p.name,30))}</a>`,d=p=>`<div class="hl-row"><div class="hl-head"><span class="hl-label">${P(p.label)}</span><span class="num muted small">${B(p.members.length)}</span></div>
    <div class="hl-track"><div class="hl-fill" style="width:${p.members.length/s*100}%"></div></div>
    <div class="hl-chips">${p.members.map(l).join("")}</div></div>`,c=i[0],u=i.length?`${t} g\u1EAFn v\u1EDBi <b>${B(n.sectors.companies)}</b> doanh nghi\u1EC7p, tr\u1EA3i tr\xEAn <b>${B(i.length)}</b> m\u1EA3ng; \u0111\xF4ng nh\u1EA5t l\xE0 <b>${P(c.label)}</b> (${B(c.members.length)}).`:"",f=i.length?`<h3 class="hl-h3">${e.entity_type==="PERSON"?"C\xE1c m\u1EA3ng c\xF3 m\u1EB7t":`C\xE1c m\u1EA3ng xoay quanh ${t}`}</h3>
    <p class="small" style="margin:0 0 12px">${u}</p>
    <div class="hl-legend small muted"><span><i class="hl-dot ecosystem"></i>Thu\u1ED9c h\u1EC7 sinh th\xE1i</span><span><i class="hl-dot parent"></i>C\u1ED5 \u0111\xF4ng / c\xF4ng ty m\u1EB9</span><span><i class="hl-dot partner"></i>\u0110\u1ED1i t\xE1c</span></div>
    <div class="hl-grid">${i.map(d).join("")}</div>
    ${o?`<details class="hl-other"><summary class="small muted">${B(o.members.length)} doanh nghi\u1EC7p ch\u01B0a x\u1EBFp \u0111\u01B0\u1EE3c m\u1EA3ng</summary><div class="hl-chips">${o.members.map(l).join("")}</div></details>`:""}`:"",g=p=>{let v=[p.common===0?"Kh\xF4ng c\xF3 b\xEAn li\xEAn h\u1EC7 chung":`${B(p.common)} b\xEAn li\xEAn h\u1EC7 chung`,p.span==null?"B\u1ECF quan h\u1EC7 n\xE0y: hai b\xEAn kh\xF4ng c\xF2n \u0111\u01B0\u1EDDng n\u1ED1i":`B\u1ECF quan h\u1EC7 n\xE0y: ph\u1EA3i \u0111i v\xF2ng ${B(p.span)} b\u01B0\u1EDBc`,`M\u1EDF th\xEAm ${B(p.gained)} th\u1EF1c th\u1EC3 trong 3 b\u01B0\u1EDBc`,...p.other_world?["Thu\u1ED9c c\u1EE5m kh\xE1c c\u1EE7a m\u1EA1ng"]:[]],m=p.via.length?`<div class="hl-via small"><span class="muted">Qua ${P(ne(p.name,30))} n\u1ED1i t\u1EDBi:</span> ${p.via.slice(0,4).map(E=>`<a class="chip" href="${re(E.node_id)}" data-id="${P(E.node_id)}">${P(ne(E.name,26))}</a>`).join("")}</div>`:"",b=p.edges[0],y=b?.evidence?.[0],_=y?`<blockquote class="quote fam-${ee(b.predicate)}"><p>${P(ne(y.evidence_text,220))}</p>
      <footer><span>${P(Ge(y.publisher))}</span>${y.date?`<span>${P(ye(y.date))}</span>`:""}
      <a href="${P(y.source_url)}" target="_blank" rel="noopener">\u0110\u1ECDc b\xE0i g\u1ED1c \u2197</a></footer></blockquote>`:"",x=p.via[0];return`<article class="hl-card">
      <div class="hl-card-head">${Ne(p.entity_type)}<a class="hl-name" href="${re(p.node_id)}" data-id="${P(p.node_id)}">${P(ne(p.name,40))}</a>
        <span class="badge plain">${P(ki[p.role])}</span></div>
      ${p.edges.map(E=>`<div class="small">${Ie(E,{html:!0,link:Bt})}</div>`).join("")}
      <ul class="hl-facts small">${v.map(E=>`<li>${P(E)}</li>`).join("")}</ul>
      ${m}${_}
      ${x?`<a class="btn" href="#/quan-he?a=${encodeURIComponent(e.node_id)}&b=${encodeURIComponent(x.node_id)}">\u0110\u01B0\u1EDDng \u0111i t\u1EDBi ${P(ne(x.name,24))} \u2192</a>`:""}
    </article>`},h=n.outreach.length?`<h3 class="hl-h3" style="margin-top:22px">Quan h\u1EC7 v\u01B0\u1EE3t ra ngo\xE0i v\xF2ng quen thu\u1ED9c</h3>
    <p class="small muted" style="margin:0 0 12px">\u0110\u1ED1i t\xE1c kh\xF4ng c\xF3 b\xEAn li\xEAn h\u1EC7 chung v\u1EDBi ${t} ho\u1EB7c n\u1EB1m \u1EDF c\u1EE5m kh\xE1c c\u1EE7a m\u1EA1ng doanh nghi\u1EC7p, x\u1EBFp theo m\u1EE9c m\u1EDF r\u1ED9ng
      t\u1EA7m v\u1EDBi: b\u1ECF quan h\u1EC7 th\xEC hai b\xEAn c\xE1ch nhau bao xa, c\xF3 th\xEAm bao nhi\xEAu th\u1EF1c th\u1EC3 trong t\u1EA7m 3 b\u01B0\u1EDBc (c\u1EA7u n\u1ED1i c\u1EE5c b\u1ED9, Granovetter 1973).
      Ch\u1EC9 d\xF9ng quan h\u1EC7 \u0111\u01B0\u1EE3c x\xE1c nh\u1EADn ch\xE9o ho\u1EB7c tr\xEDch b\u1EB1ng lu\u1EADt.</p>
    <div class="hl-cards">${n.outreach.map(g).join("")}</div>`:"";return!f&&!h?"":`<section class="card fade-in" id="sec-highlights"><div class="card-head"><h2>\u0110i\u1EC3m nh\u1EA5n quan h\u1EC7</h2>
    <span class="muted">suy t\u1EEB c\u1EA5u tr\xFAc m\u1EA1ng v\xE0 c\xE2u b\xE1o</span></div><div class="hl-body">${f}${h}</div></section>`}function dd(){return ue(`<div class="container"><div class="crumbs"><span class="skel" style="width:160px;height:12px"></span></div>
    <div class="skel title"></div><div class="skel line" style="width:30%"></div>
    <div class="kpis" style="margin-top:20px;height:74px"></div>
    <div class="entity-body"><div class="card" style="height:600px"></div><div class="card" style="height:300px"></div></div></div>`)}function Li(a){let n=a.node,e=ut(n.entity_type)?`${n.name} \u0111ang gi\u1EEF ch\u1EE9c v\u1EE5 g\xEC?`:Le(n.entity_type)?`${n.name} \u0111\xE3 x\u1EED ph\u1EA1t nh\u1EEFng c\xF4ng ty n\xE0o?`:`Ai \u0111ang l\xE3nh \u0111\u1EA1o ${n.name} v\xE0 ai l\xE0 c\u1ED5 \u0111\xF4ng?`;return`<nav class="crumbs" aria-label="V\u1ECB tr\xED"><a href="#/">Trang ch\u1EE7</a><span>/</span><span>${P(Ue[n.entity_type]||"")}</span></nav>
  <div class="entity-head fade-in">
    <div style="display:flex;gap:16px;align-items:flex-start">
      ${Ne(n.entity_type,"big")}
      <div><h1>${P(n.name)}</h1>
      <div class="meta">${n.ticker?`<span class="ticker" style="font-size:13px">${P(n.ticker)}</span>`:""}
        <span>${P(Ue[n.entity_type]||"")}</span>${Jl(n.identity_status)}
        ${n.aliases.length?`<span title="${P(n.aliases.join(", "))}">T\xEAn kh\xE1c: ${P(ne(n.aliases.slice(0,3).join(", "),70))}</span>`:""}</div></div>
    </div>
    <div class="actions">
      <a class="btn" href="#/quan-he?a=${encodeURIComponent(n.node_id)}">${Se.link}Tra quan h\u1EC7 v\u1EDBi\u2026</a>
      <a class="btn accent" href="#/tro-ly?q=${encodeURIComponent(e)}">${Se.chat}H\u1ECFi tr\u1EE3 l\xFD</a>
    </div>
  </div>`}function Gi(a,n){return Object.entries(a.predicate_counts||{}).filter(([e])=>ee(e)===n).reduce((e,[,t])=>e+t,0)}function Ci(a){let n=a.node,e=r=>Gi(a,r),t=ut(n.entity_type);return`<div class="kpis fade-in">
    <div class="kpi"><b class="num">${B(a.total)}</b><span>quan h\u1EC7</span></div>
    <div class="kpi"><b class="num">${B(n.articles)}</b><span>b\xE0i b\xE1o nh\u1EAFc t\u1EDBi</span></div>
    ${t&&a.network?`<div class="kpi" title="X\u1EBFp theo s\u1ED1 quan h\u1EC7 (b\u1EADc). C\xE1 nh\xE2n ch\u1EE7 y\u1EBFu c\xF3 quan h\u1EC7 \u0111i ra n\xEAn PageRank kh\xF4ng ph\u1EA3n \xE1nh \u0111\xFAng m\u1EE9c k\u1EBFt n\u1ED1i"><b class="num">#${B(a.network.degree_rank)}</b><span>h\u1EA1ng k\u1EBFt n\u1ED1i / ${B(n.node_count)}</span></div>`:`<div class="kpi" title="X\u1EBFp theo PageRank: m\u1EE9c \u0111\u01B0\u1EE3c c\xE1c th\u1EF1c th\u1EC3 quan tr\u1ECDng kh\xE1c li\xEAn k\u1EBFt t\u1EDBi"><b class="num">#${B(n.pagerank_rank)}</b><span>h\u1EA1ng \u1EA3nh h\u01B0\u1EDFng / ${B(n.node_count)}</span></div>`}
    <div class="kpi fam fam-lead"><b class="num">${B(e("lead"))}</b><span>${t?"ch\u1EE9c v\u1EE5":"l\xE3nh \u0111\u1EA1o"}</span></div>
    <div class="kpi fam fam-own"><b class="num">${B(e("own"))}</b><span>s\u1EDF h\u1EEFu v\u1ED1n</span></div>
    <div class="kpi fam fam-legal"><b class="num">${B(e("legal"))}</b><span>ph\xE1p l\xFD</span></div>
  </div>`}function Pi(a){let n=Object.fromEntries(_t.map(e=>[e,0]));for(let e of a.relations)n[ee(e.predicate)]+=1;return _t.map(e=>`<button class="fam-${e}" data-fam="${e}" aria-pressed="false" ${n[e]?"":"disabled"}>
    <span class="dot fam"></span>${it[e].label} <span class="count">${n[e]}</span></button>`).join("")}async function cd(a,n){let e=ue('<div class="page-entity"></div>');a.append(e);let t={id:null,data:null,diagram:null,pinned:null};async function r(f,{transition:g=!1}={}){let h=Ee.entityUrl(f),p=vi(h);p||Et();let v;try{v=p||await Ee.entity(f)}catch(m){qe(),e.replaceChildren(en(m.message==="404"||/Không tìm thấy/.test(m.message)?"Kh\xF4ng c\xF3 th\u1EF1c th\u1EC3 n\xE0y trong \u0111\u1ED3 th\u1ECB.":m.message,()=>r(f))),t.diagram=null;return}qe(),e.isConnected&&(t.id=f,t.data=v,Tt(v.node.name),!g||!t.diagram?i(v):o(v))}function i(f){e.innerHTML=`<div class="container">
      <div id="ent-head">${Li(f)}</div>
      <div id="ent-kpis">${Ci(f)}</div>
      <div class="entity-body">
        <div class="card diagram-card">
          <div class="diagram-head"><h2>S\u01A1 \u0111\u1ED3 c\u01A1 c\u1EA5u</h2><div class="legend" id="legend">${Pi(f)}</div></div>
          <div class="diagram" id="diagram"></div>
          <div class="diagram-foot"><span>
            <span class="line-key"><svg viewBox="0 0 26 8"><path d="M1 4h24" stroke="#6b7686" stroke-width="2"/></svg>Hi\u1EC7n h\xE0nh</span>
            <span class="line-key"><svg viewBox="0 0 26 8"><path d="M1 4h24" stroke="#6b7686" stroke-width="2" stroke-dasharray="5 4"/></svg>\u0110\xE3 k\u1EBFt th\xFAc</span>
            <span class="line-key"><svg viewBox="0 0 26 8"><path d="M1 4h24" stroke="#6b7686" stroke-width="2" stroke-dasharray="1.5 4" stroke-linecap="round"/></svg>D\u1EF1 ki\u1EBFn / ch\u01B0a r\xF5</span>
            </span><span id="dg-hint">B\u1EA5m m\u1ED9t b\xEAn \u0111\u1EC3 xem b\u1EB1ng ch\u1EE9ng \xB7 b\u1EA5m \u0111\xFAp \u0111\u1EC3 m\u1EDF h\u1ED3 s\u01A1</span></div>
        </div>
        <aside class="side-panel">
          <div class="card"><h3>T\xF3m t\u1EAFt</h3><div class="summary-text" id="summary"></div></div>
          <div class="card" id="evidence-card"><h3>B\u1EB1ng ch\u1EE9ng</h3><div id="evidence"></div></div>
        </aside>
      </div>
      <div class="sections" id="sections"></div>
    </div>`;let g=U("#diagram",e).clientWidth<640;t.diagram=new tn(U("#diagram",e),{width:g?640:1e3,cap:g?5:8,onOpen:h=>h.startsWith("bonds:")?d():location.hash=re(h),onSelect:h=>h.id.startsWith("bonds:")?d():c(h.id)}),l(),e.addEventListener("mouseover",h=>{let p=h.target.closest("a[data-id]");p&&Re(p.dataset.id)}),e.addEventListener("click",u),e.addEventListener("keydown",h=>{h.key==="Enter"&&h.target.matches("tr.row")&&u(h)}),s(f),t.diagram.render(f)}function o(f){U("#ent-head",e).innerHTML=Li(f),U("#ent-kpis",e).innerHTML=Ci(f),U("#legend",e).innerHTML=Pi(f),t.pinned=null,t.diagram.focusFam=null,l(),s(f),t.diagram.render(f),window.scrollTo({top:0,behavior:"smooth"})}function s(f){U("#summary",e).innerHTML=td(f);let g=lr(f.relations)[0];U("#evidence",e).innerHTML=g?'<p class="ev-empty">B\u1EA5m m\u1ED9t b\xEAn trong s\u01A1 \u0111\u1ED3 ho\u1EB7c m\u1ED9t d\xF2ng trong b\u1EA3ng \u0111\u1EC3 xem c\xE2u tr\xEDch d\u1EABn.</p>':'<p class="ev-empty">Ch\u01B0a c\xF3 quan h\u1EC7.</p>';let h=ad(f),p=f.total>f.shown?`<p class="muted small">\u0110ang hi\u1EC7n ${B(f.shown)} quan h\u1EC7 \u0111\u01B0\u1EE3c nh\u1EAFc nhi\u1EC1u nh\u1EA5t tr\xEAn t\u1ED5ng ${B(f.total)}.</p>`:"";U("#sections",e).innerHTML=sd(f)+ld(f)+h.map(v=>rd(v,f.node.name)).join("")+id(f)+od(f)+p}function l(){for(let f of le("#legend button",e))f.addEventListener("mouseenter",()=>{t.pinned||t.diagram.focusFamily(f.dataset.fam)}),f.addEventListener("mouseleave",()=>{t.pinned||t.diagram.focusFamily(null)}),f.addEventListener("click",()=>{t.pinned=t.pinned===f.dataset.fam?null:f.dataset.fam,le("#legend button",e).forEach(g=>g.setAttribute("aria-pressed",String(g.dataset.fam===t.pinned))),t.diagram.focusFamily(t.pinned)})}function d(){U("#sec-bonds",e)?.scrollIntoView({behavior:"smooth",block:"start"})}function c(f,{scroll:g=!1}={}){let h=t.data,p=lr(h.relations.filter(y=>y.other_id===f));if(!p.length)return;let v=p[0],m=U("#evidence",e);m.innerHTML=`<div class="fade-in">
      <div class="ev-head">${Ne(v.other_type)}<a class="who" style="font-weight:600" href="${re(f)}" data-id="${P(f)}">${P(v.other_name)}</a></div>
      ${p.slice(0,4).map(y=>`<div style="margin-top:12px"><div class="ev-sentence">${Ie(y,{html:!0,link:Bt})}</div>
        <div style="margin-top:4px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">${dr(y)}
          <span class="small muted">${B(y.article_count)} b\xE0i \xB7 ${P(Fi(y))}</span></div>
        ${y.evidence.slice(0,2).map(_=>cr(_,y,h.node.name)).join("")}</div>`).join("")}
      ${p.length>4?`<p class="small muted" style="margin-top:10px">\u2026 v\xE0 ${p.length-4} quan h\u1EC7 kh\xE1c v\u1EDBi b\xEAn n\xE0y (xem b\u1EA3ng b\xEAn d\u01B0\u1EDBi).</p>`:""}
      ${p.some(y=>ee(y.predicate)==="legal")?'<div class="note" style="margin-top:12px">B\u1ECB kh\u1EDFi t\u1ED1 hay x\u1EED ph\u1EA1t kh\xF4ng \u0111\u1ED3ng ngh\u0129a v\u1EDBi b\u1ECB k\u1EBFt t\u1ED9i.</div>':""}
      <a class="btn" style="margin-top:14px;width:100%;justify-content:center" href="${re(f)}">M\u1EDF h\u1ED3 s\u01A1 ${P(ne(v.other_name,28))} \u2192</a>
    </div>`,le("tr.row.selected",e).forEach(y=>y.classList.remove("selected")),le(`tr.row[data-other="${CSS.escape(f)}"]`,e).forEach(y=>y.classList.add("selected"));let b=U("#evidence-card",e);if(window.innerWidth<980)g&&b.scrollIntoView({behavior:"smooth",block:"start"});else{let y=b.parentElement;y.scrollTo({top:b.offsetTop-y.offsetTop-4,behavior:"smooth"});let _=b.getBoundingClientRect();(_.top>window.innerHeight-120||_.bottom<80)&&b.scrollIntoView({behavior:"smooth",block:"nearest"})}}function u(f){let g=f.target.closest("tr.row");if(!g||f.target.closest("a"))return;let h=g.dataset.uid,p=U(`tr.quotes[data-for="${CSS.escape(h)}"]`,e),v=p.hidden;p.hidden=!v,g.classList.toggle("open",v),v&&(t.diagram.reveal(g.dataset.other),c(g.dataset.other))}return e.append(dd()),await r(n.id),{async update(f){return f.id===t.id?!0:t.diagram?(await r(f.id,{transition:!0}),!0):(await r(f.id),!0)},unmount(){}}}var fr={};Dn(fr,{mount:()=>gd});var ud="http://www.w3.org/2000/svg",hr=(a,n)=>`<a href="${re(a)}" data-id="${P(a)}">${P(n)}</a>`;function hd(a){let n=a.nodes.length,e=168,t=150,r=96,i=n*e+(n-1)*t,o=document.createElementNS(ud,"svg");o.setAttribute("viewBox",`-4 0 ${i+8} ${r}`),o.setAttribute("role","img"),o.setAttribute("aria-label",a.nodes.map(d=>d.name).join(" \u2192 ")),o.style.maxWidth=`${Math.min(i,1100)}px`;let s=d=>d*(e+t),l=`<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
    <path d="M0,1 L9,5 L0,9z" fill="#6b7686"/></marker></defs>`;return a.edges.forEach((d,c)=>{let u=ee(d.predicate),f=s(c)+e,g=s(c+1),h=62,v=d.subject_id===a.nodes[c].node_id?`M${f+4},${h} L${g-6},${h}`:`M${g-4},${h} L${f+6},${h}`,m=Me[d.predicate]?.role||d.predicate;l+=`<g class="fam-${u}"><path class="c-edge" d="${v}" marker-end="url(#ah)" style="--i:${c}"/>
      <text class="c-label" x="${(f+g)/2}" y="${h-10}" text-anchor="middle">${P(m)}${Ce(d)==="past"?" (c\u0169)":""}</text></g>`}),a.nodes.forEach((d,c)=>{let u=c===0||c===n-1;l+=`<g class="c-node ${u?"end":""}" data-id="${P(d.node_id)}" transform="translate(${s(c)},42)" style="--i:${c}">
      <rect width="${e}" height="40" rx="9"/><text x="${e/2}" y="25" text-anchor="middle">${P(ne(d.name,19))}</text>
      <title>${P(d.name)}</title></g>`}),o.innerHTML=l,He()||(le(".c-node",o).forEach((d,c)=>d.animate([{opacity:0,transform:`translate(${s(c)}px,52px)`},{opacity:1,transform:`translate(${s(c)}px,42px)`}],{duration:320,delay:120+c*260,easing:"cubic-bezier(.3,1.2,.5,1)",fill:"backwards"})),le(".c-edge",o).forEach((d,c)=>{let u=d.getTotalLength?.()||150;d.style.strokeDasharray=`${u}`,d.animate([{strokeDashoffset:u},{strokeDashoffset:0}],{duration:300,delay:300+c*260,fill:"backwards"}).onfinish=()=>{d.style.strokeDasharray=""}}),le(".c-label",o).forEach((d,c)=>d.animate([{opacity:0},{opacity:1}],{duration:240,delay:480+c*260,fill:"backwards"}))),o.addEventListener("click",d=>{let c=d.target.closest(".c-node");c&&(location.hash=re(c.dataset.id))}),o}function fd(a,n,e){let t={...a,subject_name:n.get(a.subject_id)?.name,object_name:n.get(a.object_id)?.name,successor:e?.superseded_by?{}:null},r=e?.evidence?.[0];return`<li><div>${Ie(t,{html:!0,link:hr})} <span class="badge ${Ce(t)==="current"?"current":"past"}" style="margin-left:4px">${P(ht(t))}</span></div>
    ${r?`<blockquote class="quote fam-${ee(a.predicate)}"><p>${P(r.evidence_text)}</p><footer><span>${P(Ge(r.publisher))}</span>
      ${r.date?`<span>${P(ye(r.date))}</span>`:""}<span>${B(e.article_count)} b\xE0i</span>
      <a href="${P(r.source_url)}" target="_blank" rel="noopener">\u0110\u1ECDc b\xE0i g\u1ED1c \u2197</a></footer></blockquote>`:""}</li>`}async function gd(a,n){let e=ue(`<div class="page-relation"><div class="container">
    <div class="page-head"><div class="eyebrow">Tra quan h\u1EC7 hai b\xEAn</div><h1>Hai b\xEAn li\xEAn quan v\u1EDBi nhau th\u1EBF n\xE0o?</h1>
      <p>T\xECm nh\u1EEFng chu\u1ED7i quan h\u1EC7 ng\u1EAFn nh\u1EA5t gi\u1EEFa hai doanh nghi\u1EC7p, c\u01A1 quan ho\u1EB7c c\xE1 nh\xE2n. M\u1ED7i b\u01B0\u1EDBc trong chu\u1ED7i l\xE0 m\u1ED9t quan h\u1EC7 c\xF3
        b\xE0i b\xE1o l\xE0m b\u1EB1ng ch\u1EE9ng; chu\u1ED7i d\xE0i ch\u1EC9 cho th\u1EA5y hai b\xEAn \u1EDF g\u1EA7n nhau trong m\u1EA1ng, kh\xF4ng ph\u1EA3i l\xE0 h\u1ECD c\xF3 giao d\u1ECBch tr\u1EF1c ti\u1EBFp.</p></div>
    <div class="card">
      <div class="pair-form">
        <div><label>B\xEAn th\u1EE9 nh\u1EA5t</label><div id="slot-a"></div></div>
        <button class="swap" id="swap" title="\u0110\u1ED5i ch\u1ED7" aria-label="\u0110\u1ED5i ch\u1ED7 hai b\xEAn">${Se.swap}</button>
        <div><label>B\xEAn th\u1EE9 hai</label><div id="slot-b"></div></div>
        <button class="btn primary" id="go" disabled>T\xECm quan h\u1EC7</button>
      </div>
      <div class="pair-options">
        <label><input type="checkbox" id="opt-auth" checked> Kh\xF4ng \u0111i qua c\u01A1 quan nh\xE0 n\u01B0\u1EDBc (tr\xE1nh n\u1ED1i m\u1ECDi c\xF4ng ty b\u1ECB c\xF9ng m\u1ED9t c\u01A1 quan x\u1EED ph\u1EA1t)</label>
        <label><input type="checkbox" id="opt-current"> Ch\u1EC9 quan h\u1EC7 hi\u1EC7n h\xE0nh</label>
      </div>
    </div>
    <div id="result"></div>
  </div></div>`);a.append(e);let t={a:null,b:null},r=U("#result",e);async function i(g){if(!g)return null;try{let h=await Ee.entity(g);return{node_id:g,name:h.node.name,entity_type:h.node.entity_type}}catch{return null}}function o(g){let h=U(`#slot-${g}`,e);if(h.replaceChildren(),t[g]){let p=ue(`<div class="picked">${Ne(t[g].entity_type)}<span class="name">${P(t[g].name)}</span><button aria-label="B\u1ECF ch\u1ECDn">\xD7</button></div>`);U("button",p).addEventListener("click",()=>{t[g]=null,o(g)}),h.append(p)}else h.append($t({placeholder:"G\xF5 t\xEAn ho\u1EB7c m\xE3 c\u1ED5 phi\u1EBFu\u2026",onPick:p=>{t[g]=p,o(g),s()}}));U("#go",e).disabled=!(t.a&&t.b)}function s(){t.a&&t.b&&l()}function l(){let g=new URLSearchParams({a:t.a.node_id,b:t.b.node_id});U("#opt-auth",e).checked||g.set("auth","1"),U("#opt-current",e).checked&&g.set("current","1");let h=`#/quan-he?${g}`;location.hash===h?c():location.hash=h}U("#go",e).addEventListener("click",l),U("#swap",e).addEventListener("click",()=>{[t.a,t.b]=[t.b,t.a],o("a"),o("b"),t.a&&t.b&&l()}),U("#opt-auth",e).addEventListener("change",()=>t.a&&t.b&&l()),U("#opt-current",e).addEventListener("change",()=>t.a&&t.b&&l()),e.addEventListener("mouseover",g=>{let h=g.target.closest("[data-id]");h&&Re(h.dataset.id)});let d=0;async function c(){if(!(t.a&&t.b)){r.innerHTML=u();return}if(t.a.node_id===t.b.node_id){r.innerHTML='<div class="empty-state"><h3>Hai b\xEAn \u0111ang tr\xF9ng nhau</h3><p>Ch\u1ECDn hai th\u1EF1c th\u1EC3 kh\xE1c nhau.</p></div>';return}let g=++d;Tt(`${t.a.name} v\xE0 ${t.b.name}`),r.innerHTML=`<div class="path-summary"><div class="skel" style="width:340px;height:22px"></div></div>
      <div class="card path-card"><div class="skel" style="height:96px"></div></div><div class="card path-card"><div class="skel" style="height:96px"></div></div>`,Et();let h;try{h=await Ee.relation(t.a.node_id,t.b.node_id,{excludeAuthorities:U("#opt-auth",e).checked,currentOnly:U("#opt-current",e).checked})}catch(T){qe(),g===d&&(r.innerHTML=`<div class="empty-state"><h3>Kh\xF4ng tra \u0111\u01B0\u1EE3c</h3><p>${P(T.message)}</p></div>`);return}if(g!==d||!e.isConnected)return;let p=[...new Set(h.paths.flatMap(T=>T.edges.map(w=>w.edge_uid)))].slice(0,40),v=[];try{v=p.length?await Ee.edges(p):[]}catch{}if(qe(),g!==d||!e.isConnected)return;let m=new Map(v.map(T=>[T.edge_uid,T]));if(!h.paths.length){r.innerHTML=`<div class="empty-state"><h3>Kh\xF4ng t\xECm th\u1EA5y chu\u1ED7i quan h\u1EC7 trong 5 b\u01B0\u1EDBc</h3>
        <p>${P(t.a.name)} v\xE0 ${P(t.b.name)} kh\xF4ng n\u1ED1i v\u1EDBi nhau trong \u0111\u1ED3 th\u1ECB${U("#opt-auth",e).checked?" khi b\u1ECF qua c\u01A1 quan nh\xE0 n\u01B0\u1EDBc. Th\u1EED b\u1ECF d\u1EA5u \xF4 l\u1ECDc \u1EDF tr\xEAn":""}.
        \u0110i\u1EC1u n\xE0y ch\u1EC9 c\xF3 ngh\u0129a l\xE0 b\xE1o ch\xED trong d\u1EEF li\u1EC7u ch\u01B0a nh\u1EAFc t\u1EDBi m\u1ED1i li\xEAn h\u1EC7, kh\xF4ng ch\u1EE9ng minh l\xE0 kh\xF4ng c\xF3.</p></div>`;return}let b=h.shortest_hops===1;r.innerHTML=`<div class="path-summary fade-in"><h2>${b?"C\xF3 quan h\u1EC7 tr\u1EF1c ti\u1EBFp":`C\xE1ch nhau ${h.shortest_hops} b\u01B0\u1EDBc`}</h2>
      <span class="muted">${B(h.shortest_path_count)} chu\u1ED7i ng\u1EAFn nh\u1EA5t \xB7 hi\u1EC7n ${h.paths.length} chu\u1ED7i ti\xEAu bi\u1EC3u${h.same_community?" \xB7 c\xF9ng m\u1ED9t c\u1EE5m trong m\u1EA1ng":""}</span></div>
      <div class="two-col"><div id="paths"></div><aside id="aside"></aside></div>`;let y=U("#paths",r);h.paths.forEach((T,w)=>{let S=new Map(T.nodes.map(A=>[A.node_id,A])),C=ue(`<section class="card path-card fade-in" style="animation-delay:${w*80}ms">
        <div class="path-title"><b>Chu\u1ED7i ${w+1}</b><span>${T.hops} b\u01B0\u1EDBc</span></div>
        <div class="chain"></div><ol class="steps">${T.edges.map(A=>fd(A,S,m.get(A.edge_uid))).join("")}</ol></section>`);U(".chain",C).append(hd(T)),y.append(C)});let _=U("#aside",r),x=(h.brokers||[]).filter(T=>T.node_id!==t.a.node_id&&T.node_id!==t.b.node_id).slice(0,8),E=(h.common_neighbors||[]).slice(0,8);_.innerHTML=`<div class="card" style="padding:16px">
      ${E.length?`<h3 style="font-size:15px;margin-bottom:8px">Li\xEAn h\u1EC7 tr\u1EF1c ti\u1EBFp v\u1EDBi c\u1EA3 hai</h3><ul class="aside-list">${E.map(T=>`<li>${hr(T.node_id,T.name)}</li>`).join("")}</ul>`:""}
      ${x.length?`<h3 style="font-size:15px;margin:${E.length?"16px":0} 0 8px">Trung gian hay g\u1EB7p</h3>
        <p class="small muted" style="margin-bottom:6px">Th\u1EF1c th\u1EC3 n\u1EB1m tr\xEAn nhi\u1EC1u chu\u1ED7i ng\u1EAFn nh\u1EA5t.</p><ul class="aside-list">${x.map(T=>`<li>${hr(T.node_id,T.name)}<span class="muted small num">${T.paths} chu\u1ED7i</span></li>`).join("")}</ul>`:""}
      <h3 style="font-size:15px;margin:16px 0 6px">C\xE1ch \u0111\u1ECDc</h3>
      <p class="small" style="color:var(--ink-2)">M\u0169i t\xEAn \u0111i t\u1EEB ch\u1EE7 th\u1EC3 t\u1EDBi \u0111\u1ED1i t\u01B0\u1EE3ng c\u1EE7a quan h\u1EC7, v\xED d\u1EE5 c\u1ED5 \u0111\xF4ng \u2192 c\xF4ng ty. Chu\u1ED7i x\u1EBFp theo \u0111\u1ED9 d\xE0i r\u1ED3i theo
        s\u1ED1 b\xE0i b\xE1o \u1EE7ng h\u1ED9. Hai b\xEAn \u1EDF g\u1EA7n nhau kh\xF4ng c\xF3 ngh\u0129a l\xE0 c\xF3 giao d\u1ECBch hay l\u1EE3i \xEDch chung.</p>
      <a class="btn accent" style="margin-top:12px;width:100%;justify-content:center" href="#/tro-ly?q=${encodeURIComponent(`${t.a.name} v\xE0 ${t.b.name} c\xF3 li\xEAn quan g\xEC kh\xF4ng?`)}">${Se.chat}H\u1ECFi tr\u1EE3 l\xFD v\u1EC1 c\u1EB7p n\xE0y</a>
    </div>`}function u(){return`<div class="empty-state"><h3>Ch\u1ECDn hai b\xEAn \u0111\u1EC3 b\u1EAFt \u0111\u1EA7u</h3><p>V\xED d\u1EE5:</p><div class="examples">
      <a class="chip" href="#/quan-he?a=org%3Avingroup&b=org%3Aa-chau">Vingroup \u2194 ACB</a>
      <a class="chip" href="#/quan-he?a=org%3Amasan&b=org%3Aky-thuong-viet-nam">Masan \u2194 Techcombank</a>
      <a class="chip" href="#/quan-he?a=org%3Afpt&b=org%3Aquan-doi">FPT \u2194 MB</a></div></div>`}async function f(g){let[h,p]=await Promise.all([i(g.a),i(g.b)]);e.isConnected&&(t.a=h,t.b=p,U("#opt-auth",e).checked=g.auth!=="1",U("#opt-current",e).checked=g.current==="1",o("a"),o("b"),await c())}return await f(n),{async update(g){return await f(g),!0}}}var fi={};Dn(fi,{mount:()=>gg});var Yi=yt(an(),1);function _d(){let a=arguments[0];for(let n=1,e=arguments.length;n<e;n++)if(arguments[n])for(let t in arguments[n])a[t]=arguments[n][t];return a}var xe=_d;typeof Object.assign=="function"&&(xe=Object.assign);function Xe(a,n,e,t){let r=a._nodes.get(n),i=null;return r&&(t==="mixed"?i=r.out&&r.out[e]||r.undirected&&r.undirected[e]:t==="directed"?i=r.out&&r.out[e]:i=r.undirected&&r.undirected[e]),i}function Ae(a){return typeof a=="object"&&a!==null}function Ki(a){let n;for(n in a)return!1;return!0}function Ve(a,n,e){Object.defineProperty(a,n,{enumerable:!1,configurable:!1,writable:!0,value:e})}function tt(a,n,e){let t={enumerable:!0,configurable:!0};typeof e=="function"?t.get=e:(t.value=e,t.writable=!1),Object.defineProperty(a,n,t)}function ji(a){return!(!Ae(a)||a.attributes&&!Array.isArray(a.attributes))}function Td(){let a=Math.floor(Math.random()*256)&255;return()=>a++}function ft(){let a=arguments,n=null,e=-1;return{[Symbol.iterator](){return this},next(){let t=null;do{if(n===null){if(e++,e>=a.length)return{done:!0};n=a[e][Symbol.iterator]()}if(t=n.next(),t.done){n=null;continue}break}while(!0);return t}}}function on(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}var In=class extends Error{constructor(n){super(),this.name="GraphError",this.message=n}},j=class a extends In{constructor(n){super(n),this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,a.prototype.constructor)}},W=class a extends In{constructor(n){super(n),this.name="NotFoundGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,a.prototype.constructor)}},Y=class a extends In{constructor(n){super(n),this.name="UsageGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,a.prototype.constructor)}};function Zi(a,n){this.key=a,this.attributes=n,this.clear()}Zi.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function Qi(a,n){this.key=a,this.attributes=n,this.clear()}Qi.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function Ji(a,n){this.key=a,this.attributes=n,this.clear()}Ji.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function sn(a,n,e,t,r){this.key=n,this.attributes=r,this.undirected=a,this.source=e,this.target=t}sn.prototype.attach=function(){let a="out",n="in";this.undirected&&(a=n="undirected");let e=this.source.key,t=this.target.key;this.source[a][t]=this,!(this.undirected&&e===t)&&(this.target[n][e]=this)};sn.prototype.attachMulti=function(){let a="out",n="in",e=this.source.key,t=this.target.key;this.undirected&&(a=n="undirected");let r=this.source[a],i=r[t];if(typeof i>"u"){r[t]=this,this.undirected&&e===t||(this.target[n][e]=this);return}i.previous=this,this.next=i,r[t]=this,this.target[n][e]=this};sn.prototype.detach=function(){let a=this.source.key,n=this.target.key,e="out",t="in";this.undirected&&(e=t="undirected"),delete this.source[e][n],delete this.target[t][a]};sn.prototype.detachMulti=function(){let a=this.source.key,n=this.target.key,e="out",t="in";this.undirected&&(e=t="undirected"),this.previous===void 0?this.next===void 0?(delete this.source[e][n],delete this.target[t][a]):(this.next.previous=void 0,this.source[e][n]=this.next,this.target[t][a]=this.next):(this.previous.next=this.next,this.next!==void 0&&(this.next.previous=this.previous))};var eo=0,to=1,Ed=2,no=3;function gt(a,n,e,t,r,i,o){let s,l,d,c;if(t=""+t,e===eo){if(s=a._nodes.get(t),!s)throw new W(`Graph.${n}: could not find the "${t}" node in the graph.`);d=r,c=i}else if(e===no){if(r=""+r,l=a._edges.get(r),!l)throw new W(`Graph.${n}: could not find the "${r}" edge in the graph.`);let u=l.source.key,f=l.target.key;if(t===u)s=l.target;else if(t===f)s=l.source;else throw new W(`Graph.${n}: the "${t}" node is not attached to the "${r}" edge (${u}, ${f}).`);d=i,c=o}else{if(l=a._edges.get(t),!l)throw new W(`Graph.${n}: could not find the "${t}" edge in the graph.`);e===to?s=l.source:s=l.target,d=r,c=i}return[s,d,c]}function Sd(a,n,e){a.prototype[n]=function(t,r,i){let[o,s]=gt(this,n,e,t,r,i);return o.attributes[s]}}function wd(a,n,e){a.prototype[n]=function(t,r){let[i]=gt(this,n,e,t,r);return i.attributes}}function Ad(a,n,e){a.prototype[n]=function(t,r,i){let[o,s]=gt(this,n,e,t,r,i);return o.attributes.hasOwnProperty(s)}}function Rd(a,n,e){a.prototype[n]=function(t,r,i,o){let[s,l,d]=gt(this,n,e,t,r,i,o);return s.attributes[l]=d,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function Dd(a,n,e){a.prototype[n]=function(t,r,i,o){let[s,l,d]=gt(this,n,e,t,r,i,o);if(typeof d!="function")throw new j(`Graph.${n}: updater should be a function.`);let c=s.attributes,u=d(c[l]);return c[l]=u,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function kd(a,n,e){a.prototype[n]=function(t,r,i){let[o,s]=gt(this,n,e,t,r,i);return delete o.attributes[s],this.emit("nodeAttributesUpdated",{key:o.key,type:"remove",attributes:o.attributes,name:s}),this}}function Ld(a,n,e){a.prototype[n]=function(t,r,i){let[o,s]=gt(this,n,e,t,r,i);if(!Ae(s))throw new j(`Graph.${n}: provided attributes are not a plain object.`);return o.attributes=s,this.emit("nodeAttributesUpdated",{key:o.key,type:"replace",attributes:o.attributes}),this}}function Cd(a,n,e){a.prototype[n]=function(t,r,i){let[o,s]=gt(this,n,e,t,r,i);if(!Ae(s))throw new j(`Graph.${n}: provided attributes are not a plain object.`);return xe(o.attributes,s),this.emit("nodeAttributesUpdated",{key:o.key,type:"merge",attributes:o.attributes,data:s}),this}}function Pd(a,n,e){a.prototype[n]=function(t,r,i){let[o,s]=gt(this,n,e,t,r,i);if(typeof s!="function")throw new j(`Graph.${n}: provided updater is not a function.`);return o.attributes=s(o.attributes),this.emit("nodeAttributesUpdated",{key:o.key,type:"update",attributes:o.attributes}),this}}var Fd=[{name:a=>`get${a}Attribute`,attacher:Sd},{name:a=>`get${a}Attributes`,attacher:wd},{name:a=>`has${a}Attribute`,attacher:Ad},{name:a=>`set${a}Attribute`,attacher:Rd},{name:a=>`update${a}Attribute`,attacher:Dd},{name:a=>`remove${a}Attribute`,attacher:kd},{name:a=>`replace${a}Attributes`,attacher:Ld},{name:a=>`merge${a}Attributes`,attacher:Cd},{name:a=>`update${a}Attributes`,attacher:Pd}];function Id(a){Fd.forEach(function({name:n,attacher:e}){e(a,n("Node"),eo),e(a,n("Source"),to),e(a,n("Target"),Ed),e(a,n("Opposite"),no)})}function Gd(a,n,e){a.prototype[n]=function(t,r){let i;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new Y(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Y(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+t,s=""+r;if(r=arguments[2],i=Xe(this,o,s,e),!i)throw new W(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(e!=="mixed")throw new Y(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,i=this._edges.get(t),!i)throw new W(`Graph.${n}: could not find the "${t}" edge in the graph.`)}return i.attributes[r]}}function Nd(a,n,e){a.prototype[n]=function(t){let r;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new Y(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new Y(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+t,o=""+arguments[1];if(r=Xe(this,i,o,e),!r)throw new W(`Graph.${n}: could not find an edge for the given path ("${i}" - "${o}").`)}else{if(e!=="mixed")throw new Y(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,r=this._edges.get(t),!r)throw new W(`Graph.${n}: could not find the "${t}" edge in the graph.`)}return r.attributes}}function zd(a,n,e){a.prototype[n]=function(t,r){let i;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new Y(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Y(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+t,s=""+r;if(r=arguments[2],i=Xe(this,o,s,e),!i)throw new W(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(e!=="mixed")throw new Y(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,i=this._edges.get(t),!i)throw new W(`Graph.${n}: could not find the "${t}" edge in the graph.`)}return i.attributes.hasOwnProperty(r)}}function Md(a,n,e){a.prototype[n]=function(t,r,i){let o;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new Y(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new Y(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+t,l=""+r;if(r=arguments[2],i=arguments[3],o=Xe(this,s,l,e),!o)throw new W(`Graph.${n}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(e!=="mixed")throw new Y(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,o=this._edges.get(t),!o)throw new W(`Graph.${n}: could not find the "${t}" edge in the graph.`)}return o.attributes[r]=i,this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:r}),this}}function $d(a,n,e){a.prototype[n]=function(t,r,i){let o;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new Y(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new Y(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+t,l=""+r;if(r=arguments[2],i=arguments[3],o=Xe(this,s,l,e),!o)throw new W(`Graph.${n}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(e!=="mixed")throw new Y(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,o=this._edges.get(t),!o)throw new W(`Graph.${n}: could not find the "${t}" edge in the graph.`)}if(typeof i!="function")throw new j(`Graph.${n}: updater should be a function.`);return o.attributes[r]=i(o.attributes[r]),this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:r}),this}}function Od(a,n,e){a.prototype[n]=function(t,r){let i;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new Y(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Y(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+t,s=""+r;if(r=arguments[2],i=Xe(this,o,s,e),!i)throw new W(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(e!=="mixed")throw new Y(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,i=this._edges.get(t),!i)throw new W(`Graph.${n}: could not find the "${t}" edge in the graph.`)}return delete i.attributes[r],this.emit("edgeAttributesUpdated",{key:i.key,type:"remove",attributes:i.attributes,name:r}),this}}function Bd(a,n,e){a.prototype[n]=function(t,r){let i;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new Y(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Y(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+t,s=""+r;if(r=arguments[2],i=Xe(this,o,s,e),!i)throw new W(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(e!=="mixed")throw new Y(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,i=this._edges.get(t),!i)throw new W(`Graph.${n}: could not find the "${t}" edge in the graph.`)}if(!Ae(r))throw new j(`Graph.${n}: provided attributes are not a plain object.`);return i.attributes=r,this.emit("edgeAttributesUpdated",{key:i.key,type:"replace",attributes:i.attributes}),this}}function Wd(a,n,e){a.prototype[n]=function(t,r){let i;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new Y(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Y(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+t,s=""+r;if(r=arguments[2],i=Xe(this,o,s,e),!i)throw new W(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(e!=="mixed")throw new Y(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,i=this._edges.get(t),!i)throw new W(`Graph.${n}: could not find the "${t}" edge in the graph.`)}if(!Ae(r))throw new j(`Graph.${n}: provided attributes are not a plain object.`);return xe(i.attributes,r),this.emit("edgeAttributesUpdated",{key:i.key,type:"merge",attributes:i.attributes,data:r}),this}}function Ud(a,n,e){a.prototype[n]=function(t,r){let i;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new Y(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new Y(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+t,s=""+r;if(r=arguments[2],i=Xe(this,o,s,e),!i)throw new W(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(e!=="mixed")throw new Y(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,i=this._edges.get(t),!i)throw new W(`Graph.${n}: could not find the "${t}" edge in the graph.`)}if(typeof r!="function")throw new j(`Graph.${n}: provided updater is not a function.`);return i.attributes=r(i.attributes),this.emit("edgeAttributesUpdated",{key:i.key,type:"update",attributes:i.attributes}),this}}var Hd=[{name:a=>`get${a}Attribute`,attacher:Gd},{name:a=>`get${a}Attributes`,attacher:Nd},{name:a=>`has${a}Attribute`,attacher:zd},{name:a=>`set${a}Attribute`,attacher:Md},{name:a=>`update${a}Attribute`,attacher:$d},{name:a=>`remove${a}Attribute`,attacher:Od},{name:a=>`replace${a}Attributes`,attacher:Bd},{name:a=>`merge${a}Attributes`,attacher:Wd},{name:a=>`update${a}Attributes`,attacher:Ud}];function qd(a){Hd.forEach(function({name:n,attacher:e}){e(a,n("Edge"),"mixed"),e(a,n("DirectedEdge"),"directed"),e(a,n("UndirectedEdge"),"undirected")})}var jd=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},{name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function Vd(a,n,e,t){let r=!1;for(let i in n){if(i===t)continue;let o=n[i];if(r=e(o.key,o.attributes,o.source.key,o.target.key,o.source.attributes,o.target.attributes,o.undirected),a&&r)return o.key}}function Xd(a,n,e,t){let r,i,o,s=!1;for(let l in n)if(l!==t){r=n[l];do{if(i=r.source,o=r.target,s=e(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected),a&&s)return r.key;r=r.next}while(r!==void 0)}}function pr(a,n){let e=Object.keys(a),t=e.length,r,i=0;return{[Symbol.iterator](){return this},next(){do if(r)r=r.next;else{if(i>=t)return{done:!0};let o=e[i++];if(o===n){r=void 0;continue}r=a[o]}while(!r);return{done:!1,value:{edge:r.key,attributes:r.attributes,source:r.source.key,target:r.target.key,sourceAttributes:r.source.attributes,targetAttributes:r.target.attributes,undirected:r.undirected}}}}}function Yd(a,n,e,t){let r=n[e];if(!r)return;let i=r.source,o=r.target;if(t(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected)&&a)return r.key}function Kd(a,n,e,t){let r=n[e];if(!r)return;let i=!1;do{if(i=t(r.key,r.attributes,r.source.key,r.target.key,r.source.attributes,r.target.attributes,r.undirected),a&&i)return r.key;r=r.next}while(r!==void 0)}function vr(a,n){let e=a[n];if(e.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!e)return{done:!0};let r={edge:e.key,attributes:e.attributes,source:e.source.key,target:e.target.key,sourceAttributes:e.source.attributes,targetAttributes:e.target.attributes,undirected:e.undirected};return e=e.next,{done:!1,value:r}}};let t=!1;return{[Symbol.iterator](){return this},next(){return t===!0?{done:!0}:(t=!0,{done:!1,value:{edge:e.key,attributes:e.attributes,source:e.source.key,target:e.target.key,sourceAttributes:e.source.attributes,targetAttributes:e.target.attributes,undirected:e.undirected}})}}}function Zd(a,n){if(a.size===0)return[];if(n==="mixed"||n===a.type)return Array.from(a._edges.keys());let e=n==="undirected"?a.undirectedSize:a.directedSize,t=new Array(e),r=n==="undirected",i=a._edges.values(),o=0,s,l;for(;s=i.next(),s.done!==!0;)l=s.value,l.undirected===r&&(t[o++]=l.key);return t}function ao(a,n,e,t){if(n.size===0)return;let r=e!=="mixed"&&e!==n.type,i=e==="undirected",o,s,l=!1,d=n._edges.values();for(;o=d.next(),o.done!==!0;){if(s=o.value,r&&s.undirected!==i)continue;let{key:c,attributes:u,source:f,target:g}=s;if(l=t(c,u,f.key,g.key,f.attributes,g.attributes,s.undirected),a&&l)return c}}function Qd(a,n){if(a.size===0)return on();let e=n!=="mixed"&&n!==a.type,t=n==="undirected",r=a._edges.values();return{[Symbol.iterator](){return this},next(){let i,o;for(;;){if(i=r.next(),i.done)return i;if(o=i.value,!(e&&o.undirected!==t))break}return{value:{edge:o.key,attributes:o.attributes,source:o.source.key,target:o.target.key,sourceAttributes:o.source.attributes,targetAttributes:o.target.attributes,undirected:o.undirected},done:!1}}}}function mr(a,n,e,t,r,i){let o=n?Xd:Vd,s;if(e!=="undirected"&&(t!=="out"&&(s=o(a,r.in,i),a&&s)||t!=="in"&&(s=o(a,r.out,i,t?void 0:r.key),a&&s))||e!=="directed"&&(s=o(a,r.undirected,i),a&&s))return s}function Jd(a,n,e,t){let r=[];return mr(!1,a,n,e,t,function(i){r.push(i)}),r}function ec(a,n,e){let t=on();return a!=="undirected"&&(n!=="out"&&typeof e.in<"u"&&(t=ft(t,pr(e.in))),n!=="in"&&typeof e.out<"u"&&(t=ft(t,pr(e.out,n?void 0:e.key)))),a!=="directed"&&typeof e.undirected<"u"&&(t=ft(t,pr(e.undirected))),t}function br(a,n,e,t,r,i,o){let s=e?Kd:Yd,l;if(n!=="undirected"&&(typeof r.in<"u"&&t!=="out"&&(l=s(a,r.in,i,o),a&&l)||typeof r.out<"u"&&t!=="in"&&(t||r.key!==i)&&(l=s(a,r.out,i,o),a&&l))||n!=="directed"&&typeof r.undirected<"u"&&(l=s(a,r.undirected,i,o),a&&l))return l}function tc(a,n,e,t,r){let i=[];return br(!1,a,n,e,t,r,function(o){i.push(o)}),i}function nc(a,n,e,t){let r=on();return a!=="undirected"&&(typeof e.in<"u"&&n!=="out"&&t in e.in&&(r=ft(r,vr(e.in,t))),typeof e.out<"u"&&n!=="in"&&t in e.out&&(n||e.key!==t)&&(r=ft(r,vr(e.out,t)))),a!=="directed"&&typeof e.undirected<"u"&&t in e.undirected&&(r=ft(r,vr(e.undirected,t))),r}function ac(a,n){let{name:e,type:t,direction:r}=n;a.prototype[e]=function(i,o){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return[];if(!arguments.length)return Zd(this,t);if(arguments.length===1){i=""+i;let s=this._nodes.get(i);if(typeof s>"u")throw new W(`Graph.${e}: could not find the "${i}" node in the graph.`);return Jd(this.multi,t==="mixed"?this.type:t,r,s)}if(arguments.length===2){i=""+i,o=""+o;let s=this._nodes.get(i);if(!s)throw new W(`Graph.${e}:  could not find the "${i}" source node in the graph.`);if(!this._nodes.has(o))throw new W(`Graph.${e}:  could not find the "${o}" target node in the graph.`);return tc(t,this.multi,r,s,o)}throw new j(`Graph.${e}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function rc(a,n){let{name:e,type:t,direction:r}=n,i="forEach"+e[0].toUpperCase()+e.slice(1,-1);a.prototype[i]=function(d,c,u){if(!(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)){if(arguments.length===1)return u=d,ao(!1,this,t,u);if(arguments.length===2){d=""+d,u=c;let f=this._nodes.get(d);if(typeof f>"u")throw new W(`Graph.${i}: could not find the "${d}" node in the graph.`);return mr(!1,this.multi,t==="mixed"?this.type:t,r,f,u)}if(arguments.length===3){d=""+d,c=""+c;let f=this._nodes.get(d);if(!f)throw new W(`Graph.${i}:  could not find the "${d}" source node in the graph.`);if(!this._nodes.has(c))throw new W(`Graph.${i}:  could not find the "${c}" target node in the graph.`);return br(!1,t,this.multi,r,f,c,u)}throw new j(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)}};let o="map"+e[0].toUpperCase()+e.slice(1);a.prototype[o]=function(){let d=Array.prototype.slice.call(arguments),c=d.pop(),u;if(d.length===0){let f=0;t!=="directed"&&(f+=this.undirectedSize),t!=="undirected"&&(f+=this.directedSize),u=new Array(f);let g=0;d.push((h,p,v,m,b,y,_)=>{u[g++]=c(h,p,v,m,b,y,_)})}else u=[],d.push((f,g,h,p,v,m,b)=>{u.push(c(f,g,h,p,v,m,b))});return this[i].apply(this,d),u};let s="filter"+e[0].toUpperCase()+e.slice(1);a.prototype[s]=function(){let d=Array.prototype.slice.call(arguments),c=d.pop(),u=[];return d.push((f,g,h,p,v,m,b)=>{c(f,g,h,p,v,m,b)&&u.push(f)}),this[i].apply(this,d),u};let l="reduce"+e[0].toUpperCase()+e.slice(1);a.prototype[l]=function(){let d=Array.prototype.slice.call(arguments);if(d.length<2||d.length>4)throw new j(`Graph.${l}: invalid number of arguments (expecting 2, 3 or 4 and got ${d.length}).`);if(typeof d[d.length-1]=="function"&&typeof d[d.length-2]!="function")throw new j(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let c,u;d.length===2?(c=d[0],u=d[1],d=[]):d.length===3?(c=d[1],u=d[2],d=[d[0]]):d.length===4&&(c=d[2],u=d[3],d=[d[0],d[1]]);let f=u;return d.push((g,h,p,v,m,b,y)=>{f=c(f,g,h,p,v,m,b,y)}),this[i].apply(this,d),f}}function ic(a,n){let{name:e,type:t,direction:r}=n,i="find"+e[0].toUpperCase()+e.slice(1,-1);a.prototype[i]=function(l,d,c){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return!1;if(arguments.length===1)return c=l,ao(!0,this,t,c);if(arguments.length===2){l=""+l,c=d;let u=this._nodes.get(l);if(typeof u>"u")throw new W(`Graph.${i}: could not find the "${l}" node in the graph.`);return mr(!0,this.multi,t==="mixed"?this.type:t,r,u,c)}if(arguments.length===3){l=""+l,d=""+d;let u=this._nodes.get(l);if(!u)throw new W(`Graph.${i}:  could not find the "${l}" source node in the graph.`);if(!this._nodes.has(d))throw new W(`Graph.${i}:  could not find the "${d}" target node in the graph.`);return br(!0,t,this.multi,r,u,d,c)}throw new j(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let o="some"+e[0].toUpperCase()+e.slice(1,-1);a.prototype[o]=function(){let l=Array.prototype.slice.call(arguments),d=l.pop();return l.push((u,f,g,h,p,v,m)=>d(u,f,g,h,p,v,m)),!!this[i].apply(this,l)};let s="every"+e[0].toUpperCase()+e.slice(1,-1);a.prototype[s]=function(){let l=Array.prototype.slice.call(arguments),d=l.pop();return l.push((u,f,g,h,p,v,m)=>!d(u,f,g,h,p,v,m)),!this[i].apply(this,l)}}function oc(a,n){let{name:e,type:t,direction:r}=n,i=e.slice(0,-1)+"Entries";a.prototype[i]=function(o,s){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return on();if(!arguments.length)return Qd(this,t);if(arguments.length===1){o=""+o;let l=this._nodes.get(o);if(!l)throw new W(`Graph.${i}: could not find the "${o}" node in the graph.`);return ec(t,r,l)}if(arguments.length===2){o=""+o,s=""+s;let l=this._nodes.get(o);if(!l)throw new W(`Graph.${i}:  could not find the "${o}" source node in the graph.`);if(!this._nodes.has(s))throw new W(`Graph.${i}:  could not find the "${s}" target node in the graph.`);return nc(t,r,l,s)}throw new j(`Graph.${i}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function sc(a){jd.forEach(n=>{ac(a,n),rc(a,n),ic(a,n),oc(a,n)})}var lc=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function va(){this.A=null,this.B=null}va.prototype.wrap=function(a){this.A===null?this.A=a:this.B===null&&(this.B=a)};va.prototype.has=function(a){return this.A!==null&&a in this.A||this.B!==null&&a in this.B};function Pn(a,n,e,t,r){for(let i in t){let o=t[i],s=o.source,l=o.target,d=s===e?l:s;if(n&&n.has(d.key))continue;let c=r(d.key,d.attributes);if(a&&c)return d.key}}function yr(a,n,e,t,r){if(n!=="mixed"){if(n==="undirected")return Pn(a,null,t,t.undirected,r);if(typeof e=="string")return Pn(a,null,t,t[e],r)}let i=new va,o;if(n!=="undirected"){if(e!=="out"){if(o=Pn(a,null,t,t.in,r),a&&o)return o;i.wrap(t.in)}if(e!=="in"){if(o=Pn(a,i,t,t.out,r),a&&o)return o;i.wrap(t.out)}}if(n!=="directed"&&(o=Pn(a,i,t,t.undirected,r),a&&o))return o}function dc(a,n,e){if(a!=="mixed"){if(a==="undirected")return Object.keys(e.undirected);if(typeof n=="string")return Object.keys(e[n])}let t=[];return yr(!1,a,n,e,function(r){t.push(r)}),t}function Fn(a,n,e){let t=Object.keys(e),r=t.length,i=0;return{[Symbol.iterator](){return this},next(){let o=null;do{if(i>=r)return a&&a.wrap(e),{done:!0};let s=e[t[i++]],l=s.source,d=s.target;if(o=l===n?d:l,a&&a.has(o.key)){o=null;continue}}while(o===null);return{done:!1,value:{neighbor:o.key,attributes:o.attributes}}}}}function cc(a,n,e){if(a!=="mixed"){if(a==="undirected")return Fn(null,e,e.undirected);if(typeof n=="string")return Fn(null,e,e[n])}let t=on(),r=new va;return a!=="undirected"&&(n!=="out"&&(t=ft(t,Fn(r,e,e.in))),n!=="in"&&(t=ft(t,Fn(r,e,e.out)))),a!=="directed"&&(t=ft(t,Fn(r,e,e.undirected))),t}function uc(a,n){let{name:e,type:t,direction:r}=n;a.prototype[e]=function(i){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return[];i=""+i;let o=this._nodes.get(i);if(typeof o>"u")throw new W(`Graph.${e}: could not find the "${i}" node in the graph.`);return dc(t==="mixed"?this.type:t,r,o)}}function hc(a,n){let{name:e,type:t,direction:r}=n,i="forEach"+e[0].toUpperCase()+e.slice(1,-1);a.prototype[i]=function(d,c){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return;d=""+d;let u=this._nodes.get(d);if(typeof u>"u")throw new W(`Graph.${i}: could not find the "${d}" node in the graph.`);yr(!1,t==="mixed"?this.type:t,r,u,c)};let o="map"+e[0].toUpperCase()+e.slice(1);a.prototype[o]=function(d,c){let u=[];return this[i](d,(f,g)=>{u.push(c(f,g))}),u};let s="filter"+e[0].toUpperCase()+e.slice(1);a.prototype[s]=function(d,c){let u=[];return this[i](d,(f,g)=>{c(f,g)&&u.push(f)}),u};let l="reduce"+e[0].toUpperCase()+e.slice(1);a.prototype[l]=function(d,c,u){if(arguments.length<3)throw new j(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let f=u;return this[i](d,(g,h)=>{f=c(f,g,h)}),f}}function fc(a,n){let{name:e,type:t,direction:r}=n,i=e[0].toUpperCase()+e.slice(1,-1),o="find"+i;a.prototype[o]=function(d,c){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return;d=""+d;let u=this._nodes.get(d);if(typeof u>"u")throw new W(`Graph.${o}: could not find the "${d}" node in the graph.`);return yr(!0,t==="mixed"?this.type:t,r,u,c)};let s="some"+i;a.prototype[s]=function(d,c){return!!this[o](d,c)};let l="every"+i;a.prototype[l]=function(d,c){return!this[o](d,(f,g)=>!c(f,g))}}function gc(a,n){let{name:e,type:t,direction:r}=n,i=e.slice(0,-1)+"Entries";a.prototype[i]=function(o){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return on();o=""+o;let s=this._nodes.get(o);if(typeof s>"u")throw new W(`Graph.${i}: could not find the "${o}" node in the graph.`);return cc(t==="mixed"?this.type:t,r,s)}}function pc(a){lc.forEach(n=>{uc(a,n),hc(a,n),fc(a,n),gc(a,n)})}function ca(a,n,e,t,r){let i=t._nodes.values(),o=t.type,s,l,d,c,u,f,g;for(;s=i.next(),s.done!==!0;){let h=!1;if(l=s.value,o!=="undirected"){c=l.out;for(d in c){u=c[d];do{if(f=u.target,h=!0,g=r(l.key,f.key,l.attributes,f.attributes,u.key,u.attributes,u.undirected),a&&g)return u;u=u.next}while(u)}}if(o!=="directed"){c=l.undirected;for(d in c)if(!(n&&l.key>d)){u=c[d];do{if(f=u.target,f.key!==d&&(f=u.source),h=!0,g=r(l.key,f.key,l.attributes,f.attributes,u.key,u.attributes,u.undirected),a&&g)return u;u=u.next}while(u)}}if(e&&!h&&(g=r(l.key,null,l.attributes,null,null,null,null),a&&g))return null}}function vc(a,n){let e={key:a};return Ki(n.attributes)||(e.attributes=xe({},n.attributes)),e}function mc(a,n,e){let t={key:n,source:e.source.key,target:e.target.key};return Ki(e.attributes)||(t.attributes=xe({},e.attributes)),a==="mixed"&&e.undirected&&(t.undirected=!0),t}function bc(a){if(!Ae(a))throw new j('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');if(!("key"in a))throw new j("Graph.import: serialized node is missing its key.");if("attributes"in a&&(!Ae(a.attributes)||a.attributes===null))throw new j("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function yc(a){if(!Ae(a))throw new j('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');if(!("source"in a))throw new j("Graph.import: serialized edge is missing its source.");if(!("target"in a))throw new j("Graph.import: serialized edge is missing its target.");if("attributes"in a&&(!Ae(a.attributes)||a.attributes===null))throw new j("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in a&&typeof a.undirected!="boolean")throw new j("Graph.import: invalid undirectedness information. Undirected should be boolean or omitted.")}var xc=Td(),_c=new Set(["directed","undirected","mixed"]),Vi=new Set(["domain","_events","_eventsCount","_maxListeners"]),Tc=[{name:a=>`${a}Edge`,generateKey:!0},{name:a=>`${a}DirectedEdge`,generateKey:!0,type:"directed"},{name:a=>`${a}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:a=>`${a}EdgeWithKey`},{name:a=>`${a}DirectedEdgeWithKey`,type:"directed"},{name:a=>`${a}UndirectedEdgeWithKey`,type:"undirected"}],Ec={allowSelfLoops:!0,multi:!1,type:"mixed"};function Sc(a,n,e){if(e&&!Ae(e))throw new j(`Graph.addNode: invalid attributes. Expecting an object but got "${e}"`);if(n=""+n,e=e||{},a._nodes.has(n))throw new Y(`Graph.addNode: the "${n}" node already exist in the graph.`);let t=new a.NodeDataClass(n,e);return a._nodes.set(n,t),a.emit("nodeAdded",{key:n,attributes:e}),t}function Xi(a,n,e){let t=new a.NodeDataClass(n,e);return a._nodes.set(n,t),a.emit("nodeAdded",{key:n,attributes:e}),t}function ro(a,n,e,t,r,i,o,s){if(!t&&a.type==="undirected")throw new Y(`Graph.${n}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(t&&a.type==="directed")throw new Y(`Graph.${n}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(s&&!Ae(s))throw new j(`Graph.${n}: invalid attributes. Expecting an object but got "${s}"`);if(i=""+i,o=""+o,s=s||{},!a.allowSelfLoops&&i===o)throw new Y(`Graph.${n}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let l=a._nodes.get(i),d=a._nodes.get(o);if(!l)throw new W(`Graph.${n}: source node "${i}" not found.`);if(!d)throw new W(`Graph.${n}: target node "${o}" not found.`);let c={key:null,undirected:t,source:i,target:o,attributes:s};if(e)r=a._edgeKeyGenerator();else if(r=""+r,a._edges.has(r))throw new Y(`Graph.${n}: the "${r}" edge already exists in the graph.`);if(!a.multi&&(t?typeof l.undirected[o]<"u":typeof l.out[o]<"u"))throw new Y(`Graph.${n}: an edge linking "${i}" to "${o}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);let u=new sn(t,r,l,d,s);a._edges.set(r,u);let f=i===o;return t?(l.undirectedDegree++,d.undirectedDegree++,f&&(l.undirectedLoops++,a._undirectedSelfLoopCount++)):(l.outDegree++,d.inDegree++,f&&(l.directedLoops++,a._directedSelfLoopCount++)),a.multi?u.attachMulti():u.attach(),t?a._undirectedSize++:a._directedSize++,c.key=r,a.emit("edgeAdded",c),r}function wc(a,n,e,t,r,i,o,s,l){if(!t&&a.type==="undirected")throw new Y(`Graph.${n}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(t&&a.type==="directed")throw new Y(`Graph.${n}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(s){if(l){if(typeof s!="function")throw new j(`Graph.${n}: invalid updater function. Expecting a function but got "${s}"`)}else if(!Ae(s))throw new j(`Graph.${n}: invalid attributes. Expecting an object but got "${s}"`)}i=""+i,o=""+o;let d;if(l&&(d=s,s=void 0),!a.allowSelfLoops&&i===o)throw new Y(`Graph.${n}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let c=a._nodes.get(i),u=a._nodes.get(o),f,g;if(!e&&(f=a._edges.get(r),f)){if((f.source.key!==i||f.target.key!==o)&&(!t||f.source.key!==o||f.target.key!==i))throw new Y(`Graph.${n}: inconsistency detected when attempting to merge the "${r}" edge with "${i}" source & "${o}" target vs. ("${f.source.key}", "${f.target.key}").`);g=f}if(!g&&!a.multi&&c&&(g=t?c.undirected[o]:c.out[o]),g){let b=[g.key,!1,!1,!1];if(l?!d:!s)return b;if(l){let y=g.attributes;g.attributes=d(y),a.emit("edgeAttributesUpdated",{type:"replace",key:g.key,attributes:g.attributes})}else xe(g.attributes,s),a.emit("edgeAttributesUpdated",{type:"merge",key:g.key,attributes:g.attributes,data:s});return b}s=s||{},l&&d&&(s=d(s));let h={key:null,undirected:t,source:i,target:o,attributes:s};if(e)r=a._edgeKeyGenerator();else if(r=""+r,a._edges.has(r))throw new Y(`Graph.${n}: the "${r}" edge already exists in the graph.`);let p=!1,v=!1;c||(c=Xi(a,i,{}),p=!0,i===o&&(u=c,v=!0)),u||(u=Xi(a,o,{}),v=!0),f=new sn(t,r,c,u,s),a._edges.set(r,f);let m=i===o;return t?(c.undirectedDegree++,u.undirectedDegree++,m&&(c.undirectedLoops++,a._undirectedSelfLoopCount++)):(c.outDegree++,u.inDegree++,m&&(c.directedLoops++,a._directedSelfLoopCount++)),a.multi?f.attachMulti():f.attach(),t?a._undirectedSize++:a._directedSize++,h.key=r,a.emit("edgeAdded",h),[r,!0,p,v]}function rn(a,n){a._edges.delete(n.key);let{source:e,target:t,attributes:r}=n,i=n.undirected,o=e===t;i?(e.undirectedDegree--,t.undirectedDegree--,o&&(e.undirectedLoops--,a._undirectedSelfLoopCount--)):(e.outDegree--,t.inDegree--,o&&(e.directedLoops--,a._directedSelfLoopCount--)),a.multi?n.detachMulti():n.detach(),i?a._undirectedSize--:a._directedSize--,a.emit("edgeDropped",{key:n.key,attributes:r,source:e.key,target:t.key,undirected:i})}var ce=class a extends Yi.EventEmitter{constructor(n){if(super(),n=xe({},Ec,n),typeof n.multi!="boolean")throw new j(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${n.multi}".`);if(!_c.has(n.type))throw new j(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${n.type}".`);if(typeof n.allowSelfLoops!="boolean")throw new j(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${n.allowSelfLoops}".`);let e=n.type==="mixed"?Zi:n.type==="directed"?Qi:Ji;Ve(this,"NodeDataClass",e);let t="geid_"+xc()+"_",r=0,i=()=>{let o;do o=t+r++;while(this._edges.has(o));return o};Ve(this,"_attributes",{}),Ve(this,"_nodes",new Map),Ve(this,"_edges",new Map),Ve(this,"_directedSize",0),Ve(this,"_undirectedSize",0),Ve(this,"_directedSelfLoopCount",0),Ve(this,"_undirectedSelfLoopCount",0),Ve(this,"_edgeKeyGenerator",i),Ve(this,"_options",n),Vi.forEach(o=>Ve(this,o,this[o])),tt(this,"order",()=>this._nodes.size),tt(this,"size",()=>this._edges.size),tt(this,"directedSize",()=>this._directedSize),tt(this,"undirectedSize",()=>this._undirectedSize),tt(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),tt(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),tt(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),tt(this,"multi",this._options.multi),tt(this,"type",this._options.type),tt(this,"allowSelfLoops",this._options.allowSelfLoops),tt(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(n){return this._nodes.has(""+n)}hasDirectedEdge(n,e){if(this.type==="undirected")return!1;if(arguments.length===1){let t=""+n,r=this._edges.get(t);return!!r&&!r.undirected}else if(arguments.length===2){n=""+n,e=""+e;let t=this._nodes.get(n);return t?t.out.hasOwnProperty(e):!1}throw new j(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(n,e){if(this.type==="directed")return!1;if(arguments.length===1){let t=""+n,r=this._edges.get(t);return!!r&&r.undirected}else if(arguments.length===2){n=""+n,e=""+e;let t=this._nodes.get(n);return t?t.undirected.hasOwnProperty(e):!1}throw new j(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(n,e){if(arguments.length===1){let t=""+n;return this._edges.has(t)}else if(arguments.length===2){n=""+n,e=""+e;let t=this._nodes.get(n);return t?typeof t.out<"u"&&t.out.hasOwnProperty(e)||typeof t.undirected<"u"&&t.undirected.hasOwnProperty(e):!1}throw new j(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(n,e){if(this.type==="undirected")return;if(n=""+n,e=""+e,this.multi)throw new Y("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");let t=this._nodes.get(n);if(!t)throw new W(`Graph.directedEdge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(e))throw new W(`Graph.directedEdge: could not find the "${e}" target node in the graph.`);let r=t.out&&t.out[e]||void 0;if(r)return r.key}undirectedEdge(n,e){if(this.type==="directed")return;if(n=""+n,e=""+e,this.multi)throw new Y("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");let t=this._nodes.get(n);if(!t)throw new W(`Graph.undirectedEdge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(e))throw new W(`Graph.undirectedEdge: could not find the "${e}" target node in the graph.`);let r=t.undirected&&t.undirected[e]||void 0;if(r)return r.key}edge(n,e){if(this.multi)throw new Y("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");n=""+n,e=""+e;let t=this._nodes.get(n);if(!t)throw new W(`Graph.edge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(e))throw new W(`Graph.edge: could not find the "${e}" target node in the graph.`);let r=t.out&&t.out[e]||t.undirected&&t.undirected[e]||void 0;if(r)return r.key}areDirectedNeighbors(n,e){n=""+n,e=""+e;let t=this._nodes.get(n);if(!t)throw new W(`Graph.areDirectedNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:e in t.in||e in t.out}areOutNeighbors(n,e){n=""+n,e=""+e;let t=this._nodes.get(n);if(!t)throw new W(`Graph.areOutNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:e in t.out}areInNeighbors(n,e){n=""+n,e=""+e;let t=this._nodes.get(n);if(!t)throw new W(`Graph.areInNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:e in t.in}areUndirectedNeighbors(n,e){n=""+n,e=""+e;let t=this._nodes.get(n);if(!t)throw new W(`Graph.areUndirectedNeighbors: could not find the "${n}" node in the graph.`);return this.type==="directed"?!1:e in t.undirected}areNeighbors(n,e){n=""+n,e=""+e;let t=this._nodes.get(n);if(!t)throw new W(`Graph.areNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&(e in t.in||e in t.out)||this.type!=="directed"&&e in t.undirected}areInboundNeighbors(n,e){n=""+n,e=""+e;let t=this._nodes.get(n);if(!t)throw new W(`Graph.areInboundNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&e in t.in||this.type!=="directed"&&e in t.undirected}areOutboundNeighbors(n,e){n=""+n,e=""+e;let t=this._nodes.get(n);if(!t)throw new W(`Graph.areOutboundNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&e in t.out||this.type!=="directed"&&e in t.undirected}inDegree(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new W(`Graph.inDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:e.inDegree}outDegree(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new W(`Graph.outDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:e.outDegree}directedDegree(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new W(`Graph.directedDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:e.inDegree+e.outDegree}undirectedDegree(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new W(`Graph.undirectedDegree: could not find the "${n}" node in the graph.`);return this.type==="directed"?0:e.undirectedDegree}inboundDegree(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new W(`Graph.inboundDegree: could not find the "${n}" node in the graph.`);let t=0;return this.type!=="directed"&&(t+=e.undirectedDegree),this.type!=="undirected"&&(t+=e.inDegree),t}outboundDegree(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new W(`Graph.outboundDegree: could not find the "${n}" node in the graph.`);let t=0;return this.type!=="directed"&&(t+=e.undirectedDegree),this.type!=="undirected"&&(t+=e.outDegree),t}degree(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new W(`Graph.degree: could not find the "${n}" node in the graph.`);let t=0;return this.type!=="directed"&&(t+=e.undirectedDegree),this.type!=="undirected"&&(t+=e.inDegree+e.outDegree),t}inDegreeWithoutSelfLoops(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new W(`Graph.inDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:e.inDegree-e.directedLoops}outDegreeWithoutSelfLoops(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new W(`Graph.outDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:e.outDegree-e.directedLoops}directedDegreeWithoutSelfLoops(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new W(`Graph.directedDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:e.inDegree+e.outDegree-e.directedLoops*2}undirectedDegreeWithoutSelfLoops(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new W(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="directed"?0:e.undirectedDegree-e.undirectedLoops*2}inboundDegreeWithoutSelfLoops(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new W(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let t=0,r=0;return this.type!=="directed"&&(t+=e.undirectedDegree,r+=e.undirectedLoops*2),this.type!=="undirected"&&(t+=e.inDegree,r+=e.directedLoops),t-r}outboundDegreeWithoutSelfLoops(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new W(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let t=0,r=0;return this.type!=="directed"&&(t+=e.undirectedDegree,r+=e.undirectedLoops*2),this.type!=="undirected"&&(t+=e.outDegree,r+=e.directedLoops),t-r}degreeWithoutSelfLoops(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new W(`Graph.degreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let t=0,r=0;return this.type!=="directed"&&(t+=e.undirectedDegree,r+=e.undirectedLoops*2),this.type!=="undirected"&&(t+=e.inDegree+e.outDegree,r+=e.directedLoops*2),t-r}source(n){n=""+n;let e=this._edges.get(n);if(!e)throw new W(`Graph.source: could not find the "${n}" edge in the graph.`);return e.source.key}target(n){n=""+n;let e=this._edges.get(n);if(!e)throw new W(`Graph.target: could not find the "${n}" edge in the graph.`);return e.target.key}extremities(n){n=""+n;let e=this._edges.get(n);if(!e)throw new W(`Graph.extremities: could not find the "${n}" edge in the graph.`);return[e.source.key,e.target.key]}opposite(n,e){n=""+n,e=""+e;let t=this._edges.get(e);if(!t)throw new W(`Graph.opposite: could not find the "${e}" edge in the graph.`);let r=t.source.key,i=t.target.key;if(n===r)return i;if(n===i)return r;throw new W(`Graph.opposite: the "${n}" node is not attached to the "${e}" edge (${r}, ${i}).`)}hasExtremity(n,e){n=""+n,e=""+e;let t=this._edges.get(n);if(!t)throw new W(`Graph.hasExtremity: could not find the "${n}" edge in the graph.`);return t.source.key===e||t.target.key===e}isUndirected(n){n=""+n;let e=this._edges.get(n);if(!e)throw new W(`Graph.isUndirected: could not find the "${n}" edge in the graph.`);return e.undirected}isDirected(n){n=""+n;let e=this._edges.get(n);if(!e)throw new W(`Graph.isDirected: could not find the "${n}" edge in the graph.`);return!e.undirected}isSelfLoop(n){n=""+n;let e=this._edges.get(n);if(!e)throw new W(`Graph.isSelfLoop: could not find the "${n}" edge in the graph.`);return e.source===e.target}addNode(n,e){return Sc(this,n,e).key}mergeNode(n,e){if(e&&!Ae(e))throw new j(`Graph.mergeNode: invalid attributes. Expecting an object but got "${e}"`);n=""+n,e=e||{};let t=this._nodes.get(n);return t?(e&&(xe(t.attributes,e),this.emit("nodeAttributesUpdated",{type:"merge",key:n,attributes:t.attributes,data:e})),[n,!1]):(t=new this.NodeDataClass(n,e),this._nodes.set(n,t),this.emit("nodeAdded",{key:n,attributes:e}),[n,!0])}updateNode(n,e){if(e&&typeof e!="function")throw new j(`Graph.updateNode: invalid updater function. Expecting a function but got "${e}"`);n=""+n;let t=this._nodes.get(n);if(t){if(e){let i=t.attributes;t.attributes=e(i),this.emit("nodeAttributesUpdated",{type:"replace",key:n,attributes:t.attributes})}return[n,!1]}let r=e?e({}):{};return t=new this.NodeDataClass(n,r),this._nodes.set(n,t),this.emit("nodeAdded",{key:n,attributes:r}),[n,!0]}dropNode(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new W(`Graph.dropNode: could not find the "${n}" node in the graph.`);let t;if(this.type!=="undirected"){for(let r in e.out){t=e.out[r];do rn(this,t),t=t.next;while(t)}for(let r in e.in){t=e.in[r];do rn(this,t),t=t.next;while(t)}}if(this.type!=="directed")for(let r in e.undirected){t=e.undirected[r];do rn(this,t),t=t.next;while(t)}this._nodes.delete(n),this.emit("nodeDropped",{key:n,attributes:e.attributes})}dropEdge(n){let e;if(arguments.length>1){let t=""+arguments[0],r=""+arguments[1];if(e=Xe(this,t,r,this.type),!e)throw new W(`Graph.dropEdge: could not find the "${t}" -> "${r}" edge in the graph.`)}else if(n=""+n,e=this._edges.get(n),!e)throw new W(`Graph.dropEdge: could not find the "${n}" edge in the graph.`);return rn(this,e),this}dropDirectedEdge(n,e){if(arguments.length<2)throw new Y("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new Y("Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");n=""+n,e=""+e;let t=Xe(this,n,e,"directed");if(!t)throw new W(`Graph.dropDirectedEdge: could not find a "${n}" -> "${e}" edge in the graph.`);return rn(this,t),this}dropUndirectedEdge(n,e){if(arguments.length<2)throw new Y("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new Y("Graph.dropUndirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");let t=Xe(this,n,e,"undirected");if(!t)throw new W(`Graph.dropUndirectedEdge: could not find a "${n}" -> "${e}" edge in the graph.`);return rn(this,t),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.emit("cleared")}clearEdges(){let n=this._nodes.values(),e;for(;e=n.next(),e.done!==!0;)e.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(n){return this._attributes[n]}getAttributes(){return this._attributes}hasAttribute(n){return this._attributes.hasOwnProperty(n)}setAttribute(n,e){return this._attributes[n]=e,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:n}),this}updateAttribute(n,e){if(typeof e!="function")throw new j("Graph.updateAttribute: updater should be a function.");let t=this._attributes[n];return this._attributes[n]=e(t),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:n}),this}removeAttribute(n){return delete this._attributes[n],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:n}),this}replaceAttributes(n){if(!Ae(n))throw new j("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=n,this.emit("attributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(n){if(!Ae(n))throw new j("Graph.mergeAttributes: provided attributes are not a plain object.");return xe(this._attributes,n),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,data:n}),this}updateAttributes(n){if(typeof n!="function")throw new j("Graph.updateAttributes: provided updater is not a function.");return this._attributes=n(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(n,e){if(typeof n!="function")throw new j("Graph.updateEachNodeAttributes: expecting an updater function.");if(e&&!ji(e))throw new j("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let t=this._nodes.values(),r,i;for(;r=t.next(),r.done!==!0;)i=r.value,i.attributes=n(i.key,i.attributes);this.emit("eachNodeAttributesUpdated",{hints:e||null})}updateEachEdgeAttributes(n,e){if(typeof n!="function")throw new j("Graph.updateEachEdgeAttributes: expecting an updater function.");if(e&&!ji(e))throw new j("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let t=this._edges.values(),r,i,o,s;for(;r=t.next(),r.done!==!0;)i=r.value,o=i.source,s=i.target,i.attributes=n(i.key,i.attributes,o.key,s.key,o.attributes,s.attributes,i.undirected);this.emit("eachEdgeAttributesUpdated",{hints:e||null})}forEachAdjacencyEntry(n){if(typeof n!="function")throw new j("Graph.forEachAdjacencyEntry: expecting a callback.");ca(!1,!1,!1,this,n)}forEachAdjacencyEntryWithOrphans(n){if(typeof n!="function")throw new j("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");ca(!1,!1,!0,this,n)}forEachAssymetricAdjacencyEntry(n){if(typeof n!="function")throw new j("Graph.forEachAssymetricAdjacencyEntry: expecting a callback.");ca(!1,!0,!1,this,n)}forEachAssymetricAdjacencyEntryWithOrphans(n){if(typeof n!="function")throw new j("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");ca(!1,!0,!0,this,n)}nodes(){return Array.from(this._nodes.keys())}forEachNode(n){if(typeof n!="function")throw new j("Graph.forEachNode: expecting a callback.");let e=this._nodes.values(),t,r;for(;t=e.next(),t.done!==!0;)r=t.value,n(r.key,r.attributes)}findNode(n){if(typeof n!="function")throw new j("Graph.findNode: expecting a callback.");let e=this._nodes.values(),t,r;for(;t=e.next(),t.done!==!0;)if(r=t.value,n(r.key,r.attributes))return r.key}mapNodes(n){if(typeof n!="function")throw new j("Graph.mapNode: expecting a callback.");let e=this._nodes.values(),t,r,i=new Array(this.order),o=0;for(;t=e.next(),t.done!==!0;)r=t.value,i[o++]=n(r.key,r.attributes);return i}someNode(n){if(typeof n!="function")throw new j("Graph.someNode: expecting a callback.");let e=this._nodes.values(),t,r;for(;t=e.next(),t.done!==!0;)if(r=t.value,n(r.key,r.attributes))return!0;return!1}everyNode(n){if(typeof n!="function")throw new j("Graph.everyNode: expecting a callback.");let e=this._nodes.values(),t,r;for(;t=e.next(),t.done!==!0;)if(r=t.value,!n(r.key,r.attributes))return!1;return!0}filterNodes(n){if(typeof n!="function")throw new j("Graph.filterNodes: expecting a callback.");let e=this._nodes.values(),t,r,i=[];for(;t=e.next(),t.done!==!0;)r=t.value,n(r.key,r.attributes)&&i.push(r.key);return i}reduceNodes(n,e){if(typeof n!="function")throw new j("Graph.reduceNodes: expecting a callback.");if(arguments.length<2)throw new j("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let t=e,r=this._nodes.values(),i,o;for(;i=r.next(),i.done!==!0;)o=i.value,t=n(t,o.key,o.attributes);return t}nodeEntries(){let n=this._nodes.values();return{[Symbol.iterator](){return this},next(){let e=n.next();if(e.done)return e;let t=e.value;return{value:{node:t.key,attributes:t.attributes},done:!1}}}}export(){let n=new Array(this._nodes.size),e=0;this._nodes.forEach((r,i)=>{n[e++]=vc(i,r)});let t=new Array(this._edges.size);return e=0,this._edges.forEach((r,i)=>{t[e++]=mc(this.type,i,r)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.allowSelfLoops},attributes:this.getAttributes(),nodes:n,edges:t}}import(n,e=!1){if(n instanceof a)return n.forEachNode((l,d)=>{e?this.mergeNode(l,d):this.addNode(l,d)}),n.forEachEdge((l,d,c,u,f,g,h)=>{e?h?this.mergeUndirectedEdgeWithKey(l,c,u,d):this.mergeDirectedEdgeWithKey(l,c,u,d):h?this.addUndirectedEdgeWithKey(l,c,u,d):this.addDirectedEdgeWithKey(l,c,u,d)}),this;if(!Ae(n))throw new j("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(n.attributes){if(!Ae(n.attributes))throw new j("Graph.import: invalid attributes. Expecting a plain object.");e?this.mergeAttributes(n.attributes):this.replaceAttributes(n.attributes)}let t,r,i,o,s;if(n.nodes){if(i=n.nodes,!Array.isArray(i))throw new j("Graph.import: invalid nodes. Expecting an array.");for(t=0,r=i.length;t<r;t++){o=i[t],bc(o);let{key:l,attributes:d}=o;e?this.mergeNode(l,d):this.addNode(l,d)}}if(n.edges){let l=!1;if(this.type==="undirected"&&(l=!0),i=n.edges,!Array.isArray(i))throw new j("Graph.import: invalid edges. Expecting an array.");for(t=0,r=i.length;t<r;t++){s=i[t],yc(s);let{source:d,target:c,attributes:u,undirected:f=l}=s,g;"key"in s?(g=e?f?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:f?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,g.call(this,s.key,d,c,u)):(g=e?f?this.mergeUndirectedEdge:this.mergeDirectedEdge:f?this.addUndirectedEdge:this.addDirectedEdge,g.call(this,d,c,u))}}return this}nullCopy(n){let e=new a(xe({},this._options,n));return e.replaceAttributes(xe({},this.getAttributes())),e}emptyCopy(n){let e=this.nullCopy(n);return this._nodes.forEach((t,r)=>{let i=xe({},t.attributes);t=new e.NodeDataClass(r,i),e._nodes.set(r,t)}),e}copy(n){if(n=n||{},typeof n.type=="string"&&n.type!==this.type&&n.type!=="mixed")throw new Y(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${n.type}" because this would mean losing information about the current graph.`);if(typeof n.multi=="boolean"&&n.multi!==this.multi&&n.multi!==!0)throw new Y("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof n.allowSelfLoops=="boolean"&&n.allowSelfLoops!==this.allowSelfLoops&&n.allowSelfLoops!==!0)throw new Y("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that does not because this would mean losing information about the current graph.");let e=this.emptyCopy(n),t=this._edges.values(),r,i;for(;r=t.next(),r.done!==!0;)i=r.value,ro(e,"copy",!1,i.undirected,i.key,i.source.key,i.target.key,xe({},i.attributes));return e}toJSON(){return this.export()}toString(){return"[object Graph]"}inspect(){let n={};this._nodes.forEach((i,o)=>{n[o]=i.attributes});let e={},t={};this._edges.forEach((i,o)=>{let s=i.undirected?"--":"->",l="",d=i.source.key,c=i.target.key,u;i.undirected&&d>c&&(u=d,d=c,c=u);let f=`(${d})${s}(${c})`;o.startsWith("geid_")?this.multi&&(typeof t[f]>"u"?t[f]=0:t[f]++,l+=`${t[f]}. `):l+=`[${o}]: `,l+=f,e[l]=i.attributes});let r={};for(let i in this)this.hasOwnProperty(i)&&!Vi.has(i)&&typeof this[i]!="function"&&typeof i!="symbol"&&(r[i]=this[i]);return r.attributes=this._attributes,r.nodes=n,r.edges=e,Ve(r,"constructor",this.constructor),r}};typeof Symbol<"u"&&(ce.prototype[Symbol.for("nodejs.util.inspect.custom")]=ce.prototype.inspect);Tc.forEach(a=>{["add","merge","update"].forEach(n=>{let e=a.name(n),t=n==="add"?ro:wc;a.generateKey?ce.prototype[e]=function(r,i,o){return t(this,e,!0,(a.type||this.type)==="undirected",null,r,i,o,n==="update")}:ce.prototype[e]=function(r,i,o,s){return t(this,e,!1,(a.type||this.type)==="undirected",r,i,o,s,n==="update")}})});Id(ce);qd(ce);sc(ce);pc(ce);var ua=class extends ce{constructor(n){let e=xe({type:"directed"},n);if("multi"in e&&e.multi!==!1)throw new j("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(e.type!=="directed")throw new j('DirectedGraph.from: inconsistent "'+e.type+'" type in given options!');super(e)}},ha=class extends ce{constructor(n){let e=xe({type:"undirected"},n);if("multi"in e&&e.multi!==!1)throw new j("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(e.type!=="undirected")throw new j('UndirectedGraph.from: inconsistent "'+e.type+'" type in given options!');super(e)}},fa=class extends ce{constructor(n){let e=xe({multi:!0},n);if("multi"in e&&e.multi!==!0)throw new j("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(e)}},ga=class extends ce{constructor(n){let e=xe({type:"directed",multi:!0},n);if("multi"in e&&e.multi!==!0)throw new j("MultiDirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(e.type!=="directed")throw new j('MultiDirectedGraph.from: inconsistent "'+e.type+'" type in given options!');super(e)}},pa=class extends ce{constructor(n){let e=xe({type:"undirected",multi:!0},n);if("multi"in e&&e.multi!==!0)throw new j("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(e.type!=="undirected")throw new j('MultiUndirectedGraph.from: inconsistent "'+e.type+'" type in given options!');super(e)}};function ln(a){a.from=function(n,e){let t=xe({},n.options,e),r=new a(t);return r.import(n),r}}ln(ce);ln(ua);ln(ha);ln(fa);ln(ga);ln(pa);ce.Graph=ce;ce.DirectedGraph=ua;ce.UndirectedGraph=ha;ce.MultiGraph=fa;ce.MultiDirectedGraph=ga;ce.MultiUndirectedGraph=pa;ce.InvalidArgumentsGraphError=j;ce.NotFoundGraphError=W;ce.UsageGraphError=Y;var ui=yt(xo(),1);function Ta(a,n){(n==null||n>a.length)&&(n=a.length);for(var e=0,t=Array(n);e<n;e++)t[e]=a[e];return t}function Ea(a,n){if(a){if(typeof a=="string")return Ta(a,n);var e={}.toString.call(a).slice(8,-1);return e==="Object"&&a.constructor&&(e=a.constructor.name),e==="Map"||e==="Set"?Array.from(a):e==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)?Ta(a,n):void 0}}function zc(a){if(Array.isArray(a))return a}function Mc(a,n){var e=a==null?null:typeof Symbol<"u"&&a[Symbol.iterator]||a["@@iterator"];if(e!=null){var t,r,i,o,s=[],l=!0,d=!1;try{if(i=(e=e.call(a)).next,n===0){if(Object(e)!==e)return;l=!1}else for(;!(l=(t=i.call(e)).done)&&(s.push(t.value),s.length!==n);l=!0);}catch(c){d=!0,r=c}finally{try{if(!l&&e.return!=null&&(o=e.return(),Object(o)!==o))return}finally{if(d)throw r}}return s}}function $c(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ae(a,n){return zc(a)||Mc(a,n)||Ea(a,n)||$c()}function $(a,n){var e=typeof Symbol<"u"&&a[Symbol.iterator]||a["@@iterator"];if(!e){if(Array.isArray(a)||(e=Ea(a))||n&&a&&typeof a.length=="number"){e&&(a=e);var t=0,r=function(){};return{s:r,n:function(){return t>=a.length?{done:!0}:{done:!1,value:a[t++]}},e:function(l){throw l},f:r}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,o=!0,s=!1;return{s:function(){e=e.call(a)},n:function(){var l=e.next();return o=l.done,l},e:function(l){s=!0,i=l},f:function(){try{o||e.return==null||e.return()}finally{if(s)throw i}}}}function Ke(){return Float32Array.of(1,0,0,0,1,0,0,0,1)}function xa(a,n,e){return a[0]=n,a[4]=typeof e=="number"?e:n,a}function _o(a,n){var e=Math.sin(n),t=Math.cos(n);return a[0]=t,a[1]=e,a[3]=-e,a[4]=t,a}function To(a,n,e){return a[6]=n,a[7]=e,a}function Rt(a,n){var e=a[0],t=a[1],r=a[2],i=a[3],o=a[4],s=a[5],l=a[6],d=a[7],c=a[8],u=n[0],f=n[1],g=n[2],h=n[3],p=n[4],v=n[5],m=n[6],b=n[7],y=n[8];return a[0]=u*e+f*i+g*l,a[1]=u*t+f*o+g*d,a[2]=u*r+f*s+g*c,a[3]=h*e+p*i+v*l,a[4]=h*t+p*o+v*d,a[5]=h*r+p*s+v*c,a[6]=m*e+b*i+y*l,a[7]=m*t+b*o+y*d,a[8]=m*r+b*s+y*c,a}function Tr(a,n){var e=Math.cos(n),t=Math.sin(n);return{x:e*a.x+t*a.y,y:-t*a.x+e*a.y}}function cn(a,n){var e=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,t=a[0],r=a[1],i=a[3],o=a[4],s=a[6],l=a[7],d=n.x,c=n.y;return{x:d*t+c*i+s*e,y:d*r+c*o+l*e}}function Oc(a,n){var e=a.height/a.width,t=n.height/n.width;return e<1&&t>1||e>1&&t<1?1:Math.min(Math.max(t,1/t),Math.max(1/e,e))}function Dt(a,n,e,t,r){var i=a.angle,o=a.ratio,s=a.x,l=a.y,d=n.width,c=n.height,u=Ke(),f=Math.min(d,c)-2*t,g=Oc(n,e);return r?(Rt(u,To(Ke(),s,l)),Rt(u,xa(Ke(),o)),Rt(u,_o(Ke(),i)),Rt(u,xa(Ke(),d/f/2/g,c/f/2/g))):(Rt(u,xa(Ke(),2*(f/d)*g,2*(f/c)*g)),Rt(u,_o(Ke(),-i)),Rt(u,xa(Ke(),1/o)),Rt(u,To(Ke(),-s,-l))),u}function Eo(a,n,e){var t=cn(a,{x:Math.cos(n.angle),y:Math.sin(n.angle)},0),r=t.x,i=t.y;return 1/Math.sqrt(Math.pow(r,2)+Math.pow(i,2))/e.width}function Er(a,n,e,t,r){var i=Math.floor(n/r*t),o=Math.floor(a.drawingBufferHeight/r-e/r*t);return[i,o]}var Mn={black:"#000000",silver:"#C0C0C0",gray:"#808080",grey:"#808080",white:"#FFFFFF",maroon:"#800000",red:"#FF0000",purple:"#800080",fuchsia:"#FF00FF",green:"#008000",lime:"#00FF00",olive:"#808000",yellow:"#FFFF00",navy:"#000080",blue:"#0000FF",teal:"#008080",aqua:"#00FFFF",darkblue:"#00008B",mediumblue:"#0000CD",darkgreen:"#006400",darkcyan:"#008B8B",deepskyblue:"#00BFFF",darkturquoise:"#00CED1",mediumspringgreen:"#00FA9A",springgreen:"#00FF7F",cyan:"#00FFFF",midnightblue:"#191970",dodgerblue:"#1E90FF",lightseagreen:"#20B2AA",forestgreen:"#228B22",seagreen:"#2E8B57",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",limegreen:"#32CD32",mediumseagreen:"#3CB371",turquoise:"#40E0D0",royalblue:"#4169E1",steelblue:"#4682B4",darkslateblue:"#483D8B",mediumturquoise:"#48D1CC",indigo:"#4B0082",darkolivegreen:"#556B2F",cadetblue:"#5F9EA0",cornflowerblue:"#6495ED",rebeccapurple:"#663399",mediumaquamarine:"#66CDAA",dimgray:"#696969",dimgrey:"#696969",slateblue:"#6A5ACD",olivedrab:"#6B8E23",slategray:"#708090",slategrey:"#708090",lightslategray:"#778899",lightslategrey:"#778899",mediumslateblue:"#7B68EE",lawngreen:"#7CFC00",chartreuse:"#7FFF00",aquamarine:"#7FFFD4",skyblue:"#87CEEB",lightskyblue:"#87CEFA",blueviolet:"#8A2BE2",darkred:"#8B0000",darkmagenta:"#8B008B",saddlebrown:"#8B4513",darkseagreen:"#8FBC8F",lightgreen:"#90EE90",mediumpurple:"#9370DB",darkviolet:"#9400D3",palegreen:"#98FB98",darkorchid:"#9932CC",yellowgreen:"#9ACD32",sienna:"#A0522D",brown:"#A52A2A",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",lightblue:"#ADD8E6",greenyellow:"#ADFF2F",paleturquoise:"#AFEEEE",lightsteelblue:"#B0C4DE",powderblue:"#B0E0E6",firebrick:"#B22222",darkgoldenrod:"#B8860B",mediumorchid:"#BA55D3",rosybrown:"#BC8F8F",darkkhaki:"#BDB76B",mediumvioletred:"#C71585",indianred:"#CD5C5C",peru:"#CD853F",chocolate:"#D2691E",tan:"#D2B48C",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",thistle:"#D8BFD8",orchid:"#DA70D6",goldenrod:"#DAA520",palevioletred:"#DB7093",crimson:"#DC143C",gainsboro:"#DCDCDC",plum:"#DDA0DD",burlywood:"#DEB887",lightcyan:"#E0FFFF",lavender:"#E6E6FA",darksalmon:"#E9967A",violet:"#EE82EE",palegoldenrod:"#EEE8AA",lightcoral:"#F08080",khaki:"#F0E68C",aliceblue:"#F0F8FF",honeydew:"#F0FFF0",azure:"#F0FFFF",sandybrown:"#F4A460",wheat:"#F5DEB3",beige:"#F5F5DC",whitesmoke:"#F5F5F5",mintcream:"#F5FFFA",ghostwhite:"#F8F8FF",salmon:"#FA8072",antiquewhite:"#FAEBD7",linen:"#FAF0E6",lightgoldenrodyellow:"#FAFAD2",oldlace:"#FDF5E6",magenta:"#FF00FF",deeppink:"#FF1493",orangered:"#FF4500",tomato:"#FF6347",hotpink:"#FF69B4",coral:"#FF7F50",darkorange:"#FF8C00",lightsalmon:"#FFA07A",orange:"#FFA500",lightpink:"#FFB6C1",pink:"#FFC0CB",gold:"#FFD700",peachpuff:"#FFDAB9",navajowhite:"#FFDEAD",moccasin:"#FFE4B5",bisque:"#FFE4C4",mistyrose:"#FFE4E1",blanchedalmond:"#FFEBCD",papayawhip:"#FFEFD5",lavenderblush:"#FFF0F5",seashell:"#FFF5EE",cornsilk:"#FFF8DC",lemonchiffon:"#FFFACD",floralwhite:"#FFFAF0",snow:"#FFFAFA",lightyellow:"#FFFFE0",ivory:"#FFFFF0"},So=new Int8Array(4),_a=new Int32Array(So.buffer,0,1),wo=new Float32Array(So.buffer,0,1),Bc=/^\s*rgba?\s*\(/,Wc=/^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;function Sa(a){var n=0,e=0,t=0,r=1,i=a.toLowerCase();if(i==="transparent")return{r:0,g:0,b:0,a:0};if(i in Mn)return Sa(Mn[i]);if(a[0]==="#")a.length===4?(n=parseInt(a.charAt(1)+a.charAt(1),16),e=parseInt(a.charAt(2)+a.charAt(2),16),t=parseInt(a.charAt(3)+a.charAt(3),16)):(n=parseInt(a.charAt(1)+a.charAt(2),16),e=parseInt(a.charAt(3)+a.charAt(4),16),t=parseInt(a.charAt(5)+a.charAt(6),16)),a.length===9&&(r=parseInt(a.charAt(7)+a.charAt(8),16)/255);else if(Bc.test(a)){var o=a.match(Wc);o&&(n=+o[1],e=+o[2],t=+o[3],o[4]&&(r=+o[4]))}return{r:n,g:e,b:t,a:r}}function Ao(a){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,e=Sa(a),t=e.r,r=e.g,i=e.b,o=e.a;return n?[t/255*o,r/255*o,i/255*o,o]:[t/255,r/255,i/255,o]}var dn={};for(zn in Mn)dn[zn]=Ze(Mn[zn]),dn[Mn[zn]]=dn[zn];var zn;function Uc(a,n,e,t,r){return _a[0]=t<<24|e<<16|n<<8|a,r&&(_a[0]=_a[0]&4278190079),wo[0]}function Ze(a){if(a=a.toLowerCase(),typeof dn[a]<"u")return dn[a];var n=Sa(a),e=n.r,t=n.g,r=n.b,i=n.a;i=i*255|0;var o=Uc(e,t,r,i,!0);return dn[a]=o,o}function kt(a,n){wo[0]=Ze(a);var e=_a[0];n&&(e=e|16777216);var t=e&255,r=e>>8&255,i=e>>16&255,o=e>>24&255;return[t,r,i,o]}function un(a){var n=a>>>8&255,e=a>>>16&255,t=a>>>24&255,r=a&255;return(r<<24|t<<16|e<<8|n)>>>0}function Sr(a,n,e,t){return(e<<24|n<<16|a<<8|t)>>>0}function Ro(a,n,e,t,r,i){var o=Er(a,e,t,r,i),s=ae(o,2),l=s[0],d=s[1],c=new Uint8Array(4);a.bindFramebuffer(a.FRAMEBUFFER,n),a.readPixels(l,d,1,1,a.RGBA,a.UNSIGNED_BYTE,c);var u=ae(c,4),f=u[0],g=u[1],h=u[2],p=u[3];return[f,g,h,p]}function Do(a){var n=Sa(a),e=n.r,t=n.g,r=n.b,i=n.a,o=(e/255).toFixed(6),s=(t/255).toFixed(6),l=(r/255).toFixed(6),d=i.toFixed(6);return"vec4(".concat(o,", ").concat(s,", ").concat(l,", ").concat(d,")")}function Hc(a,n){if(typeof a!="object"||!a)return a;var e=a[Symbol.toPrimitive];if(e!==void 0){var t=e.call(a,n||"default");if(typeof t!="object")return t;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(a)}function Co(a){var n=Hc(a,"string");return typeof n=="symbol"?n:n+""}function D(a,n,e){return(n=Co(n))in a?Object.defineProperty(a,n,{value:e,enumerable:!0,configurable:!0,writable:!0}):a[n]=e,a}function ko(a,n){var e=Object.keys(a);if(Object.getOwnPropertySymbols){var t=Object.getOwnPropertySymbols(a);n&&(t=t.filter(function(r){return Object.getOwnPropertyDescriptor(a,r).enumerable})),e.push.apply(e,t)}return e}function O(a){for(var n=1;n<arguments.length;n++){var e=arguments[n]!=null?arguments[n]:{};n%2?ko(Object(e),!0).forEach(function(t){D(a,t,e[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(a,Object.getOwnPropertyDescriptors(e)):ko(Object(e)).forEach(function(t){Object.defineProperty(a,t,Object.getOwnPropertyDescriptor(e,t))})}return a}function Q(a,n){if(!(a instanceof n))throw new TypeError("Cannot call a class as a function")}function Lo(a,n){for(var e=0;e<n.length;e++){var t=n[e];t.enumerable=t.enumerable||!1,t.configurable=!0,"value"in t&&(t.writable=!0),Object.defineProperty(a,Co(t.key),t)}}function J(a,n,e){return n&&Lo(a.prototype,n),e&&Lo(a,e),Object.defineProperty(a,"prototype",{writable:!1}),a}function Ut(a){return Ut=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(n){return n.__proto__||Object.getPrototypeOf(n)},Ut(a)}function Po(){try{var a=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Po=function(){return!!a})()}function qc(a){if(a===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return a}function jc(a,n){if(n&&(typeof n=="object"||typeof n=="function"))return n;if(n!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return qc(a)}function fe(a,n,e){return n=Ut(n),jc(a,Po()?Reflect.construct(n,e||[],Ut(a).constructor):n.apply(a,e))}function wr(a,n){return wr=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e},wr(a,n)}function ge(a,n){if(typeof n!="function"&&n!==null)throw new TypeError("Super expression must either be null or a function");a.prototype=Object.create(n&&n.prototype,{constructor:{value:a,writable:!0,configurable:!0}}),Object.defineProperty(a,"prototype",{writable:!1}),n&&wr(a,n)}function Vc(a){if(Array.isArray(a))return Ta(a)}function Xc(a){if(typeof Symbol<"u"&&a[Symbol.iterator]!=null||a["@@iterator"]!=null)return Array.from(a)}function Yc(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function X(a){return Vc(a)||Xc(a)||Ea(a)||Yc()}function te(a){"@babel/helpers - typeof";return te=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},te(a)}function at(a){return te(a)==="object"&&a!==null&&"attribute"in a}function $n(){var a=`
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;return{name:"circle",glsl:a,uniforms:[]}}function On(a){var n,e=WebGL2RenderingContext,t=e.UNSIGNED_BYTE,r=(n=a?.color)!==null&&n!==void 0?n:{attribute:"color"};if(!at(r)){var i=r,o=`
vec4 layer_fill() {
  return `.concat(Do(i),`;
}
`);return{name:"fill",uniforms:[],attributes:[],glsl:o}}var s=r.attribute,l=`
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;return{name:"fill",uniforms:[],attributes:[{name:"fillColor",size:4,type:t,normalized:!0,source:s}],glsl:l}}function Ar(a,n){if(typeof a=="string"){var e=Ao(a).map(function(d){return d.toFixed(6)}),t=ae(e,4),r=t[0],i=t[1],o=t[2],s=t[3];return{glsl:"vec4(".concat(r,", ").concat(i,", ").concat(o,", ").concat(s,")"),attributes:[],needsNodeColors:!1}}if("node"in a&&a.node)return{glsl:a.node==="source"?"v_sourceColor":"v_targetColor",attributes:[],needsNodeColors:!0};var l=a;return{glsl:"v_".concat(n),attributes:[{name:"a_".concat(n),size:4,type:WebGL2RenderingContext.UNSIGNED_BYTE,normalized:!0,source:l.attribute,defaultValue:l.default}],needsNodeColors:!1}}function Lt(a){var n=a?.color;if(n===void 0){var e=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return v_color;
}
`;return{name:"plain",glsl:e,uniforms:[],attributes:[]}}var t=Ar(n,"plainColor"),r=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return `.concat(t.glsl,`;
}
`);return{name:"plain",glsl:r,uniforms:[],attributes:t.attributes,needsNodeColors:t.needsNodeColors}}function Rr(){var a=`
// Position at parameter t \u2208 [0, 1]
vec2 path_straight_position(float t, vec2 source, vec2 target) {
  return mix(source, target, t);
}

// Total length of the path (analytical - more efficient than sampling)
float path_straight_length(vec2 source, vec2 target) {
  return length(target - source);
}
`;return{name:"straight",segments:1,minBodyLengthRatio:0,linearParameterization:!0,glsl:a,uniforms:[],attributes:[]}}function Dr(a){var n=a??{},e=n.segments,t=e===void 0?32:e,r=`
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
`;return{name:"loop",segments:t,glsl:r,needsNodeSize:!0,uniforms:[],attributes:[{name:"loopRadius",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopAngle",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopSpread",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopFixedOrientation",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{loopRadius:{type:"number",default:4},loopAngle:{type:"number",default:Math.PI/4},loopSpread:{type:"number",default:80*Math.PI/180},loopFixedOrientation:{type:"number",default:0}},spread:{variable:"loopRadius",compute:function(o){return o+4}}}}var Mo=yt(an());function Fo(a){return te(a)==="object"&&"glsl"in a&&!("attributes"in a)}function Io(a){return te(a)==="object"&&"glsl"in a&&!("attributes"in a)}var Bn={shapes:[$n()],variables:{},layers:[On()],label:{},backdrop:{},labelAttachments:{}},hn={paths:[Rr(),Dr()],extremities:[],variables:{},layers:[Lt()],defaultHead:"none",defaultTail:"none",label:{}},wa=["nodes","topNodes"],Aa=["edges","topEdges"],Ra=[].concat(Aa,wa),Go={nodes:Bn,edges:hn,depthLayers:X(Ra)};var Kc=function(n){return n},Zc=function(n){return n*n},Qc=function(n){return n*(2-n)},Jc=function(n){return(n*=2)<1?.5*n*n:-.5*(--n*(n-2)-1)},eu=function(n){return n*n*n},tu=function(n){return--n*n*n+1},nu=function(n){return(n*=2)<1?.5*n*n*n:.5*((n-=2)*n*n+2)},au=function(n){return n===0?0:Math.pow(2,10*(n-1))},ru=function(n){return n===1?1:1-Math.pow(2,-10*n)},iu=function(n){return n===0?0:n===1?1:n<.5?Math.pow(2,10*(2*n-1))/2:(2-Math.pow(2,-10*(2*n-1)))/2},kr={linear:Kc,quadraticIn:Zc,quadraticOut:Qc,quadraticInOut:Jc,cubicIn:eu,cubicOut:tu,cubicInOut:nu,exponentialIn:au,exponentialOut:ru,exponentialInOut:iu};function Da(a){return a?typeof a=="function"?a:kr[a]:kr.linear}function Cr(a){return te(a)==="object"&&a!==null&&"attribute"in a}function $o(a){return typeof a=="function"}function Oo(a){return te(a)==="object"&&a!==null&&"when"in a&&typeof a.when=="function"&&"then"in a}function Bo(a){return te(a)==="object"&&a!==null&&"whenState"in a&&"then"in a}function Wo(a){return te(a)==="object"&&a!==null&&"whenData"in a&&"then"in a}var ou={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,isDragged:!1},su={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,parallelIndex:0,parallelCount:1},lu={isIdle:!0,isPanning:!1,isZooming:!1,isDragging:!1,hasHovered:!1,hasHighlighted:!1};function Uo(a){return O(O({},ou),a)}function Ho(a){return O(O({},su),a)}function Pr(a){return O(O({},lu),a)}var du={x:{attribute:"x"},y:{attribute:"y"},size:{whenState:"isHovered",then:{attribute:"size",defaultValue:12},else:{attribute:"size",defaultValue:10}},color:{attribute:"color",defaultValue:"#666"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},labelVisibility:{whenState:"isHovered",then:"visible",else:"auto"},backdropVisibility:{whenState:"isHovered",then:"visible",else:"hidden"},backdropColor:"#ffffff",backdropShadowColor:"rgba(0, 0, 0, 0.5)",backdropShadowBlur:12,backdropPadding:6},cu={size:{attribute:"size",defaultValue:1},color:{attribute:"color",defaultValue:"#ccc"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"}};var Ct={nodes:O(O({},du),{},{depth:{whenState:"isHovered",then:"topNodes",else:"nodes"}}),edges:O(O({},cu),{},{depth:{whenState:["isHighlighted","isHovered"],then:"topEdges",else:"edges"}})};function uu(a){return"min"in a||"max"in a||"minValue"in a||"maxValue"in a||"easing"in a}function hu(a){return"dict"in a}function La(a,n){return typeof a=="string"?n[a]===!0:Array.isArray(a)?a.every(function(e){return n[e]===!0}):te(a)==="object"&&a!==null?Object.entries(a).every(function(e){var t=ae(e,2),r=t[0],i=t[1];return n[r]===i}):!1}function fu(a,n){var e=n[a.attribute];return e===void 0?a.defaultValue:e}function gu(a,n,e){var t,r,i,o,s=n[a.attribute];if(s===void 0)return a.defaultValue;var l=Number(s);if(isNaN(l))return a.defaultValue;if(a.min===void 0&&a.max===void 0)return l;var d=(t=a.minValue)!==null&&t!==void 0?t:l,c=(r=a.maxValue)!==null&&r!==void 0?r:l;if(c===d){var u;return(u=a.min)!==null&&u!==void 0?u:l}var f=(l-d)/(c-d);f=Math.max(0,Math.min(1,f));var g=Da(a.easing);f=g(f);var h=(i=a.min)!==null&&i!==void 0?i:0,p=(o=a.max)!==null&&o!==void 0?o:1;return h+f*(p-h)}function pu(a,n){var e=n[a.attribute];if(e===void 0)return a.defaultValue;var t=String(e);return t in a.dict?a.dict[t]:a.defaultValue}function vu(a,n,e){return hu(a)?pu(a,n):uu(a)?gu(a,n):fu(a,n)}function qo(a,n){return typeof a=="string"?!!n[a]:Array.isArray(a)?a.every(function(e){return!!n[e]}):te(a)==="object"&&a!==null?Object.entries(a).every(function(e){var t=ae(e,2),r=t[0],i=t[1];return n[r]===i}):!1}function ka(a,n,e,t,r,i){if(a==null)return i;if(te(a)!=="object"&&typeof a!="function")return a;if(Oo(a)){var o=a.when(n,e,t,r)?a.then:a.else;return o===void 0?i:ka(o,n,e,t,r,i)}if(Bo(a)){var s=La(a.whenState,e)?a.then:a.else;return s===void 0?i:ka(s,n,e,t,r,i)}if(Wo(a)){var l=qo(a.whenData,n)?a.then:a.else;return l===void 0?i:ka(l,n,e,t,r,i)}if($o(a)){var d=a(n,e,t,r);return d??i}if(Cr(a)){var c=vu(a,n);return c??i}return a}function rt(a){if(a==null)return"static";if(Oo(a))return"graph-state";if(Bo(a)){var n=rt(a.then),e=a.else!==void 0?rt(a.else):"static";return Qe("item-state",Qe(n,e))}if(Wo(a)){var t=rt(a.then),r=a.else!==void 0?rt(a.else):"static";return Qe(t,r)}return $o(a)?"graph-state":(Cr(a),"static")}function Qe(a,n){return a==="graph-state"||n==="graph-state"?"graph-state":a==="item-state"||n==="item-state"?"item-state":"static"}function Fr(a){if(!a)return{dependency:"static",xAttribute:null,yAttribute:null};var n=Array.isArray(a)?a:[a],e="static",t=null,r=null,i=$(n),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if("matchData"in s&&"cases"in s)for(var l=s.cases,d=0,c=Object.values(l);d<c.length;d++)for(var u=c[d],f=0,g=Object.values(u);f<g.length;f++){var h=g[f];e=Qe(e,rt(h))}else if("matchState"in s&&"cases"in s){e=Qe(e,"item-state");for(var p=s.cases,v=0,m=Object.values(p);v<m.length;v++)for(var b=m[v],y=0,_=Object.values(b);y<_.length;y++){var x=_[y];e=Qe(e,rt(x))}}else if("when"in s&&"then"in s)e="graph-state";else if("whenState"in s){e=Qe(e,"item-state");var E=s.then;if(E&&te(E)==="object")for(var T=0,w=Object.values(E);T<w.length;T++){var S=w[T];e=Qe(e,rt(S))}var C=s.else;if(C&&te(C)==="object")for(var A=0,R=Object.values(C);A<R.length;A++){var L=R[A];e=Qe(e,rt(L))}}else if("whenData"in s){var k=s.then;if(k&&te(k)==="object")for(var F=0,z=Object.values(k);F<z.length;F++){var N=z[F];e=Qe(e,rt(N))}var I=s.else;if(I&&te(I)==="object")for(var G=0,M=Object.values(I);G<M.length;G++){var q=M[G];e=Qe(e,rt(q))}}else for(var H=0,K=Object.entries(s);H<K.length;H++){var V=ae(K[H],2),Z=V[0],et=V[1];if(!Gr.has(Z)&&(e=Qe(e,rt(et)),(Z==="x"||Z==="y")&&Cr(et))){var Fe=et.attribute;Z==="x"&&!t&&(t=Fe),Z==="y"&&!r&&(r=Fe)}}}}catch(ct){i.e(ct)}finally{i.f()}return{dependency:e,xAttribute:t,yAttribute:r}}var mt={size:10,color:"#666",opacity:1,shape:"circle",rotationAlignment:"viewport",labelRotationAlignment:"viewport",visibility:"visible",depth:"nodes",zIndex:0,label:"",labelColor:"#000",labelSize:12,labelFont:"sans-serif",labelVisibility:"auto",labelPosition:"right",labelAngle:0,labelDepth:"nodes",backdropVisibility:"hidden",backdropColor:"transparent",backdropShadowColor:"transparent",backdropShadowBlur:0,backdropPadding:0,backdropBorderColor:"transparent",backdropBorderWidth:0,backdropCornerRadius:0,backdropLabelPadding:-1,backdropArea:"both",labelAttachment:null,labelAttachmentPlacement:"below"},Ir={size:1,color:"#ccc",opacity:1,path:"straight",selfLoopPath:"loop",parallelSpread:.25,tail:"none",head:"none",visibility:"visible",depth:"edges",zIndex:0,label:"",labelColor:"#666",labelVisibility:"auto",labelDepth:"edges"},Gr=new Set(["when","whenState","whenData","then","else"]),No=Object.keys(mt),mu=Object.values(mt),zo=Object.keys(Ir),bu=Object.values(Ir);function fn(a,n,e,t,r,i,o){for(var s in n){var l;if(!Gr.has(s)){var d=(l=a[s])!==null&&l!==void 0?l:o[s];a[s]=ka(n[s],e,t,r,i,d)}}"depth"in n&&!("labelDepth"in n)&&(a.labelDepth=a.depth)}function jo(a,n,e,t,r,i,o){var s=$(n),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;if("matchData"in d&&"cases"in d){var c,u=String((c=e[d.matchData])!==null&&c!==void 0?c:""),f=d.cases;u in f&&fn(a,f[u],e,t,r,i,o)}else if("matchState"in d&&"cases"in d){var g,h=String((g=t[d.matchState])!==null&&g!==void 0?g:""),p=d.cases;h in p&&fn(a,p[h],e,t,r,i,o)}else if("when"in d&&"then"in d){var v=d.when;if(!v(e,t,r,i))continue;fn(a,d.then,e,t,r,i,o)}else if("whenState"in d&&"then"in d){if(!La(d.whenState,t))continue;fn(a,d.then,e,t,r,i,o)}else if("whenData"in d&&"then"in d){if(!qo(d.whenData,e))continue;fn(a,d.then,e,t,r,i,o)}else fn(a,d,e,t,r,i,o)}}catch(m){s.e(m)}finally{s.f()}}function Nr(a,n,e,t,r,i){for(var o=i||{},s=o,l=0,d=No.length;l<d;l++)s[No[l]]=mu[l];if(s.x=void 0,s.y=void 0,s.labelBackgroundColor=void 0,s.labelBackgroundPadding=void 0,s.labelCursor=void 0,!a){var c,u,f,g,h;return s.x=(c=n.x)!==null&&c!==void 0?c:0,s.y=(u=n.y)!==null&&u!==void 0?u:0,o.size=(f=n.size)!==null&&f!==void 0?f:10,o.color=(g=n.color)!==null&&g!==void 0?g:"#666",o.label=(h=n.label)!==null&&h!==void 0?h:"",o}var p=Array.isArray(a)?a:[a];return jo(s,p,n,e,t,r,mt),o}function zr(a,n,e,t,r,i){for(var o=i||{},s=o,l=0,d=zo.length;l<d;l++)s[zo[l]]=bu[l];if(!a){var c,u,f;return o.size=(c=n.size)!==null&&c!==void 0?c:1,o.color=(u=n.color)!==null&&u!==void 0?u:"#ccc",o.label=(f=n.label)!==null&&f!==void 0?f:"",o}var g=Array.isArray(a)?a:[a];return jo(s,g,n,e,t,r,Ir),typeof s.labelPosition=="number"&&(s.labelPosition=void 0),o}function yu(a,n,e){var t,r;if(a==null)return e;if(typeof a=="function")return(t=a(n))!==null&&t!==void 0?t:e;if(te(a)==="object"&&"when"in a){var i,o=a,s=o.when(n),l=s?o.then:o.else;return l===void 0?e:typeof l=="function"?(i=l(n))!==null&&i!==void 0?i:e:l??e}if(te(a)==="object"&&"whenState"in a){var d,c=a,u=La(c.whenState,n),f=u?c.then:c.else;return f===void 0?e:typeof f=="function"?(d=f(n))!==null&&d!==void 0?d:e:f??e}return(r=a)!==null&&r!==void 0?r:e}function Mr(a,n){var e={};if(!a)return e;var t=Array.isArray(a)?a:[a],r=$(t),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;if("when"in o&&"then"in o){var s=o.when(n),l=s?o.then:o.else;l&&te(l)==="object"&&Lr(e,l,n)}else if("whenState"in o&&"then"in o){var d=La(o.whenState,n),c=d?o.then:o.else;c&&te(c)==="object"&&Lr(e,c,n)}else Lr(e,o,n)}}catch(u){r.e(u)}finally{r.f()}return e}function Lr(a,n,e){for(var t=0,r=Object.entries(n);t<r.length;t++){var i=ae(r[t],2),o=i[0],s=i[1];Gr.has(o)||(a[o]=yu(s,e))}}var Ca=(function(a){function n(){var e;return Q(this,n),e=fe(this,n),e.rawEmitter=e,e}return ge(n,a),J(n)})(Mo.EventEmitter);var Vo=Go;function $r(a,n){var e=n.size;if(e!==0){var t=a.length;a.length+=e;var r=0;n.forEach(function(i){a[t+r]=i,r++})}}function Xo(a){a=a||{};for(var n=0,e=arguments.length<=1?0:arguments.length-1;n<e;n++){var t=n+1<1||arguments.length<=n+1?void 0:arguments[n+1];t&&Object.assign(a,t)}return a}function gn(a,n){for(var e in n)if(Object.prototype.hasOwnProperty.call(n,e)&&n[e]!==a[e])return!0;return!1}function Yo(a,n){var e=a,t=n;for(var r in e)if(Object.prototype.hasOwnProperty.call(e,r)&&e[r]!==t[r])return!1;for(var i in t)if(Object.prototype.hasOwnProperty.call(t,i)&&t[i]!==e[i])return!1;return!0}function Ht(a,n,e){e?a.add(n):a.delete(n)}var Ko=yt(ma());var Zo={easing:"quadraticInOut",duration:150};function Pt(a){return a.labelVisibility==="visible"&&a.visibility!=="hidden"}function Or(a){return a.backdropVisibility==="visible"&&a.visibility!=="hidden"}function Pa(a){return[a.rotationAlignment==="graph"?1:0,a.labelRotationAlignment==="graph"?1:0]}function Br(a,n,e){var t=a[n];if(t)for(var r=0;r<t.length;r++){var i=t[r];if(!(e<i.offset||e>=i.offset+i.count)){if(i.count===1)t.splice(r,1);else if(e===i.offset)i.offset++,i.count--;else if(e===i.offset+i.count-1)i.count--;else{var o=e+1,s=i.offset+i.count-o;i.count=e-i.offset,t.splice(r+1,0,{offset:o,count:s})}return}}}function Wr(a,n,e){if(!a[n]){a[n]=[{offset:e,count:1}];return}for(var t=a[n],r=t.length,i=0;i<t.length;i++)if(e<t[i].offset){r=i;break}var o=r>0?t[r-1]:null,s=r<t.length?t[r]:null,l=o&&o.offset+o.count===e,d=s&&e+1===s.offset;l&&d?(o.count+=1+s.count,t.splice(r,1)):l?o.count++:d?(s.offset--,s.count++):t.splice(r,0,{offset:e,count:1})}function Qo(a){if(!(0,Ko.default)(a))throw new Error("Sigma: invalid graph instance.")}function Fa(a){var n=ae(a.x,2),e=n[0],t=n[1],r=ae(a.y,2),i=r[0],o=r[1],s=Math.max(t-e,o-i),l=(t+e)/2,d=(o+i)/2;(s===0||Math.abs(s)===1/0||isNaN(s))&&(s=1),isNaN(l)&&(l=0),isNaN(d)&&(d=0);var c=function(f){return{x:.5+(f.x-l)/s,y:.5+(f.y-d)/s}};return c.applyTo=function(u){u.x=.5+(u.x-l)/s,u.y=.5+(u.y-d)/s},c.inverse=function(u){return{x:l+s*(u.x-.5),y:d+s*(u.y-.5)}},c.ratio=s,c}var Ia={hideEdgesOnMove:!1,hideLabelsOnMove:!1,renderLabels:!0,renderEdgeLabels:!1,edgeLabelAnchors:"nodeLabels",enableEdgeEvents:!1,nodeLabelEvents:!1,edgeLabelEvents:!1,pickingDownSizingRatio:2,nodePickingPadding:0,edgePickingPadding:4,labelPickingPadding:10,stagePadding:30,minEdgeThickness:1.7,antiAliasingFeather:1,antialiasEdges:!0,antialiasNodes:!0,dragTimeout:100,draggedEventsTolerance:3,inertiaDuration:200,inertiaRatio:3,zoomDuration:250,zoomingRatio:1.7,doubleClickTimeout:300,doubleClickZoomingRatio:2.2,doubleClickZoomingDuration:200,tapMoveTolerance:10,zoomToSizeRatioFunction:Math.sqrt,itemSizesReference:"positions",autoRescale:!0,autoRescaleContent:"positions",enableNodeDrag:!1,getDraggedNodes:function(n){return[n]},dragPositionToAttributes:null,labelDensity:1,labelGridCellSize:100,labelRenderedSizeThreshold:6,labelPixelSnapping:!0,minCameraRatio:null,maxCameraRatio:null,enableCameraZooming:!0,enableCameraPanning:!0,enableCameraRotation:!0,enableCameraMouseRotation:!0,cameraPanBoundaries:null,gestureTarget:"graph",sharedGestureWheelMessage:"Use Ctrl + scroll to zoom the graph",sharedGestureAppleWheelMessage:"Use \u2318 + scroll to zoom the graph",sharedGestureTouchMessage:"Use two fingers to move the graph",allowInvalidContainer:!1,DEBUG_displayPickingLayer:!1,DEBUG_logShaders:!1,DEBUG_logRenderStats:!1,DEBUG_gpuTimerQueries:!1};function Ga(a){if(typeof a.labelDensity!="number"||a.labelDensity<0)throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");var n=a.minCameraRatio,e=a.maxCameraRatio;if(typeof n=="number"&&typeof e=="number"&&e<n)throw new Error("Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.")}function Jo(a){return Xo({},Ia,a)}var xu=new Set(["italic","oblique"]),_u=new Set(["bold","bolder","lighter"]);function Na(a){for(var n="normal",e="normal",t=a.trim(),r=t.split(/\s+/),i=0,o=0;o<r.length;o++){var s=r[o].toLowerCase();if(xu.has(s))e=s,i=o+1;else if(_u.has(s)||/^\d{3}$/.test(s))n=s,i=o+1;else if(s==="normal")i=o+1;else break}var l=r.slice(i).join(" ");return{family:l||t,weight:n,style:e}}function pn(a,n,e){var t=document.createElement(a);if(n)for(var r in n)t.style[r]=n[r];if(e)for(var i in e)t.setAttribute(i,e[i]);return t}function Wn(){return typeof window.devicePixelRatio<"u"?window.devicePixelRatio:1}var ds=yt(an());function Tu(a){var n=a.type===WebGL2RenderingContext.FLOAT&&!a.normalized,e=a.type===WebGL2RenderingContext.UNSIGNED_BYTE&&a.size===4&&a.normalized;if(!n&&!e)throw new Error('Attribute "'.concat(a.name,'" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));return a.normalized?1:a.size}function Ur(a){var n=0;return a.forEach(function(e){return n+=Tu(e)}),n}function cs(a,n,e){var t=a==="VERTEX"?n.VERTEX_SHADER:n.FRAGMENT_SHADER,r=n.createShader(t);if(r===null)throw new Error("loadShader: error while creating the shader");n.shaderSource(r,e),n.compileShader(r);var i=n.getShaderParameter(r,n.COMPILE_STATUS);if(!i){var o=n.getShaderInfoLog(r);throw n.deleteShader(r),new Error(`loadShader: error while compiling the shader:
`.concat(o,`
`).concat(e))}return r}function qr(a,n){return cs("VERTEX",a,n)}function jr(a,n){return cs("FRAGMENT",a,n)}function Vr(a,n){var e=a.createProgram();if(e===null)throw new Error("loadProgram: error while creating the program.");var t,r;for(t=0,r=n.length;t<r;t++)a.attachShader(e,n[t]);a.linkProgram(e);var i=a.getProgramParameter(e,a.LINK_STATUS);if(!i){var o=a.getProgramInfoLog(e);throw a.deleteProgram(e),new Error("loadProgram: error while linking the program: ".concat(o))}return e}function es(a){var n=a.gl,e=a.buffer,t=a.program,r=a.vertexShader,i=a.fragmentShader;n.deleteShader(r),n.deleteShader(i),n.deleteProgram(t),n.deleteBuffer(e)}function ve(a){return a%1===0?a.toFixed(1):a.toString()}var Wa=new Map,us=new Map,Eu=0;function hs(a,n){var e,t=(e=a.variables)===null||e===void 0||(e=e[n.source||n.name.replace(/^a_/,"")])===null||e===void 0?void 0:e.default,r=typeof t=="number"?t:typeof n.defaultValue=="number"?n.defaultValue:0;return ve(r)}function Ua(a,n,e){var t,r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:function(o){return"v_".concat(o.name.replace(/^a_/,""))},i=[n,e].concat(X(a.uniforms.filter(function(o){return o.type==="float"}).map(function(o){var s;return ve((s=o.value)!==null&&s!==void 0?s:0)})),X(((t=a.attributes)!==null&&t!==void 0?t:[]).map(r)));return"sdf_".concat(a.name,"(").concat(i.join(", "),")")}function Su(a){var n,e=a.name,t=a.uniforms.filter(function(o){return o.type==="float"&&o.value!==void 0&&o.value!==0}).map(function(o){return"".concat(o.name.replace("u_",""),"=").concat(o.value)}).sort(),r=((n=a.attributes)!==null&&n!==void 0?n:[]).map(function(o){var s;return"".concat(o.name,"@").concat((s=o.source)!==null&&s!==void 0?s:"","=").concat(hs(a,o))}),i=[].concat(X(t),X(r));return i.length>0&&(e+="#"+i.join("#")),e}function wu(a){var n=Su(a);if(!Wa.has(n)){var e={},t=$(a.uniforms),r;try{for(t.s();!(r=t.n()).done;){var i=r.value;i.type==="float"&&i.value!==void 0&&(e[i.name]=i.value)}}catch(o){t.e(o)}finally{t.f()}Wa.set(n,{shape:a,uniformValues:e,slug:n}),us.set(n,Eu++)}return n}function Vn(a){var n;return(n=us.get(a))!==null&&n!==void 0?n:-1}function fs(a){var n=[],e=new Set,t=new Set,r=/mat2 rotate2D\(float angle\)\s*\{[^}]+\}/,i=$(a),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if(!t.has(s.name)){t.add(s.name);var l=s.glsl;r.test(l)&&(e.has("rotate2D")?l=l.replace(r,""):e.add("rotate2D")),n.push(l)}}}catch(d){i.e(d)}finally{i.f()}return n.join(`
`)}function Au(){return fs(Array.from(Wa.values()).map(function(a){return a.shape}))}function Ru(a){var n=Array.from(Wa.entries());if(n.length===0)return`
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;var e=n.map(function(t,r){var i=ae(t,2),o=i[0],s=i[1].shape,l=Ua(s,"uv","size",function(d){var c=d.name.replace(/^a_/,"");return a!=null&&a.has(c)?"g_".concat(c):hs(s,d)});return"    case ".concat(r,": return ").concat(l,"; // ").concat(o)}).join(`
`);return`
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(e,`
    default: return length(uv) - size;
  }
}
`)}function Xr(a){return fs(a)}function Xn(a){return X(new Map(a.flatMap(function(n){return n.uniforms}).map(function(n){return[n.name,n]})).values())}function Du(a,n){if(a.length===0)return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;var e=function(u){return Ua(u,"uv","size")},t=function(u){var f,g;return(f=u.inradiusFactorGLSL)!==null&&f!==void 0?f:ve((g=u.inradiusFactor)!==null&&g!==void 0?g:1)};if(a.length===1){var r=a[0];return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = `.concat(e(r),`;
  context.inradiusFactor = `).concat(t(r),`;
}
`)}var i=a.map(function(c,u){return"    case ".concat(u,": // ").concat(c.name,`
      context.sdf = `).concat(e(c),`;
      context.inradiusFactor = `).concat(t(c),`;
      break;`)}).join(`
`),o=a[0],s="",l="shapeId";if(n&&n.length>1){var d=n.map(function(c,u){return"    case ".concat(c,": return ").concat(u,"; // ").concat(a[u].name)}).join(`
`);s=`
int globalToLocalShapeId(int globalId) {
  switch (globalId) {
`.concat(d,`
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
`)}var mn={right:0,left:1,above:2,below:3,over:4},bn=5,Yr=3,gs=`
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`,Ha=`
mat2 rotate2D(float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return mat2(c, -s, s, c);
}
`,ps=`
vec2 getLabelDirection(float positionMode) {
  if (positionMode < 0.5) return vec2(1.0, 0.0);   // Right
  if (positionMode < 1.5) return vec2(-1.0, 0.0);  // Left
  if (positionMode < 2.5) return vec2(0.0, -1.0);  // Above
  if (positionMode < 3.5) return vec2(0.0, 1.0);   // Below
  return vec2(0.0);                                 // Over (centered)
}
`,ku=`
float sdfBox(vec2 p, vec2 halfSize) {
  vec2 d = abs(p) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
`,Lu=`
float sdfRotatedBox(vec2 p, vec2 halfSize, float angle) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfBox(rotatedP, halfSize);
}
`,Cu=`
float sdfRoundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}
`,Pu=`
float sdfRoundedRotatedBox(vec2 p, vec2 halfSize, float angle, float radius) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfRoundedBox(rotatedP, halfSize, radius);
}
`,vs=`
vec2 labelBoxCenter(float positionMode, float labelStart, vec2 halfSize, float textHalfY) {
  if (positionMode < 0.5) return vec2(labelStart + halfSize.x, 0.0);    // right
  if (positionMode < 1.5) return vec2(-(labelStart + halfSize.x), 0.0); // left
  if (positionMode < 2.5) return vec2(0.0, -(labelStart + textHalfY));  // above
  if (positionMode < 3.5) return vec2(0.0, labelStart + textHalfY);     // below
  return vec2(0.0);                                                     // over
}
`,Kr=2,bt=`
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Kr,`;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),jt=`
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Kr,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Fu=`
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Kr,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 texel = texelFetch(nodeDataTexture, coord, 0);
  float r = floor(texel.b / 65536.0);
  float g = floor(mod(texel.b, 65536.0) / 256.0);
  float b = mod(texel.b, 256.0);
  return vec4(r / 255.0, g / 255.0, b / 255.0, texel.a);
}
`),yn=`
vec4 readFrameTexel(sampler2D frameTexture, int frameTextureWidth, int index) {
  ivec2 coord = ivec2(index % frameTextureWidth, index / frameTextureWidth);
  return texelFetch(frameTexture, coord, 0);
}
`;function Iu(a,n){var e=function(o){return Ua(o,"uv","size")};if(a.length===1)return{code:ts(e(a[0])),multiShape:!1};var t=a.map(function(i,o){return"    case ".concat(n?n[o]:o,": return ").concat(e(i),";")}).join(`
`),r=`
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(t,`
    default: return `).concat(e(a[0]),`;
  }
}
int g_shapeId;
`).concat(ts("queryShapeSDF(g_shapeId, uv, size)"),`
`);return{code:r,multiShape:!0}}function ts(a){return`
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(a,` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`)}function Gu(a,n){for(;!{}.hasOwnProperty.call(a,n)&&(a=Ut(a))!==null;);return a}function Hr(){return Hr=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(a,n,e){var t=Gu(a,n);if(t){var r=Object.getOwnPropertyDescriptor(t,n);return r.get?r.get.call(arguments.length<3?a:e):r.value}},Hr.apply(null,arguments)}function _e(a,n,e,t){var r=Hr(Ut(1&t?a.prototype:a),n,e);return 2&t&&typeof r=="function"?function(i){return r.apply(e,i)}:r}var Nu=1024,zu=1.5,Mu=4096,ms=-1,qa=(function(){function a(n,e){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:Nu;Q(this,a),D(this,"texture",null),D(this,"dirty",!1),D(this,"dirtyRangeStart",1/0),D(this,"dirtyRangeEnd",-1),D(this,"indexMap",new Map),D(this,"freeIndices",[]),D(this,"nextIndex",0),this.gl=n,this.TEXELS_PER_ITEM=e,this.capacity=this.roundUpToPowerOfTwo(t);var r=this.computeTextureDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.data=new Float32Array(this.textureWidth*this.textureHeight*4),this.createTexture()}return J(a,[{key:"computeTextureDimensions",value:function(e){var t=e*this.TEXELS_PER_ITEM,r=Math.min(t,Mu),i=Math.ceil(t/r);return{width:r,height:i}}},{key:"roundUpToPowerOfTwo",value:function(e){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,e))))}},{key:"createTexture",value:function(){var e=this.gl;this.texture=e.createTexture(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,this.textureWidth,this.textureHeight,0,e.RGBA,e.FLOAT,this.data),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null)}},{key:"resize",value:function(e){if(!(e<=this.capacity)){var t=this.roundUpToPowerOfTwo(Math.ceil(e*zu)),r=this.gl,i=this.computeTextureDimensions(t),o=new Float32Array(i.width*i.height*4);o.set(this.data),this.texture&&r.deleteTexture(this.texture),this.data=o,this.capacity=t,this.textureWidth=i.width,this.textureHeight=i.height,this.createTexture(),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.nextIndex}}},{key:"allocate",value:function(e){var t=this.indexMap.get(e);if(t!==void 0)return t;var r;return this.freeIndices.length>0?r=this.freeIndices.pop():(r=this.nextIndex++,r>=this.capacity&&this.resize(r+1)),this.indexMap.set(e,r),r}},{key:"free",value:function(e){var t=this.indexMap.get(e);if(t!==void 0){this.indexMap.delete(e),this.freeIndices.push(t);for(var r=t*this.TEXELS_PER_ITEM*4,i=0;i<this.TEXELS_PER_ITEM*4;i++)this.data[r+i]=0;this.markDirty(t)}}},{key:"getIndex",value:function(e){var t;return(t=this.indexMap.get(e))!==null&&t!==void 0?t:-1}},{key:"has",value:function(e){return this.indexMap.has(e)}},{key:"markDirty",value:function(e){this.dirty=!0,this.dirtyRangeStart=Math.min(this.dirtyRangeStart,e),this.dirtyRangeEnd=Math.max(this.dirtyRangeEnd,e+1)}},{key:"upload",value:function(){if(!(!this.dirty||!this.texture)){var e=this.gl,t=this.textureWidth;e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.texture);var r=this.dirtyRangeStart*this.TEXELS_PER_ITEM,i=Math.min(this.dirtyRangeEnd*this.TEXELS_PER_ITEM,this.capacity*this.TEXELS_PER_ITEM);if(r<i)for(var o=Math.floor(r/t),s=Math.floor((i-1)/t),l=o;l<=s;l++){var d=l*t,c=Math.min(d+t,this.capacity*this.TEXELS_PER_ITEM),u=Math.max(r,d),f=Math.min(i,c);if(u<f){var g=u-d,h=f-u,p=this.data.subarray(u*4,f*4);e.texSubImage2D(e.TEXTURE_2D,0,g,l,h,1,e.RGBA,e.FLOAT,p)}}e.bindTexture(e.TEXTURE_2D,null),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}}},{key:"bind",value:function(e){var t=this.gl;t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getCapacity",value:function(){return this.capacity}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"getTexelsPerItem",value:function(){return this.TEXELS_PER_ITEM}},{key:"getCount",value:function(){return this.indexMap.size}},{key:"getHighWaterMark",value:function(){return this.nextIndex}},{key:"isDirty",value:function(){return this.dirty}},{key:"clear",value:function(){this.indexMap.clear(),this.freeIndices=[],this.nextIndex=0,this.data.fill(0),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.capacity}},{key:"restore",value:function(){this.createTexture(),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"kill",value:function(){this.texture&&(this.gl.deleteTexture(this.texture),this.texture=null),this.indexMap.clear(),this.freeIndices=[]}}])})();function Je(a){var n={},e={},t=0,r=$(a),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=$(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,c=d.name.replace(/^a_/,"");c in n||(n[c]=t,e[c]=d,t+=d.size)}}catch(u){s.e(u)}finally{s.f()}}}catch(u){r.e(u)}finally{r.f()}return{floatsPerItem:t,texelsPerItem:Math.max(1,Math.ceil(t/4)),offsets:n,specs:e}}var ja=(function(a){function n(e,t,r){var i;return Q(this,n),i=fe(this,n,[e,t.texelsPerItem,r]),i.floatsPerItem=t.floatsPerItem,i}return ge(n,a),J(n,[{key:"updateAllAttributes",value:function(t,r){var i=this.indexMap.get(t);i===void 0&&(i=this.allocate(t));for(var o=i*this.TEXELS_PER_ITEM*4,s=Math.min(r.length,this.floatsPerItem),l=0;l<s;l++)this.data[o+l]=r[l];this.markDirty(i)}},{key:"updateAllAttributesAtRow",value:function(t,r){t>=this.capacity&&this.resize(t+1);for(var i=t*this.TEXELS_PER_ITEM*4,o=Math.min(r.length,this.floatsPerItem),s=0;s<o;s++)this.data[i+s]=r[s];this.markDirty(t)}}])})(qa);function Va(a,n,e){for(var t=[],r=new Set,i=0;i<a.length;i++){var o=a[i],s=$(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,c=d.name.replace(/^a_/,"");if(!r.has(c)){r.add(c);var u=n.offsets[c];if(u!==void 0){var f=e?.get(i);t.push({sourceKey:d.source||c,packedOffset:u,size:d.size,isColor:d.size===4&&!!d.normalized,defaultNum:typeof d.defaultValue=="number"?d.defaultValue:d.defaultValue===!0?1:0,defaultColor:typeof d.defaultValue=="string"?d.defaultValue:"",sourceIndex:i,hasLifecycleHook:!!(f!=null&&f.getAttributeData)})}}}}catch(g){s.e(g)}finally{s.f()}}return t}function Xa(a,n,e,t,r,i){e.fill(0);for(var o=0,s=a.length;o<s;o++){var l=a[o],d=l.packedOffset,c=void 0;if(l.hasLifecycleHook){var u=r.get(l.sourceIndex-i);c=u.getAttributeData(n,l.sourceKey),c===null&&(c=n[l.sourceKey])}else c=n[l.sourceKey];if(l.isColor){var f=typeof c=="string"?c:l.defaultColor||t,g=kt(f),h=ae(g,4),p=h[0],v=h[1],m=h[2],b=h[3];e[d]=p/255,e[d+1]=v/255,e[d+2]=m/255,e[d+3]=b/255}else if(l.size===1)e[d]=typeof c=="number"?c:typeof c=="boolean"?c?1:0:l.defaultNum;else{var y=Array.isArray(c)?c:null;if(y)for(var _=0;_<l.size;_++){var x;e[d+_]=(x=y[_])!==null&&x!==void 0?x:0}}}}var za=["r","g","b","a"];function vn(a,n){var e=a.offsets,t=a.specs,r=a.texelsPerItem,i=a.floatsPerItem,o=Object.keys(e);if(o.length===0||i===0)return{fetchCode:"",varyingAssignments:""};var s=n.varPrefix,l=n.baseTexelExpr,d=n.textureWidthUniform,c=n.textureSamplerUniform,u=n.outputPrefix,f=u===void 0?"v_":u,g=[];g.push("  int ".concat(s,"BaseTexel = ").concat(l,";")),g.push("");for(var h=0;h<r;h++)g.push("  ivec2 ".concat(s,"Coord").concat(h," = ivec2((").concat(s,"BaseTexel + ").concat(h,") % ").concat(d,", (").concat(s,"BaseTexel + ").concat(h,") / ").concat(d,");")),g.push("  vec4 ".concat(s,"Texel").concat(h," = texelFetch(").concat(c,", ").concat(s,"Coord").concat(h,", 0);"));g.push("");for(var p=[],v=function(){var _=b[m],x=t[_],E=e[_],T=Math.floor(E/4),w=E%4,S="".concat(s,"Texel").concat(T),C="".concat(s,"Texel").concat(T+1),A="".concat(s,"Fetched_").concat(_);if(x.size===1)g.push("  float ".concat(A," = ").concat(S,".").concat(za[w],";"));else if(x.size===4&&w===0)g.push("  vec4 ".concat(A," = ").concat(S,";"));else{var R=w+x.size;if(R<=4){var L="vec".concat(x.size),k=za.slice(w,R).join("");g.push("  ".concat(L," ").concat(A," = ").concat(S,".").concat(k,";"))}else{var F=x.size===4?"vec4":"vec".concat(x.size),z=za.slice(w).map(function(G){return"".concat(S,".").concat(G)}),N=za.slice(0,R-4).map(function(G){return"".concat(C,".").concat(G)}),I=[].concat(X(z),X(N)).join(", ");g.push("  ".concat(F," ").concat(A," = ").concat(F,"(").concat(I,");"))}}p.push("  ".concat(f).concat(_," = ").concat(A,";"))},m=0,b=o;m<b.length;m++)v();return{fetchCode:g.join(`
`),varyingAssignments:p.join(`
`)}}function Zr(a,n,e){if(!(!n||e.type==="sampler2D"))switch(e.type){case"float":a.uniform1f(n,e.value);break;case"int":case"bool":a.uniform1i(n,e.value);break;case"vec2":a.uniform2fv(n,e.value);break;case"vec3":a.uniform3fv(n,e.value);break;case"vec4":a.uniform4fv(n,e.value);break;case"mat3":a.uniformMatrix3fv(n,!1,e.value);break;case"mat4":a.uniformMatrix4fv(n,!1,e.value);break}}var $u=D(D(D(D(D(D(D(D({},WebGL2RenderingContext.BOOL,1),WebGL2RenderingContext.BYTE,1),WebGL2RenderingContext.UNSIGNED_BYTE,1),WebGL2RenderingContext.SHORT,2),WebGL2RenderingContext.UNSIGNED_SHORT,2),WebGL2RenderingContext.INT,4),WebGL2RenderingContext.UNSIGNED_INT,4),WebGL2RenderingContext.FLOAT,4);function Ma(a){var n=a.match(/^(#version[^\n]*\n)/);return n?n[1]+`#define PICKING_MODE
`+a.slice(n[1].length):`#define PICKING_MODE
`+a}var Vt=(function(){function a(n,e,t){Q(this,a),D(this,"floats",new Float32Array),D(this,"ints",new Uint32Array),D(this,"constantArray",new Float32Array),D(this,"capacity",0),D(this,"verticesCount",0),D(this,"bufferGeneration",0),D(this,"uploadedGeneration",new Map),D(this,"constantBufferGeneration",0),D(this,"uploadedConstantGeneration",new Map),D(this,"renderOffset",0),D(this,"renderCount",-1),D(this,"debugStats",{drawCalls:0,verticesDrawn:0,bufferUploadBytes:0}),D(this,"shadersLogged",!1),D(this,"pickProgram",null);var r=this.getDefinition();if(this.VERTICES=r.VERTICES,this.VERTEX_SHADER_SOURCE=r.VERTEX_SHADER_SOURCE,this.FRAGMENT_SHADER_SOURCE=r.FRAGMENT_SHADER_SOURCE,this.UNIFORMS=r.UNIFORMS,this.ATTRIBUTES=r.ATTRIBUTES,this.METHOD=r.METHOD,this.CONSTANT_ATTRIBUTES="CONSTANT_ATTRIBUTES"in r?r.CONSTANT_ATTRIBUTES:[],this.CONSTANT_DATA="CONSTANT_DATA"in r?r.CONSTANT_DATA:[],this.isInstanced="CONSTANT_ATTRIBUTES"in r,this.ATTRIBUTES_ITEMS_COUNT=Ur(this.ATTRIBUTES),this.STRIDE=this.VERTICES*this.ATTRIBUTES_ITEMS_COUNT,this.renderer=t,this.normalProgram=this.getProgramInfo("normal",n,r.VERTEX_SHADER_SOURCE,r.FRAGMENT_SHADER_SOURCE,null),this.pickProgram=this.getProgramInfo("pick",n,Ma(r.VERTEX_SHADER_SOURCE),Ma(r.FRAGMENT_SHADER_SOURCE),null),this.isInstanced){var i=Ur(this.CONSTANT_ATTRIBUTES);if(this.CONSTANT_DATA.length!==this.VERTICES)throw new Error("Program: error while getting constant data (expected ".concat(this.VERTICES," items, received ").concat(this.CONSTANT_DATA.length," instead)"));this.constantArray=new Float32Array(this.CONSTANT_DATA.length*i);for(var o=0;o<this.CONSTANT_DATA.length;o++){var s=this.CONSTANT_DATA[o];if(s.length!==i)throw new Error("Program: error while getting constant data (one vector has ".concat(s.length," items instead of ").concat(i,")"));for(var l=0;l<s.length;l++)this.constantArray[o*i+l]=s[l]}this.STRIDE=this.ATTRIBUTES_ITEMS_COUNT}}return J(a,[{key:"kill",value:function(){es(this.normalProgram),this.pickProgram&&es(this.pickProgram)}},{key:"resetDebugStats",value:function(){this.debugStats.drawCalls=0,this.debugStats.verticesDrawn=0,this.debugStats.bufferUploadBytes=0}},{key:"getProgramInfo",value:function(e,t,r,i,o){var s=t.createBuffer();if(s===null)throw new Error("Program: error while creating the WebGL buffer.");var l=qr(t,r),d=jr(t,i),c=Vr(t,[l,d]),u={};this.UNIFORMS.forEach(function(h){var p=t.getUniformLocation(c,h);p&&(u[h]=p)});var f={};this.ATTRIBUTES.forEach(function(h){f[h.name]=t.getAttribLocation(c,h.name)});var g;if(this.isInstanced&&(this.CONSTANT_ATTRIBUTES.forEach(function(h){f[h.name]=t.getAttribLocation(c,h.name)}),g=t.createBuffer(),g===null))throw new Error("Program: error while creating the WebGL constant buffer.");return{name:e,program:c,gl:t,frameBuffer:o,buffer:s,constantBuffer:g||{},uniformLocations:u,attributeLocations:f,isPicking:e==="pick",vertexShader:l,fragmentShader:d}}},{key:"bindProgram",value:function(e){var t=this,r=0,i=e.gl,o=e.buffer;if(this.isInstanced){if(i.bindBuffer(i.ARRAY_BUFFER,e.constantBuffer),r=0,this.CONSTANT_ATTRIBUTES.forEach(function(c){return r+=t.bindAttribute(c,e,r,!1)}),this.uploadedConstantGeneration.get(e.constantBuffer)!==this.constantBufferGeneration){var l;i.bufferData(i.ARRAY_BUFFER,this.constantArray,i.STATIC_DRAW),this.uploadedConstantGeneration.set(e.constantBuffer,this.constantBufferGeneration),(l=this.renderer)!==null&&l!==void 0&&l.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.constantArray.byteLength)}if(i.bindBuffer(i.ARRAY_BUFFER,e.buffer),r=this.renderOffset*this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT,this.ATTRIBUTES.forEach(function(c){return r+=t.bindAttribute(c,e,r,!0)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var d;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(d=this.renderer)!==null&&d!==void 0&&d.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}}else if(i.bindBuffer(i.ARRAY_BUFFER,o),r=0,this.ATTRIBUTES.forEach(function(c){return r+=t.bindAttribute(c,e,r)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var s;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(s=this.renderer)!==null&&s!==void 0&&s.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}i.bindBuffer(i.ARRAY_BUFFER,null)}},{key:"unbindProgram",value:function(e){var t=this;this.isInstanced?(this.CONSTANT_ATTRIBUTES.forEach(function(r){return t.unbindAttribute(r,e,!1)}),this.ATTRIBUTES.forEach(function(r){return t.unbindAttribute(r,e,!0)})):this.ATTRIBUTES.forEach(function(r){return t.unbindAttribute(r,e)})}},{key:"bindAttribute",value:function(e,t,r,i){var o=$u[e.type];if(typeof o!="number")throw new Error('Program.bind: yet unsupported attribute type "'.concat(e.type,'"'));var s=t.attributeLocations[e.name],l=t.gl;if(s!==-1){l.enableVertexAttribArray(s);var d=this.isInstanced?(i?this.ATTRIBUTES_ITEMS_COUNT:Ur(this.CONSTANT_ATTRIBUTES))*Float32Array.BYTES_PER_ELEMENT:this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT;l.vertexAttribPointer(s,e.size,e.type,e.normalized||!1,d,r),this.isInstanced&&i&&l.vertexAttribDivisor(s,1)}return e.size*o}},{key:"unbindAttribute",value:function(e,t,r){var i=t.attributeLocations[e.name],o=t.gl;i!==-1&&(o.disableVertexAttribArray(i),this.isInstanced&&r&&o.vertexAttribDivisor(i,0))}},{key:"reallocate",value:function(e){e!==this.capacity&&(this.capacity=e,this.verticesCount=this.VERTICES*e,this.floats=new Float32Array(this.isInstanced?this.capacity*this.ATTRIBUTES_ITEMS_COUNT:this.verticesCount*this.ATTRIBUTES_ITEMS_COUNT),this.ints=new Uint32Array(this.floats.buffer),this.invalidateBuffers())}},{key:"invalidateBuffers",value:function(){this.bufferGeneration++,this.constantBufferGeneration++}},{key:"hasNothingToRender",value:function(){return this.verticesCount===0}},{key:"setTypedUniform",value:function(e,t){var r;Zr(t.gl,(r=t.uniformLocations[e.name])!==null&&r!==void 0?r:null,e)}},{key:"renderProgram",value:function(e,t){var r=t.gl,i=t.program,o=t.isPicking;o?r.disable(r.BLEND):r.enable(r.BLEND),r.useProgram(i),this.setUniforms(e,t),this.drawWebGL(this.METHOD,t)}},{key:"render",value:function(e,t,r){var i;if(!this.shadersLogged&&(i=this.renderer)!==null&&i!==void 0&&i.getSetting("DEBUG_logShaders")&&(this.shadersLogged=!0,console.log("[sigma] DEBUG_logShaders: ".concat(this.constructor.name),{normal:{vertexShaderSource:this.VERTEX_SHADER_SOURCE,fragmentShaderSource:this.FRAGMENT_SHADER_SOURCE},pick:{vertexShaderSource:Ma(this.VERTEX_SHADER_SOURCE),fragmentShaderSource:Ma(this.FRAGMENT_SHADER_SOURCE)}})),!this.hasNothingToRender()){this.renderOffset=t??0,this.renderCount=r??-1;var o=this.normalProgram.gl;if(o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,e.width*e.pixelRatio,e.height*e.pixelRatio),this.bindProgram(this.normalProgram),this.renderProgram(e,this.normalProgram),this.unbindProgram(this.normalProgram),this.pickProgram&&e.pickingFrameBuffer){var s=Math.ceil(e.width*e.pixelRatio/e.downSizingRatio),l=Math.ceil(e.height*e.pixelRatio/e.downSizingRatio);o.bindFramebuffer(o.FRAMEBUFFER,e.pickingFrameBuffer),o.viewport(0,0,s,l),this.bindProgram(this.pickProgram),this.renderProgram(e,this.pickProgram),this.unbindProgram(this.pickProgram),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,e.width*e.pixelRatio,e.height*e.pixelRatio)}}}},{key:"drawWebGL",value:function(e,t){var r,i=t.gl,o=this.renderCount>=0?this.renderCount:this.capacity;(r=this.renderer)!==null&&r!==void 0&&r.getSetting("DEBUG_logRenderStats")&&(this.debugStats.drawCalls++,this.debugStats.verticesDrawn+=o*this.VERTICES),this.isInstanced?i.drawArraysInstanced(e,0,this.VERTICES,o):i.drawArrays(e,this.renderOffset*this.VERTICES,o*this.VERTICES)}}])})(),Gt=2,Yn=7,bs={below:0,above:1,left:2,right:3};function Ou(){var a=`#version 300 es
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

`.concat(bt,`
`).concat(jt,`
`).concat(yn,`
`).concat(vs,`
`).concat(Ha,`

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
  float gap = `).concat(Gt.toFixed(1),` * zoomScale * u_pixelRatio;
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
`);return a}var Bu=`#version 300 es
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
`;function Wu(a,n,e,t){var r,i,o=t.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:bn,d=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},c=Ou(),u=Bu,f=(function(g){function h(){var p;Q(this,h);for(var v=arguments.length,m=new Array(v),b=0;b<v;b++)m[b]=arguments[b];return p=fe(this,h,[].concat(m)),D(p,"totalCount",0),D(p,"bufferCapacity",0),p}return ge(h,g),J(h,[{key:"getDefinition",value:function(){var v=WebGL2RenderingContext,m=v.FLOAT,b=v.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:c,FRAGMENT_SHADER_SOURCE:u,METHOD:b,UNIFORMS:["u_matrix","u_resolution","u_labelPixelSnapping","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_atlasTexture"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:m},{name:"a_atlasRect",size:4,type:m},{name:"a_attachmentSize",size:2,type:m},{name:"a_positionMode",size:1,type:m},{name:"a_attachmentPlacement",size:1,type:m},{name:"a_labelWidth",size:1,type:m},{name:"a_labelHeight",size:1,type:m},{name:"a_textHeight",size:1,type:m},{name:"a_labelAngle",size:1,type:m}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:m}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processAttachment",value:function(v,m){var b=this.floats,y=v*this.STRIDE;b[y++]=m.nodeIndex,b[y++]=m.atlasX,b[y++]=m.atlasY,b[y++]=m.atlasW,b[y++]=m.atlasH,b[y++]=m.attachWidth,b[y++]=m.attachHeight,b[y++]=m.positionMode,b[y++]=m.attachmentPlacement,b[y++]=m.labelWidth,b[y++]=m.labelHeight,b[y++]=m.textHeight,b[y++]=m.labelAngle}},{key:"setUniforms",value:function(v,m){var b=m.gl,y=m.uniformLocations;b.uniformMatrix3fv(y.u_matrix,!1,v.matrix),b.uniform2f(y.u_resolution,v.width*v.pixelRatio,v.height*v.pixelRatio),b.uniform1f(y.u_labelPixelSnapping,v.labelPixelSnapping),b.uniform1f(y.u_sizeRatio,v.sizeRatio),b.uniform1f(y.u_correctionRatio,v.correctionRatio),b.uniform1f(y.u_cameraAngle,v.cameraAngle),b.uniform1f(y.u_pixelRatio,v.pixelRatio),b.uniform1f(y.u_labelMargin,h.labelMargin),b.uniform1f(y.u_zoomLabelSizeRatio,1/d(v.zoomRatio)),b.uniform1i(y.u_nodeDataTexture,v.nodeDataTextureUnit),b.uniform1i(y.u_nodeDataTextureWidth,v.nodeDataTextureWidth),b.uniform1i(y.u_nodeFrameTexture,v.nodeFrameTextureUnit),b.uniform1i(y.u_nodeFrameTextureWidth,v.nodeFrameTextureWidth),b.uniform1i(y.u_atlasTexture,Yn)}},{key:"reallocateAttachments",value:function(v){this.totalCount=v,v>this.bufferCapacity&&(this.bufferCapacity=Math.max(v,Math.ceil(this.bufferCapacity*1.5)||10),_e(h,"reallocate",this,3)([this.bufferCapacity]))}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(v,m){var b=m.gl;this.totalCount!==0&&b.drawArraysInstanced(v,0,this.VERTICES,this.totalCount)}}])})(Vt);return D(f,"labelMargin",l),new f(a,n,e)}var Ft=5;function Ya(a,n){return[].concat(X(n),X(a.map(function(e){var t;return{attributes:(t=e.attributes)!==null&&t!==void 0?t:[]}})))}function xn(a,n){var e=Je(Ya(a,n)),t=new Set(a.flatMap(function(d){var c;return(c=d.attributes)!==null&&c!==void 0?c:[]}).map(function(d){return d.name.replace(/^a_/,"")})),r={},i={},o=$(t),s;try{for(o.s();!(s=o.n()).done;){var l=s.value;r[l]=e.offsets[l],i[l]=e.specs[l]}}catch(d){o.e(d)}finally{o.f()}return O(O({},e),{},{offsets:r,specs:i})}function Uu(a,n){var e=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pickingPadding","u_nodeDataTexture","u_layerAttributeTexture"]),t=new Set,r=a.flatMap(function(g){return g.uniforms}).filter(function(g){return e.has(g.name)||t.has(g.name)?!1:(t.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),i=n.flatMap(function(g){return g.uniforms}).filter(function(g){return e.has(g.name)||t.has(g.name)?!1:(t.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),o=Ya(a,n),s=new Set,l=o.flatMap(function(g){return g.attributes}).filter(function(g){var h=g.name.replace(/^a_/,"");return s.has(h)?!1:(s.add(h),!0)}).map(function(g){var h=g.name.replace(/^a_/,""),p=g.size===1?"float":"vec".concat(g.size);return"out ".concat(p," v_").concat(h,";")}).join(`
`),d=vn(Je(o),{varPrefix:"layer",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),c=d.fetchCode,u=d.varyingAssignments,f=`#version 300 es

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
`).concat(bt,`
`).concat(jt,`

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

`).concat(c,`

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
`).concat(u,`
}
`);return f}function Hu(a,n,e){var t=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,r=n.map(function(h,p){var v="layer_".concat(h.name),m=[].concat(X(h.attributes.map(function(b){return"v_".concat(b.name.replace(/^a_/,""))})),X(h.uniforms.map(function(b){return b.name}))).join(", ");return"  // Layer ".concat(p+1,": ").concat(h.name,`
  color = blendOver(color, `).concat(v,"(").concat(m,"));")}).join(`

`),i=new Set(["u_correctionRatio"]),o=new Set,s=a.flatMap(function(h){return h.uniforms}).filter(function(h){return i.has(h.name)||o.has(h.name)?!1:(o.add(h.name),!0)}).map(function(h){return"uniform ".concat(h.type," ").concat(h.name,";")}).join(`
`),l=n.flatMap(function(h){return h.uniforms}).filter(function(h){return i.has(h.name)||o.has(h.name)?!1:(o.add(h.name),!0)}).map(function(h){return"uniform ".concat(h.type," ").concat(h.name,";")}).join(`
`),d=new Set,c=Ya(a,n).flatMap(function(h){return h.attributes}).filter(function(h){var p=h.name.replace(/^a_/,"");return d.has(p)?!1:(d.add(p),!0)}).map(function(h){var p=h.name.replace(/^a_/,""),v=h.size===1?"float":"vec".concat(h.size);return"in ".concat(v," v_").concat(p,";")}).join(`
`),u=Xr(a),f=Du(a,e),g=`#version 300 es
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
`).concat(c,`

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
`).concat(u,`

// Shape selector function (sets context.sdf and context.inradiusFactor)
`).concat(f,`

// Layer functions
`).concat(n.map(function(h){return h.glsl}).join(`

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
`);return g}function qu(a,n){var e=new Set;return e.add("u_matrix"),e.add("u_sizeRatio"),e.add("u_correctionRatio"),e.add("u_cameraAngle"),e.add("u_pickingPadding"),e.add("u_nodeDataTexture"),e.add("u_nodeDataTextureWidth"),e.add("u_layerAttributeTexture"),e.add("u_layerAttributeTextureWidth"),e.add("u_layerAttributeTexelsPerNode"),a.forEach(function(t){t.uniforms.forEach(function(r){return e.add(r.name)})}),n.forEach(function(t){t.uniforms.forEach(function(r){return e.add(r.name)})}),Array.from(e)}function ju(a){var n=WebGL2RenderingContext,e=n.UNSIGNED_BYTE,t=n.FLOAT;return[{name:"a_nodeIndex",size:1,type:t},{name:"a_id",size:4,type:e,normalized:!0},{name:"a_opacity",size:1,type:t}]}function ns(a){var n=a.shapes,e=a.layers,t=a.shapeGlobalIds,r=a.antialias,i=r===void 0?!0:r;return{vertexShader:Uu(n,e),fragmentShader:Hu(n,e,t,i),uniforms:qu(n,e),attributes:ju()}}function ys(a,n,e){var t=xn(a,n),r=t.specs;return Object.keys(r).map(function(i){return"flat ".concat(e," ").concat(r[i].size===1?"float":"vec".concat(r[i].size)," v_").concat(i,";")}).join(`
`)}function Vu(a){var n,e,t=a.shapes,r=a.layers,i=a.shapeGlobalIds,o=vn(xn(t,r),{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),s=t.length===1?"float inradiusFactor = ".concat(ve((n=t[0].inradiusFactor)!==null&&n!==void 0?n:1),";"):"float inradiusFactor = ".concat(ve((e=t[0].inradiusFactor)!==null&&e!==void 0?e:1),`;
  switch (int(shapeId)) {
`).concat(t.map(function(d,c){var u,f=i?i[c]:c;return"    case ".concat(f,": inradiusFactor = ").concat(ve((u=d.inradiusFactor)!==null&&u!==void 0?u:1),"; break;")}).join(`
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
`.concat(ys(t,r,"out"),`

`).concat(bt,`
`).concat(jt,`
`).concat(yn,`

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

  `).concat(gs,`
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
`);return l}function Xu(a){var n=a.shapes,e=a.layers,t=a.shapeGlobalIds,r=Xr(n),i=Xn(n).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),o=function(g){return Ua(g,"nodeUV","1.0")},s;if(n.length===1)s="float nodeSdfNormalized = ".concat(o(n[0]),";");else{var l=n.map(function(f,g){var h=t?t[g]:g;return"    case ".concat(h,": nodeSdfNormalized = ").concat(o(f),"; break;")}).join(`
`),d=o(n[0]);s=`float nodeSdfNormalized;
  int shapeId = int(v_shapeId);
  switch (shapeId) {
`.concat(l,`
    default: nodeSdfNormalized = `).concat(d,`;
  }`)}var c=`float effectiveRadius = max(enlargedRadius - cornerRadius, 0.01);
  float ca = u_cameraAngle * v_nodeRotation;
  float ca_c = cos(ca);
  float ca_s = sin(ca);
  vec2 rotatedScreenUV = mat2(ca_c, -ca_s, ca_s, ca_c) * screenUV;
  vec2 nodeUV = vec2(rotatedScreenUV.x, -rotatedScreenUV.y) / effectiveRadius;`,u=`#version 300 es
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
`.concat(ys(n,e,"in"),`

uniform float u_cameraAngle;
`).concat(i,`

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPicking;

`).concat(r,`
`).concat(ku,`
`).concat(Lu,`
`).concat(Cu,`
`).concat(Pu,`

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
  `).concat(c,`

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
`);return u}function Yu(a){var n=["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"],e=$(Xn(a)),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;n.includes(r.name)||n.push(r.name)}}catch(i){e.e(i)}finally{e.f()}return n}function Ku(a){return{vertexShader:Vu(a),fragmentShader:Xu(a),uniforms:Yu(a.shapes)}}function Zu(a,n,e,t){var r,i,o=t.label,s=o===void 0?{}:o,l=t.shapes,d=t.layers,c=t.getAttributeTexture,u=t.shapeGlobalIds;if(l.length===0)throw new Error("createBackdropProgram: at least one shape must be provided in 'shapes'");var f=(r=s.margin)!==null&&r!==void 0?r:5,g=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},h={shapes:l,layers:d,shapeGlobalIds:u},p=Ku(h),v=(function(m){function b(){var y;Q(this,b);for(var _=arguments.length,x=new Array(_),E=0;E<_;E++)x[E]=arguments[E];return y=fe(this,b,[].concat(x)),D(y,"totalBackdropCount",0),D(y,"bufferCapacity",0),y}return ge(b,m),J(b,[{key:"getDefinition",value:function(){var _=WebGL2RenderingContext,x=_.FLOAT,E=_.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:p.vertexShader,FRAGMENT_SHADER_SOURCE:p.fragmentShader,METHOD:E,UNIFORMS:p.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:x},{name:"a_labelWidth",size:1,type:x},{name:"a_labelHeight",size:1,type:x},{name:"a_textHeight",size:1,type:x},{name:"a_positionMode",size:1,type:x},{name:"a_labelAngle",size:1,type:x},{name:"a_backdropColor",size:4,type:x},{name:"a_backdropShadowColor",size:4,type:x},{name:"a_backdropShadowBlur",size:1,type:x},{name:"a_backdropPadding",size:1,type:x},{name:"a_backdropBorderColor",size:4,type:x},{name:"a_backdropExtra",size:4,type:x},{name:"a_labelBoxOffset",size:2,type:x}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:x}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processBackdrop",value:function(_,x){var E=this.floats,T=this.STRIDE,w=_*T;E[w++]=x.nodeIndex,E[w++]=x.labelWidth,E[w++]=x.labelHeight,E[w++]=x.textHeight,E[w++]=mn[x.position],E[w++]=x.labelAngle,E[w++]=x.backdropColor[0],E[w++]=x.backdropColor[1],E[w++]=x.backdropColor[2],E[w++]=x.backdropColor[3],E[w++]=x.backdropShadowColor[0],E[w++]=x.backdropShadowColor[1],E[w++]=x.backdropShadowColor[2],E[w++]=x.backdropShadowColor[3],E[w++]=x.backdropShadowBlur,E[w++]=x.backdropPadding,E[w++]=x.backdropBorderColor[0],E[w++]=x.backdropBorderColor[1],E[w++]=x.backdropBorderColor[2],E[w++]=x.backdropBorderColor[3],E[w++]=x.backdropBorderWidth,E[w++]=x.backdropCornerRadius,E[w++]=x.backdropLabelPadding,E[w++]=x.backdropArea,E[w++]=x.labelBoxOffset[0],E[w++]=x.labelBoxOffset[1]}},{key:"setUniforms",value:function(_,x){var E=x.gl,T=x.uniformLocations;E.uniformMatrix3fv(T.u_matrix,!1,_.matrix),E.uniform1f(T.u_sizeRatio,_.sizeRatio),E.uniform1f(T.u_correctionRatio,_.correctionRatio),E.uniform1f(T.u_cameraAngle,_.cameraAngle),E.uniform2f(T.u_resolution,_.width*_.pixelRatio,_.height*_.pixelRatio),E.uniform1f(T.u_pixelRatio,_.pixelRatio),E.uniform1f(T.u_labelMargin,b.labelMargin),E.uniform1f(T.u_zoomLabelSizeRatio,1/g(_.zoomRatio)),E.uniform1f(T.u_labelPixelSnapping,_.labelPixelSnapping),E.uniform1i(T.u_nodeDataTexture,_.nodeDataTextureUnit),E.uniform1i(T.u_nodeDataTextureWidth,_.nodeDataTextureWidth),E.uniform1i(T.u_nodeFrameTexture,_.nodeFrameTextureUnit),E.uniform1i(T.u_nodeFrameTextureWidth,_.nodeFrameTextureWidth);var w=c();T.u_layerAttributeTexture&&w&&(w.bind(Ft),E.uniform1i(T.u_layerAttributeTexture,Ft),E.uniform1i(T.u_layerAttributeTextureWidth,w.getTextureWidth()),E.uniform1i(T.u_layerAttributeTexelsPerNode,w.getTexelsPerItem()));var S=$(Xn(l)),C;try{for(S.s();!(C=S.n()).done;){var A=C.value;this.setTypedUniform(A,x)}}catch(R){S.e(R)}finally{S.f()}}},{key:"hasNothingToRender",value:function(){return this.totalBackdropCount===0}},{key:"drawWebGL",value:function(_,x){var E=x.gl;this.totalBackdropCount!==0&&(this.isInstanced?E.drawArraysInstanced(_,0,this.VERTICES,this.totalBackdropCount):E.drawArrays(_,0,this.totalBackdropCount*this.VERTICES))}},{key:"reallocate",value:function(_){this.totalBackdropCount=_,_>this.bufferCapacity&&(this.bufferCapacity=Math.max(_,Math.ceil(this.bufferCapacity*1.5)||10),_e(b,"reallocate",this,3)([this.bufferCapacity]))}}])})(Vt);return D(v,"labelMargin",f),new v(a,n,e)}var xs=(function(a){function n(){var e;Q(this,n);for(var t=arguments.length,r=new Array(t),i=0;i<t;i++)r[i]=arguments[i];return e=fe(this,n,[].concat(r)),D(e,"totalCharacterCount",0),D(e,"bufferCapacity",0),e}return ge(n,a),J(n,[{key:"processLabel",value:function(t,r,i){if(i.hidden||!i.text)return 0;for(var o=i.text,s=o.length,l=0;l<s;l++){var d=o[l];this.processCharacter(r+l,i,d,l)}return s}},{key:"hasNothingToRender",value:function(){return this.totalCharacterCount===0}},{key:"drawWebGL",value:function(t,r){var i=r.gl;this.totalCharacterCount!==0&&(this.isInstanced?i.drawArraysInstanced(t,0,this.VERTICES,this.totalCharacterCount):i.drawArrays(t,0,this.totalCharacterCount*this.VERTICES))}},{key:"reallocate",value:function(t){this.totalCharacterCount=t,t>this.bufferCapacity&&(this.bufferCapacity=Math.max(t,Math.ceil(this.bufferCapacity*1.5)||1e3),_e(n,"reallocate",this,3)([this.bufferCapacity]))}}])})(Vt);function Qu(){var a=`#version 300 es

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

`.concat(bt,`
`).concat(jt,`
`).concat(yn,`
`).concat(vs,`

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

  `).concat(gs,`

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
`);return a}var Ju=`#version 300 es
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
`;function eh(a,n,e,t){var r,i,o=t.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:bn,d=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},c=Qu(),u=(function(f){function g(){var h;Q(this,g);for(var p=arguments.length,v=new Array(p),m=0;m<p;m++)v[m]=arguments[m];return h=fe(this,g,[].concat(v)),D(h,"totalCount",0),D(h,"bufferCapacity",0),h}return ge(g,f),J(g,[{key:"getDefinition",value:function(){var p=WebGL2RenderingContext,v=p.FLOAT,m=p.UNSIGNED_BYTE,b=p.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:c,FRAGMENT_SHADER_SOURCE:Ju,METHOD:b,UNIFORMS:["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:v},{name:"a_id",size:4,type:m,normalized:!0},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_labelWidth",size:1,type:v},{name:"a_labelHeight",size:1,type:v},{name:"a_textHeight",size:1,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_labelAngle",size:1,type:v},{name:"a_padding",size:1,type:v}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:v}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processLabelBackground",value:function(p,v){var m=this.floats,b=this.ints,y=p*this.STRIDE;m[y++]=v.nodeIndex,b[y++]=v.id,m[y++]=v.color,m[y++]=v.labelWidth,m[y++]=v.labelHeight,m[y++]=v.textHeight,m[y++]=v.positionMode,m[y++]=v.labelAngle,m[y++]=v.padding}},{key:"setUniforms",value:function(p,v){var m=v.gl,b=v.uniformLocations;m.uniformMatrix3fv(b.u_matrix,!1,p.matrix),m.uniform1f(b.u_sizeRatio,p.sizeRatio),m.uniform1f(b.u_correctionRatio,p.correctionRatio),m.uniform1f(b.u_cameraAngle,p.cameraAngle),m.uniform2f(b.u_resolution,p.width*p.pixelRatio,p.height*p.pixelRatio),m.uniform1f(b.u_pixelRatio,p.pixelRatio),m.uniform1f(b.u_labelMargin,g.labelMargin),m.uniform1f(b.u_zoomLabelSizeRatio,1/d(p.zoomRatio)),m.uniform1f(b.u_labelPixelSnapping,p.labelPixelSnapping),m.uniform1f(b.u_pickingPadding,p.labelPickingPadding),m.uniform1i(b.u_nodeDataTexture,p.nodeDataTextureUnit),m.uniform1i(b.u_nodeDataTextureWidth,p.nodeDataTextureWidth),m.uniform1i(b.u_nodeFrameTexture,p.nodeFrameTextureUnit),m.uniform1i(b.u_nodeFrameTextureWidth,p.nodeFrameTextureWidth)}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(p,v){var m=v.gl;this.totalCount!==0&&m.drawArraysInstanced(m.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(p){this.totalCount=p,p>this.bufferCapacity&&(this.bufferCapacity=Math.max(p,Math.ceil(this.bufferCapacity*1.5)||10),_e(g,"reallocate",this,3)([this.bufferCapacity]))}}])})(Vt);return D(u,"labelMargin",l),new u(a,n,e)}var lt={fontSize:64,buffer:8,radius:24,cutoff:.25,maxTextureSize:2048,debounceTimeout:100},Un=2,qn=1e20;function th(a,n,e,t,r){var i=a+r*4,o=document.createElement("canvas");o.width=i,o.height=i;var s=o.getContext("2d",{willReadFrequently:!0});return s.font="".concat(t," ").concat(e," ").concat(a,"px ").concat(n),s.textBaseline="alphabetic",s.textAlign="left",s.fillStyle="black",{ctx:s,canvasSize:i,gridOuter:new Float64Array(i*i),gridInner:new Float64Array(i*i),f:new Float64Array(i),z:new Float64Array(i+1),v:new Uint16Array(i)}}function nh(a,n,e,t,r){var i=a.ctx,o=a.canvasSize,s=i.measureText(n),l=s.width,d=s.actualBoundingBoxAscent,c=s.actualBoundingBoxDescent,u=s.actualBoundingBoxLeft,f=s.actualBoundingBoxRight,g=Math.ceil(d),h=Math.ceil(u),p=Math.max(0,Math.min(o-e,Math.ceil(u)+Math.ceil(f))),v=Math.min(o-e,g+Math.ceil(c)),m=p+2*e,b=v+2*e,y=Math.max(m*b,0),_=new Uint8ClampedArray(y),x={data:_,width:m,height:b,glyphWidth:p,glyphHeight:v,glyphTop:g,glyphLeft:h,glyphAdvance:l};if(p===0||v===0)return x;var E=a.gridInner,T=a.gridOuter;i.clearRect(e,e,p,v),i.fillText(n,e+h,e+g);var w=i.getImageData(e,e,p,v);T.fill(qn,0,y),E.fill(0,0,y);for(var S=0;S<v;S++)for(var C=0;C<p;C++){var A=w.data[4*(S*p+C)+3]/255;if(A!==0){var R=(S+e)*m+C+e;if(A===1)T[R]=0,E[R]=qn;else{var L=.5-A;T[R]=L>0?L*L:0,E[R]=L<0?L*L:0}}}as(T,0,0,m,b,m,a.f,a.v,a.z),as(E,e,e,p,v,m,a.f,a.v,a.z);for(var k=0;k<y;k++){var F=Math.sqrt(T[k])-Math.sqrt(E[k]);_[k]=Math.round(255-255*(F/t+r))}return x}function as(a,n,e,t,r,i,o,s,l){for(var d=n;d<n+t;d++)rs(a,e*i+d,i,r,o,s,l);for(var c=e;c<e+r;c++)rs(a,c*i+n,1,t,o,s,l)}function rs(a,n,e,t,r,i,o){i[0]=0,o[0]=-qn,o[1]=qn,r[0]=a[n];for(var s=1,l=0,d=0;s<t;s++){r[s]=a[n+s*e];var c=s*s;do{var u=i[l];d=(r[s]-r[u]+c-u*u)/(s-u)/2}while(d<=o[l]&&--l>-1);l++,i[l]=s,o[l]=d,o[l+1]=qn}for(var f=0,g=0;f<t;f++){for(;o[g+1]<f;)g++;var h=i[g],p=f-h;a[n+f*e]=r[h]+p*p}}var qt=(function(a){function n(){var e,t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return Q(this,n),e=fe(this,n),D(e,"fonts",new Map),D(e,"textures",[]),D(e,"cursor",{x:0,y:0,rowHeight:0,atlasIndex:0}),D(e,"pendingGlyphs",[]),D(e,"debounceTimer",null),e.options=O(O({},lt),t),e.canvas=document.createElement("canvas"),e.canvas.width=e.options.maxTextureSize,e.canvas.height=e.options.maxTextureSize,e.ctx=e.canvas.getContext("2d",{willReadFrequently:!0}),e.measureCanvas=document.createElement("canvas"),e.measureCtx=e.measureCanvas.getContext("2d"),e.textures.push(e.ctx.getImageData(0,0,1,1)),e}return ge(n,a),J(n,[{key:"getFontKey",value:function(t){return"".concat(t.family,"-").concat(t.weight,"-").concat(t.style)}},{key:"registerFont",value:function(t){var r=this.getFontKey(t);if(this.fonts.has(r))return r;var i=th(this.options.fontSize,t.family,t.weight,t.style,this.options.buffer);return this.fonts.set(r,{descriptor:t,generator:i,glyphs:new Map}),r}},{key:"ensureGlyphs",value:function(t,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered. Call registerFont() first.'));var o=!1,s=$(t),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,c=d.codePointAt(0);c!==void 0&&(i.glyphs.has(c)||(this.pendingGlyphs.push({fontKey:r,charCode:c}),o=!0))}}catch(u){s.e(u)}finally{s.f()}o&&this.scheduleTextureGeneration()}},{key:"measureText",value:function(t,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered.'));var o=i.descriptor,s=o.family,l=o.weight,d=o.style;return this.measureCtx.font="".concat(d," ").concat(l," ").concat(this.options.fontSize,"px ").concat(s),this.measureCtx.measureText(t).width}},{key:"getGlyph",value:function(t,r){var i=this.fonts.get(r);if(i)return i.glyphs.get(t)}},{key:"getTextures",value:function(){return this.textures}},{key:"getFontCount",value:function(){return this.fonts.size}},{key:"getGlyphCount",value:function(){var t=0,r=$(this.fonts.values()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;t+=o.glyphs.size}}catch(s){r.e(s)}finally{r.f()}return t}},{key:"hasPendingGlyphs",value:function(){return this.pendingGlyphs.length>0}},{key:"flush",value:function(){this.debounceTimer&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),this.generateTextures()}},{key:"destroy",value:function(){this.debounceTimer&&clearTimeout(this.debounceTimer),this.fonts.clear(),this.textures=[],this.pendingGlyphs=[],this.removeAllListeners()}},{key:"scheduleTextureGeneration",value:function(){var t=this;this.debounceTimer===null&&(this.options.debounceTimeout===null?this.generateTextures():this.debounceTimer=setTimeout(function(){t.debounceTimer=null,t.generateTextures()},this.options.debounceTimeout))}},{key:"generateTextures",value:function(){if(this.pendingGlyphs.length!==0){var t=this.options,r=t.maxTextureSize,i=t.buffer,o=t.radius,s=t.cutoff,l=$(this.pendingGlyphs),d;try{for(l.s();!(d=l.n()).done;){var c=d.value,u=c.fontKey,f=c.charCode,g=this.fonts.get(u);if(!(!g||g.glyphs.has(f))){var h=String.fromCodePoint(f),p=nh(g.generator,h,i,o,s),v=p.width,m=p.height;this.cursor.x+v+Un>r&&(this.cursor.x=0,this.cursor.y+=this.cursor.rowHeight+Un,this.cursor.rowHeight=0),this.cursor.y+m+Un>r&&(this.finalizeCurrentTexture(),this.cursor={x:0,y:0,rowHeight:0,atlasIndex:this.cursor.atlasIndex+1},this.ctx.clearRect(0,0,r,r));for(var b=p.data,y=new Uint8ClampedArray(v*m*4),_=0;_<b.length;_++){var x=_*4;y[x]=255,y[x+1]=255,y[x+2]=255,y[x+3]=b[_]}var E=new ImageData(y,v,m);this.ctx.putImageData(E,this.cursor.x,this.cursor.y);var T={charCode:f,width:p.glyphWidth,height:p.glyphHeight,bearingX:-p.glyphLeft-i,bearingY:p.glyphTop+i,advance:p.glyphAdvance,atlasX:this.cursor.x,atlasY:this.cursor.y,atlasWidth:v,atlasHeight:m,atlasIndex:this.cursor.atlasIndex};g.glyphs.set(f,T),this.cursor.x+=v+Un,this.cursor.rowHeight=Math.max(this.cursor.rowHeight,m)}}}catch(w){l.e(w)}finally{l.f()}this.finalizeCurrentTexture(),this.pendingGlyphs=[],this.emit(n.ATLAS_UPDATED_EVENT,{textures:this.textures,glyphCount:this.getGlyphCount()})}}},{key:"finalizeCurrentTexture",value:function(){var t=this.options.maxTextureSize,r=this.cursor.y>0||this.cursor.rowHeight>0,i=Math.min(t,Math.max(this.cursor.x,r?t:1)),o=Math.min(t,this.cursor.y+this.cursor.rowHeight+Un),s=this.ctx.getImageData(0,0,i,o);this.cursor.atlasIndex>=this.textures.length?this.textures.push(s):this.textures[this.cursor.atlasIndex]=s}}])})(ds.EventEmitter);D(qt,"ATLAS_UPDATED_EVENT","atlasUpdated");var ah=lt.fontSize;function rh(){var a=`  // -------------------------------------------------------------------------
  // Step 3: Calculate position offset from the shared edge distance
  // -------------------------------------------------------------------------
  vec2 positionOffset = vec2(0.0);

  if (a_positionMode < 4.0) {
    vec2 screenDir = getLabelDirection(a_positionMode);
    float boundaryDistPixels = nodeRadiusPixels * edgeDist;
    positionOffset = screenDir * (boundaryDistPixels + margin);
  }`,n=`#version 300 es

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
const float ATLAS_FONT_SIZE = `.concat(ve(ah),`;

// ============================================================================
// Helper Functions
// ============================================================================

`).concat(bt,`
`).concat(jt,`
`).concat(yn,`
`).concat(ps,`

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

`).concat(a,`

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
`);return n}function ih(){var a=`#version 300 es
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
`;return a}function oh(){return["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_pixelRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_zoomLabelSizeRatio","u_labelPixelSnapping"]}function sh(){return{vertexShader:rh(),fragmentShader:ih(),uniforms:oh()}}function lh(a,n,e,t){var r,i,o=t.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:bn,d=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},c=sh(),u=(function(f){function g(h,p,v){var m,b,y,_;if(Q(this,g),_=fe(this,g,[h,p,v]),D(_,"atlasTexture",null),D(_,"atlasNeedsUpdate",!1),D(_,"labelGlyphCache",new Map),_.atlasFontSize=lt.fontSize*Wn(),_.atlasManager=new qt({fontSize:_.atlasFontSize}),_.gamma=.025,_.sdfBuffer=lt.cutoff,_.atlasTexture=h.createTexture(),!_.atlasTexture)throw new Error("NodeLabelProgram: failed to create atlas texture");h.bindTexture(h.TEXTURE_2D,_.atlasTexture),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_S,h.CLAMP_TO_EDGE),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_WRAP_T,h.CLAMP_TO_EDGE),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MIN_FILTER,h.LINEAR),h.texParameteri(h.TEXTURE_2D,h.TEXTURE_MAG_FILTER,h.LINEAR),h.bindTexture(h.TEXTURE_2D,null),_.atlasManager.on(qt.ATLAS_UPDATED_EVENT,function(){_.atlasNeedsUpdate=!0});var x={family:((m=s.font)===null||m===void 0?void 0:m.family)||"sans-serif",weight:((b=s.font)===null||b===void 0?void 0:b.weight)||"normal",style:((y=s.font)===null||y===void 0?void 0:y.style)||"normal"};return _.defaultFontKey=_.atlasManager.registerFont(x),_}return ge(g,f),J(g,[{key:"getDefinition",value:function(){var p=WebGL2RenderingContext,v=p.FLOAT,m=p.UNSIGNED_BYTE,b=p.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:c.vertexShader,FRAGMENT_SHADER_SOURCE:c.fragmentShader,METHOD:b,UNIFORMS:c.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:v},{name:"a_charOffset",size:2,type:v},{name:"a_charSize",size:2,type:v},{name:"a_texCoords",size:4,type:v},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_margin",size:1,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_labelWidth",size:1,type:v},{name:"a_labelHeight",size:1,type:v},{name:"a_verticalCenter",size:1,type:v},{name:"a_textHeight",size:1,type:v},{name:"a_labelAngle",size:1,type:v}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:v}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(p,v){if(v.hidden||!v.text){this.labelGlyphCache.delete(p);return}var m=v.text,b=v.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(m,b);var y=[],_=[],x=0,E=0,T=0,w=$(m),S;try{for(w.s();!(S=w.n()).done;){var C=S.value,A=C.codePointAt(0);if(A===void 0){y.push(void 0),_.push(x);continue}var R=this.atlasManager.getGlyph(A,b);y.push(R),_.push(x),R&&(x+=R.advance,E=Math.max(E,R.bearingY),T=Math.max(T,R.atlasHeight-R.bearingY))}}catch(L){w.e(L)}finally{w.f()}this.labelGlyphCache.set(p,{glyphs:y,xOffsets:_,totalWidth:x,totalHeight:E+T,verticalCenterOffset:(E-T)/2})}},{key:"processCharacter",value:function(p,v,m,b){var y=this.floats,_=this.STRIDE,x=p*_,E=this.labelGlyphCache.get(v.parentKey);if(!E||!E.glyphs[b]){for(var T=0;T<_;T++)y[x+T]=0;return}var w=E.glyphs[b],S=E.xOffsets[b],C=v.size/this.atlasFontSize,A=Ze(v.color),R=x;y[R++]=v.nodeIndex,y[R++]=(S+w.bearingX)*C,y[R++]=-w.bearingY*C,y[R++]=w.atlasWidth*C,y[R++]=w.atlasHeight*C,y[R++]=w.atlasX,y[R++]=w.atlasY,y[R++]=w.atlasWidth,y[R++]=w.atlasHeight,y[R++]=A,y[R++]=v.margin,y[R++]=mn[v.position],y[R++]=E.totalWidth*C,y[R++]=v.size,y[R++]=E.verticalCenterOffset*C,y[R++]=E.totalHeight*C,y[R++]=v.labelAngle}},{key:"processLabel",value:function(p,v,m){return this.prepareLabelGlyphs(p,m),_e(g,"processLabel",this,3)([p,v,m])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var p=this.normalProgram.gl,v=this.atlasManager.getTextures();if(v.length!==0){var m=v[0];p.bindTexture(p.TEXTURE_2D,this.atlasTexture),p.texImage2D(p.TEXTURE_2D,0,p.RGBA,m.width,m.height,0,p.RGBA,p.UNSIGNED_BYTE,m.data),p.bindTexture(p.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(p,v){var m=v.gl,b=v.uniformLocations;m.uniformMatrix3fv(b.u_matrix,!1,p.matrix),m.uniform1f(b.u_sizeRatio,p.sizeRatio),m.uniform1f(b.u_correctionRatio,p.correctionRatio),m.uniform1f(b.u_cameraAngle,p.cameraAngle),m.uniform2f(b.u_resolution,p.width*p.pixelRatio,p.height*p.pixelRatio);var y=this.atlasManager.getTextures();y.length>0?m.uniform2f(b.u_atlasSize,y[0].width,y[0].height):m.uniform2f(b.u_atlasSize,1,1),m.activeTexture(m.TEXTURE0),m.bindTexture(m.TEXTURE_2D,this.atlasTexture),m.uniform1i(b.u_atlas,0),b.u_nodeDataTexture!==void 0&&m.uniform1i(b.u_nodeDataTexture,p.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&m.uniform1i(b.u_nodeDataTextureWidth,p.nodeDataTextureWidth),m.uniform1i(b.u_nodeFrameTexture,p.nodeFrameTextureUnit),m.uniform1i(b.u_nodeFrameTextureWidth,p.nodeFrameTextureWidth),m.uniform1f(b.u_gamma,this.gamma),m.uniform1f(b.u_sdfBuffer,this.sdfBuffer),m.uniform1f(b.u_pixelRatio,p.pixelRatio),m.uniform1f(b.u_zoomLabelSizeRatio,1/g.zoomToLabelSizeRatioFunction(p.zoomRatio)),m.uniform1f(b.u_labelPixelSnapping,p.labelPixelSnapping)}},{key:"renderProgram",value:function(p,v){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),_e(g,"renderProgram",this,3)([p,v])}},{key:"registerFont",value:function(p){var v=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",m=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:p,weight:v,style:m})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"measureLabel",value:function(p,v,m){var b=m||this.defaultFontKey;this.atlasManager.ensureGlyphs(p,b),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var y=0,_=0,x=0,E=$(p),T;try{for(E.s();!(T=E.n()).done;){var w=T.value,S=w.codePointAt(0);if(S!==void 0){var C=this.atlasManager.getGlyph(S,b);C&&(y+=C.advance,_=Math.max(_,C.bearingY),x=Math.max(x,C.atlasHeight-C.bearingY))}}}catch(R){E.e(R)}finally{E.f()}var A=v/this.atlasFontSize;return{width:y*A,height:v,textHeight:(_+x)*A}}},{key:"ensureGlyphsReady",value:function(p,v){var m=v||this.defaultFontKey,b=$(p),y;try{for(b.s();!(y=b.n()).done;){var _=y.value;this.atlasManager.ensureGlyphs(_,m)}}catch(x){b.e(x)}finally{b.f()}this.atlasManager.flush()}},{key:"kill",value:function(){var p=this.normalProgram.gl;this.atlasTexture&&(p.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),_e(g,"kill",this,3)([])}}])})(xs);return D(u,"labelMargin",l),D(u,"zoomToLabelSizeRatioFunction",d),new u(a,n,e)}var dh=`#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;function ch(a,n,e){var t=Xr(a),r=Xn(a).map(function(h){return"uniform ".concat(h.type," ").concat(h.name,";")}).join(`
`),i=Iu(a,e),o=i.code,s=i.multiShape,l=xn(a,n),d=Object.keys(l.specs).map(function(h){return"float v_".concat(h,";")}).join(`
`),c=vn(l,{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),u=c.fetchCode,f=c.varyingAssignments,g=`#version 300 es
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
`).concat(d,`

`).concat(bt,`
`).concat(jt,`
`).concat(t,`
`).concat(o,`
`).concat(ps,`

void main() {
  int nodeIdx = int(a_nodeIndex);
`).concat(u,`
`).concat(f,`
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
`);return g}var _s=(function(){function a(n,e){Q(this,a),D(this,"uniformLocations",{});var t=e.shapes,r=e.layers,i=e.shapeGlobalIds;if(t.length===0)throw new Error("NodeLabelFramePass: at least one shape must be provided");this.gl=n,this.shapeUniforms=Xn(t),this.hasAttributeData=Object.keys(xn(t,r).offsets).length>0,this.vertexShader=qr(n,ch(t,r,i)),this.fragmentShader=jr(n,dh),this.program=Vr(n,[this.vertexShader,this.fragmentShader]);var o=["u_cameraAngle","u_nodeDataTexture","u_nodeDataTextureWidth","u_frameTextureWidth","u_frameTextureHeight","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"].concat(X(this.shapeUniforms.map(function(m){return m.name}))),s=$(o),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;this.uniformLocations[d]=n.getUniformLocation(this.program,d)}}catch(m){s.e(m)}finally{s.f()}var c=a.FLOATS_PER_POINT*4;this.vao=n.createVertexArray(),this.buffer=n.createBuffer(),n.bindVertexArray(this.vao),n.bindBuffer(n.ARRAY_BUFFER,this.buffer);var u=$([["a_nodeIndex",0],["a_positionMode",4],["a_labelAngle",8]]),f;try{for(u.s();!(f=u.n()).done;){var g=ae(f.value,2),h=g[0],p=g[1],v=n.getAttribLocation(this.program,h);v>=0&&(n.enableVertexAttribArray(v),n.vertexAttribPointer(v,1,n.FLOAT,!1,c,p))}}catch(m){u.e(m)}finally{u.f()}n.bindVertexArray(null)}return J(a,[{key:"run",value:function(e,t,r,i,o){if(t!==0){var s=this.gl;s.useProgram(this.program),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferData(s.ARRAY_BUFFER,e.subarray(0,t*a.FLOATS_PER_POINT),s.DYNAMIC_DRAW);var l=this.uniformLocations;s.uniform1f(l.u_cameraAngle,i.cameraAngle),s.uniform1i(l.u_nodeDataTexture,i.nodeDataTextureUnit),s.uniform1i(l.u_nodeDataTextureWidth,i.nodeDataTextureWidth),s.uniform1f(l.u_frameTextureWidth,r.getTextureWidth()),s.uniform1f(l.u_frameTextureHeight,r.getTextureHeight()),this.hasAttributeData&&o&&(o.bind(Ft),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Ft),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var d=$(this.shapeUniforms),c;try{for(d.s();!(c=d.n()).done;){var u=c.value;Zr(s,this.uniformLocations[u.name],u)}}catch(f){d.e(f)}finally{d.f()}r.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,t),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var e=this.gl;e.deleteProgram(this.program),e.deleteShader(this.vertexShader),e.deleteShader(this.fragmentShader),e.deleteBuffer(this.buffer),e.deleteVertexArray(this.vao)}}])})();D(_s,"FLOATS_PER_POINT",3);function Ts(a,n,e,t,r){var i,o=t.label,s=o===void 0?{}:o,l=t.shapes;if(l.length===0)throw new Error("createNodeProgram: at least one shape must be provided in 'shapes'");var d={},c=[],u;l.forEach(function(T,w){var S=wu(T);w===0&&(u=S),d[T.name]=w,c[w]=Vn(S)});var f=X(t.layers),g=ns({shapes:l,layers:f,shapeGlobalIds:l.length>1?c:void 0,antialias:r}),h=lh(a,null,e,{label:s}),p=Zu(a,null,e,{shapes:l,layers:f,getAttributeTexture:function(){return E.getAttributeTexture()},label:s,shapeGlobalIds:l.length>1?c:void 0}),v=eh(a,n,e,{label:s}),m=t.labelAttachments&&Object.keys(t.labelAttachments).length>0?Wu(a,null,e,{label:s}):null,b=new _s(a,{shapes:l,layers:f,shapeGlobalIds:l.length>1?c:void 0}),y=Ya(l,f),_=Je(y),x=(i=(function(T){function w(S,C,A){var R;Q(this,w),R=fe(this,w,[S,C,A]),D(R,"layerLifecycles",new Map),D(R,"layersNeedingRegeneration",new Set),D(R,"attrDescriptors",[]),R._pickingBuffer=C;var L=x.layerTextures.get(S);L||(L=new ja(S,_),x.layerTextures.set(S,L)),R.layerAttributeTexture=L;var k=x.textureRefCounts.get(S)||0;x.textureRefCounts.set(S,k+1),R.packedAttributeData=new Float32Array(_.floatsPerItem),f.forEach(function(z,N){if(z.lifecycle){var I={gl:S,renderer:{refresh:function(){return A.refresh()}},getUniformLocation:function(q){return S.getUniformLocation(R.normalProgram.program,q)},requestShaderRegeneration:function(){R.layersNeedingRegeneration.add(N)},requestRefresh:function(){A.refresh()}},G=z.lifecycle(I);R.layerLifecycles.set(N,G)}}),R.layerLifecycles.forEach(function(z){var N;(N=z.init)===null||N===void 0||N.call(z)});var F=new Map;return R.layerLifecycles.forEach(function(z,N){z.getAttributeData&&F.set(N,z)}),R.attrDescriptors=Va(y,_,F),R}return ge(w,T),J(w,[{key:"getDefinition",value:function(){var C=WebGL2RenderingContext,A=C.FLOAT,R=C.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:g.vertexShader,FRAGMENT_SHADER_SOURCE:g.fragmentShader,METHOD:R,UNIFORMS:g.uniforms,ATTRIBUTES:g.attributes,CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:A}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"maybeRegenerateShaders",value:function(){var C=this;if(this.layersNeedingRegeneration.size!==0){f=f.map(function(N,I){if(C.layersNeedingRegeneration.has(I)){var G=C.layerLifecycles.get(I);if(G!=null&&G.regenerate){var M=G.regenerate();return O(O({},M),{},{lifecycle:N.lifecycle})}}return N}),this.layersNeedingRegeneration.clear(),g=ns({shapes:l,layers:f,shapeGlobalIds:l.length>1?c:void 0,antialias:this.renderer.getSetting("antialiasNodes")});var A=this.normalProgram.gl,R=this.normalProgram,L=R.program,k=R.buffer,F=R.vertexShader,z=R.fragmentShader;A.deleteProgram(L),A.deleteBuffer(k),A.deleteShader(F),A.deleteShader(z),this.normalProgram=this.getProgramInfo("normal",A,g.vertexShader,g.fragmentShader,this._pickingBuffer)}}},{key:"allocateNode",value:function(C){this.layerAttributeTexture.allocate(C)}},{key:"freeNode",value:function(C){this.layerAttributeTexture.free(C)}},{key:"getAttributeTexture",value:function(){return this.layerAttributeTexture}},{key:"uploadLayerTexture",value:function(){this.layerAttributeTexture.upload()}},{key:"process",value:function(C,A,R,L,k){var F=A*this.STRIDE;if(R.visibility==="hidden"){for(var z=F+this.STRIDE;F<z;F++)this.floats[F]=0;this.floats[A*this.STRIDE]=ms;return}this.processVisibleItem(un(C),F,R,L,k)}},{key:"processVisibleItem",value:function(C,A,R,L,k){var F,z=this.floats,N=this.ints;if(z[A++]=L,N[A++]=C,z[A++]=(F=R.opacity)!==null&&F!==void 0?F:1,_.floatsPerItem!==0){var I=this.packedAttributeData;Xa(this.attrDescriptors,R,I,R.color,this.layerLifecycles,0),this.layerAttributeTexture.updateAllAttributes(k,I)}}},{key:"setUniforms",value:function(C,A){var R=this,L=A.gl,k=A.uniformLocations;k.u_matrix&&L.uniformMatrix3fv(k.u_matrix,!1,C.matrix),k.u_sizeRatio&&L.uniform1f(k.u_sizeRatio,C.sizeRatio),k.u_correctionRatio&&L.uniform1f(k.u_correctionRatio,C.correctionRatio),k.u_pickingPadding&&L.uniform1f(k.u_pickingPadding,C.nodePickingPadding),k.u_cameraAngle&&L.uniform1f(k.u_cameraAngle,C.cameraAngle),k.u_nodeDataTexture&&L.uniform1i(k.u_nodeDataTexture,C.nodeDataTextureUnit),k.u_nodeDataTextureWidth&&L.uniform1i(k.u_nodeDataTextureWidth,C.nodeDataTextureWidth),k.u_layerAttributeTexture&&(this.layerAttributeTexture.bind(Ft),L.uniform1i(k.u_layerAttributeTexture,Ft)),k.u_layerAttributeTextureWidth&&L.uniform1i(k.u_layerAttributeTextureWidth,this.layerAttributeTexture.getTextureWidth()),k.u_layerAttributeTexelsPerNode&&L.uniform1i(k.u_layerAttributeTexelsPerNode,this.layerAttributeTexture.getTexelsPerItem()),l.forEach(function(F){F.uniforms.forEach(function(z){R.setTypedUniform(z,A)})}),f.forEach(function(F){F.uniforms.forEach(function(z){R.setTypedUniform(z,A)})})}},{key:"render",value:function(C,A,R){this.maybeRegenerateShaders(),_e(w,"render",this,3)([C,A,R])}},{key:"renderProgram",value:function(C,A){var R=A.gl,L=A.program;R.useProgram(L),A===this.normalProgram&&this.layerLifecycles.forEach(function(k){var F;(F=k.beforeRender)===null||F===void 0||F.call(k)}),_e(w,"renderProgram",this,3)([C,A])}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(R){var L;(L=R.kill)===null||L===void 0||L.call(R)}),this.layerLifecycles.clear();var C=this.normalProgram.gl,A=(x.textureRefCounts.get(C)||1)-1;A<=0?(this.layerAttributeTexture.kill(),x.layerTextures.delete(C),x.textureRefCounts.delete(C)):x.textureRefCounts.set(C,A),_e(w,"kill",this,3)([])}}])})(Vt),D(i,"layerTextures",new WeakMap),D(i,"textureRefCounts",new WeakMap),i),E=new x(a,null,e);return{nodeProgram:E,labelProgram:h,backdropProgram:p,labelBackgroundProgram:v,attachmentProgram:m,framePass:b,shapeSlug:u,shapeNameToIndex:l.length>1?d:void 0,shapeGlobalIds:l.length>1?c:void 0}}var It=6;function Kn(a){var n=a.offsets,e=a.specs,t=a.floatsPerItem,r=Object.keys(n);if(r.length===0||t===0)return{uniformDeclarations:"",uniformNames:[],vertexVaryingDeclarations:"",fragmentVaryingDeclarations:"",fetchCode:"",varyingAssignments:""};var i=`
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`,o=["u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"],s=r.map(function(g){var h=e[g].size===1?"float":"vec".concat(e[g].size);return"".concat(h," v_").concat(g,";")}),l=s.map(function(g){return"out ".concat(g)}).join(`
`),d=s.map(function(g){return"in ".concat(g)}).join(`
`),c=vn(a,{varPrefix:"attr",baseTexelExpr:"edgeIdx * u_edgeAttributeTexelsPerEdge",textureWidthUniform:"u_edgeAttributeTextureWidth",textureSamplerUniform:"u_edgeAttributeTexture"}),u=c.fetchCode,f=c.varyingAssignments;return{uniformDeclarations:i,uniformNames:o,vertexVaryingDeclarations:l,fragmentVaryingDeclarations:d,fetchCode:u,varyingAssignments:f}}function uh(a){return`
float findSourceClampT_`.concat(a,`(vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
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
    vec2 pos = path_`).concat(a,`_position(mid, source, target);
    vec2 localPos = rot * ((pos - source) / nodeExtent);
    float sdf = querySDF(sourceShapeId, localPos, effectiveSize);
    if (sdf < 0.0) lo = mid;
    else hi = mid;
  }

  float pathLen = path_`).concat(a,`_length(source, target);
  float marginT = (margin * u_correctionRatio / u_sizeRatio) / pathLen;
  return (lo + hi) * 0.5 + marginT;
}
`)}function hh(a){return`
float findTargetClampT_`.concat(a,`(vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  float lo = 0.5, hi = 1.0;
  float nodeExtent = targetSize * u_correctionRatio / u_sizeRatio * 2.0;
  float effectiveSize = 1.0 - u_correctionRatio / nodeExtent;

  // See findSourceClampT_ for the rotation rationale.
  float ca = u_cameraAngle * (1.0 - targetRotateAlign);
  float rc = cos(ca), rs = sin(ca);
  mat2 rot = mat2(rc, -rs, rs, rc);

  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 pos = path_`).concat(a,`_position(mid, source, target);
    vec2 localPos = rot * ((pos - target) / nodeExtent);
    float sdf = querySDF(targetShapeId, localPos, effectiveSize);
    if (sdf < 0.0) hi = mid;
    else lo = mid;
  }

  float pathLen = path_`).concat(a,`_length(source, target);
  float marginT = (margin * u_correctionRatio / u_sizeRatio) / pathLen;
  return (lo + hi) * 0.5 - marginT;
}
`)}function Es(a){return`
// Auto-generated numerical tangent (from position via finite differences)
vec2 path_`.concat(a,`_tangent(float t, vec2 source, vec2 target) {
  float epsilon = 0.001;
  float t1 = max(0.0, t - epsilon);
  float t2 = min(1.0, t + epsilon);
  vec2 p1 = path_`).concat(a,`_position(t1, source, target);
  vec2 p2 = path_`).concat(a,`_position(t2, source, target);
  return normalize(p2 - p1);
}

// Auto-generated normal (perpendicular to tangent)
vec2 path_`).concat(a,`_normal(float t, vec2 source, vec2 target) {
  vec2 tangent = path_`).concat(a,`_tangent(t, source, target);
  return vec2(-tangent.y, tangent.x);
}
`)}function fh(a){return`
// Auto-generated path length (samples position 16 times)
float path_`.concat(a,`_length(vec2 source, vec2 target) {
  float len = 0.0;
  vec2 prev = path_`).concat(a,`_position(0.0, source, target);
  for (int i = 1; i <= 16; i++) {
    float t = float(i) / 16.0;
    vec2 curr = path_`).concat(a,`_position(t, source, target);
    len += length(curr - prev);
    prev = curr;
  }
  return len;
}
`)}function gh(a){return`
// Auto-generated closest_t (coarse sample + ternary search)
float path_`.concat(a,`_closest_t(vec2 p, vec2 source, vec2 target) {
  // Coarse search: find best among 10 samples
  float bestT = 0.0;
  float bestDist = 1e10;
  for (int i = 0; i <= 10; i++) {
    float t = float(i) / 10.0;
    vec2 pos = path_`).concat(a,`_position(t, source, target);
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
    float d1 = length(p - path_`).concat(a,`_position(mid1, source, target));
    float d2 = length(p - path_`).concat(a,`_position(mid2, source, target));
    if (d1 < d2) {
      hi = mid2;
    } else {
      lo = mid1;
    }
  }
  return (lo + hi) * 0.5;
}
`)}function ph(a){return`
// Auto-generated signed distance (via closest_t + normal)
float path_`.concat(a,`_distance(vec2 p, vec2 source, vec2 target) {
  float closestT = path_`).concat(a,`_closest_t(p, source, target);
  vec2 closest = path_`).concat(a,`_position(closestT, source, target);
  vec2 diff = p - closest;
  float dist = length(diff);
  if (dist < 0.0001) return 0.0;

  // Get normal at closest point
  vec2 normal = path_`).concat(a,`_normal(closestT, source, target);
  return dist * sign(dot(diff, normal));
}
`)}function vh(a){return`
// Auto-generated t_at_distance (binary search)
float path_`.concat(a,`_t_at_distance(float targetDist, vec2 source, vec2 target) {
  if (targetDist <= 0.0) return 0.0;

  float totalLen = path_`).concat(a,`_length(source, target);
  if (targetDist >= totalLen) return 1.0;

  // Binary search for t
  float lo = 0.0, hi = 1.0;
  for (int i = 0; i < 12; i++) {
    float mid = (lo + hi) * 0.5;

    // Compute arc length from 0 to mid
    float arcLen = 0.0;
    vec2 prev = path_`).concat(a,`_position(0.0, source, target);
    for (int j = 1; j <= 8; j++) {
      float t = mid * float(j) / 8.0;
      vec2 curr = path_`).concat(a,`_position(t, source, target);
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
`)}function $a(a,n){var e=new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(n,"\\s*\\("));return e.test(a)}function Ss(a,n){var e=[];return $a(n,"path_".concat(a,"_length"))||e.push(fh(a)),$a(n,"path_".concat(a,"_closest_t"))||e.push(gh(a)),$a(n,"path_".concat(a,"_distance"))||e.push(ph(a)),$a(n,"path_".concat(a,"_t_at_distance"))||e.push(vh(a)),e.length>0?`
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(e.join(`
`)):""}function ws(a){var n,e,t,r=a.paths,i=a.layers,o=(n=a.extremities)!==null&&n!==void 0?n:[];if(r.length===0)throw new Error("At least one path is required in 'paths'");if(i.length===0)throw new Error("At least one layer is required in 'layers'");var s=(e=a.defaultHead)!==null&&e!==void 0?e:"none",l=(t=a.defaultTail)!==null&&t!==void 0?t:"none";return{paths:r,extremities:o,layers:i,path:r[0],layer:i[0],defaultHead:s,defaultTail:l}}var As=WebGL2RenderingContext,jn=As.FLOAT,is=As.UNSIGNED_BYTE;function mh(a,n,e){var t=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"]),r=new Set(t);return a.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),n.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),e.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),Array.from(r)}function Qr(a){var n=new Set,e=[],t=$(a),r;try{for(t.s();!(r=t.n()).done;){var i=r.value;n.has(i.name)||(n.add(i.name),e.push("// Path: ".concat(i.name)),e.push(i.glsl),e.push(Es(i.name)),e.push(Ss(i.name,i.glsl)))}}catch(o){t.e(o)}finally{t.f()}return e.join(`

`)}function bh(a){var n=[],e=$(a),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;n.push("// Extremity: ".concat(r.name)),n.push(r.glsl)}}catch(i){e.e(i)}finally{e.f()}return n.join(`

`)}var yh=[{queryName:"queryPathPosition",pathFunc:"position",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathTangent",pathFunc:"tangent",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathNormal",pathFunc:"normal",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathLength",pathFunc:"length",returnType:"float",params:"vec2 source, vec2 target",args:"source, target"},{queryName:"queryPathClosestT",pathFunc:"closest_t",returnType:"float",params:"vec2 p, vec2 source, vec2 target",args:"p, source, target"}];function xh(a,n){var e=n.queryName,t=n.pathFunc,r=n.returnType,i=n.params,o=n.args;if(a.length===1)return"".concat(r," ").concat(e,"(int pathId, ").concat(i,`) {
  return path_`).concat(a[0].name,"_").concat(t,"(").concat(o,`);
}`);var s=a.map(function(l,d){return"    case ".concat(d,": return path_").concat(l.name,"_").concat(t,"(").concat(o,");")}).join(`
`);return"".concat(r," ").concat(e,"(int pathId, ").concat(i,`) {
  switch (pathId) {
`).concat(s,`
    default: return path_`).concat(a[0].name,"_").concat(t,"(").concat(o,`);
  }
}`)}function Jr(a){return yh.map(function(n){return xh(a,n)}).join(`

`)}function _h(a){if(a.length===1)return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  return extremity_`.concat(a[0].name,`(uv, lengthRatio, widthRatio);
}`);var n=a.map(function(e,t){return"    case ".concat(t,": return extremity_").concat(e.name,"(uv, lengthRatio, widthRatio);")}).join(`
`);return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  switch (extremityId) {
`.concat(n,`
    default: return extremity_`).concat(a[0].name,`(uv, lengthRatio, widthRatio);
  }
}`)}function Th(a){var n=[],e=$(a),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;n.push(uh(r.name)),n.push(hh(r.name))}}catch(s){e.e(s)}finally{e.f()}if(a.length===1)n.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  return findSourceClampT_`.concat(a[0].name,`(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  return findTargetClampT_`).concat(a[0].name,`(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
}`));else{var i=a.map(function(s,l){return"    case ".concat(l,": return findSourceClampT_").concat(s.name,"(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);")}).join(`
`),o=a.map(function(s,l){return"    case ".concat(l,": return findTargetClampT_").concat(s.name,"(source, target, targetSize, targetShapeId, targetRotateAlign, margin);")}).join(`
`);n.push(`
float queryFindSourceClampT(int pathId, vec2 source, float sourceSize, int sourceShapeId, float sourceRotateAlign, vec2 target, float margin) {
  switch (pathId) {
`.concat(i,`
    default: return findSourceClampT_`).concat(a[0].name,`(source, sourceSize, sourceShapeId, sourceRotateAlign, target, margin);
  }
}

float queryFindTargetClampT(int pathId, vec2 source, vec2 target, float targetSize, int targetShapeId, float targetRotateAlign, float margin) {
  switch (pathId) {
`).concat(o,`
    default: return findTargetClampT_`).concat(a[0].name,`(source, target, targetSize, targetShapeId, targetRotateAlign, margin);
  }
}`))}return n.join(`

`)}function Eh(a,n,e,t,r){var i=Je([].concat(X(a),X(e))),o=Kn(i),s=xn(t,r),l=Object.keys(s.offsets),d=function(T){var w=s.specs[T].size;return w===1?"float":"vec".concat(w)},c=l.map(function(E){return"".concat(d(E)," v_source_").concat(E,`;
`).concat(d(E)," v_target_").concat(E,";")}).join(`
`),u=vn(s,{varPrefix:"srcNodeAttr",baseTexelExpr:"srcIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_source_"}),f=vn(s,{varPrefix:"tgtNodeAttr",baseTexelExpr:"tgtIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_target_"}),g=l.map(function(E){return"".concat(d(E)," g_").concat(E,";")}).join(`
`),h=l.map(function(E){return"  g_".concat(E," = v_source_").concat(E,";")}).join(`
`),p=l.map(function(E){return"  g_".concat(E," = v_target_").concat(E,";")}).join(`
`),v=new Set,m=[],b=function(T){v.has(T.name)||(v.add(T.name),m.push("uniform ".concat(T.type," ").concat(T.name,";")))};a.forEach(function(E){return E.uniforms.forEach(b)}),n.forEach(function(E){return E.uniforms.forEach(b)});var y=n.map(function(E){return ve(E.widthFactor)}).join(", "),_=Math.max.apply(Math,X(a.map(function(E){return E.minBodyLengthRatio||0}))),x=`#version 300 es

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
`).concat(m.join(`
`),`

// Path attribute varyings \u2014 assigned so path functions can read them as globals
`).concat(o.vertexVaryingDeclarations,`

// Node size varyings \u2014 read by path functions like loop
out float v_sourceNodeSize;
out float v_targetNodeSize;

// Node shape attributes per endpoint, and the ones querySDF reads
`).concat(c,`
`).concat(g,`

// Scattered output written to the edge-frame texel: [tStart, tEnd, straightenFactor, pathLength]
out vec4 v_clamp;

// Extremity width factor array (needed for extremityScale computation)
const float EXTREMITY_WIDTH_FACTORS[`).concat(n.length,"] = float[](").concat(y,`);

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(bt,`
`).concat(jt,`

// Shape SDFs for node boundary clamping
`).concat(Au(),`
`).concat(Ru(new Set(l)),`

// Path functions
`).concat(Qr(a),`
`).concat(Jr(a),`
`).concat(Th(a),`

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
`).concat(u.fetchCode,`
`).concat(u.varyingAssignments,`
`).concat(f.fetchCode,`
`).concat(f.varyingAssignments,`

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
  float minBodyLengthRatio = `).concat(ve(_),`;

  // Thickness in WebGL units (needed to compute clamping margin and extremity lengths)
  float pixelsThickness = max(a_thickness, u_minEdgeThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // SDF clamping: find where the edge body meets the node boundaries. Always
  // searched (ungated) so labels get a true boundary clamp; the body re-applies
  // its extremity gating in-shader.
`).concat(h,`
  float tStart = queryFindSourceClampT(pathId, a_source, a_sourceSize, int(a_sourceShapeId), a_sourceRotateAlign, a_target, 0.0);
`).concat(p,`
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
`).concat(h,`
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
`).concat(p,`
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
`);return x}var Oa=0,os=1,Ba=2;function Sh(a,n,e){var t=[];e&&(t.push([Oa,0,-1],[Oa,0,1]),t.push([Oa,1,-1],[Oa,1,1]));for(var r=0;r<=a;r++){var i=r/a;t.push([os,i,-1],[os,i,1])}return n&&(t.push([Ba,0,-1],[Ba,0,1]),t.push([Ba,1,-1],[Ba,1,1])),{data:t,attributes:[{name:"a_zone",size:1,type:jn},{name:"a_zoneT",size:1,type:jn},{name:"a_side",size:1,type:jn}],verticesPerEdge:t.length}}function wh(a,n,e,t){var r=Je([].concat(X(a),X(e))),i=Kn(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture"]),s=new Set,l=[],d=function(m){!o.has(m.name)&&!s.has(m.name)&&(s.add(m.name),l.push("uniform ".concat(m.type," ").concat(m.name,";")))};a.forEach(function(v){return v.uniforms.forEach(d)}),n.forEach(function(v){return v.uniforms.forEach(d)}),e.forEach(function(v){return v.uniforms.forEach(d)});var c=t.map(function(v){var m=v.size===1?"float":"vec".concat(v.size);return"in ".concat(m," ").concat(v.name,";")}).join(`
`),u=n.map(function(v){return ve(v.widthFactor)}).join(", "),f=Math.max.apply(Math,X(a.map(function(v){return v.minBodyLengthRatio||0}))),g=e.some(function(v){return v.needsNodeColors}),h=a.some(function(v){return v.needsNodeSize}),p=`#version 300 es

// Constant attributes (per vertex)
`.concat(c,`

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
`).concat(h?`
out float v_sourceNodeSize;  // Source node size (mirrored in labels/generator.ts as plain float)
out float v_targetNodeSize;  // Target node size (mirrored in labels/generator.ts as plain float)`:"",`
`).concat(g?`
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
const float EXTREMITY_WIDTH_FACTORS[`).concat(n.length,"] = float[](").concat(u,`);

// All path functions
`).concat(Qr(a),`

// Path selector functions
`).concat(Jr(a),`

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(bt,`
`).concat(g?Fu:"",`
// Per-edge clamp from the frame-pass (tStart, tEnd, straightenFactor, pathLength)
`).concat(yn,`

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
`).concat(h?`
  // Assign node size varyings early (path functions like loops need them during clamping)
  v_sourceNodeSize = srcNodeData.z;
  v_targetNodeSize = tgtNodeData.z;`:"",`
`).concat(g?`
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
  float minBodyLengthRatio = `).concat(ve(f),`;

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
`);return p}function Ah(a,n,e,t){var r=Je([].concat(X(a),X(e))),i=Kn(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding"]),s=new Set,l=[],d=function(b){!o.has(b.name)&&!s.has(b.name)&&(s.add(b.name),l.push("uniform ".concat(b.type," ").concat(b.name,";")))};a.forEach(function(m){return m.uniforms.forEach(d)}),n.forEach(function(m){return m.uniforms.forEach(d)}),e.forEach(function(m){return m.uniforms.forEach(d)});var c=n.map(function(m){var b;return ve((b=m.baseRatio)!==null&&b!==void 0?b:.5)}).join(", "),u=function(b){var y,_;return n.length>1?"EXTREMITY_BASE_RATIOS[".concat(b,"]"):ve((y=(_=n[0])===null||_===void 0?void 0:_.baseRatio)!==null&&y!==void 0?y:.5)},f=n.some(function(m){return at(m.length)?!0:m.length>0}),g=e.some(function(m){return m.needsNodeColors}),h=a.some(function(m){return m.needsNodeSize}),p=e.map(function(m,b){return"  // Layer ".concat(b+1,": ").concat(m.name,`
  color = blendOver(color, layer_`).concat(m.name,"(context));")}).join(`

`),v=`#version 300 es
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
`.concat(h?`
in float v_sourceNodeSize;   // Source node size (mirrored in labels/generator.ts as plain float)
in float v_targetNodeSize;   // Target node size (mirrored in labels/generator.ts as plain float)`:"",`
`).concat(g?`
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

`).concat(n.length>1?`// Base ratio array for extremities (shared pool for head/tail)
const float EXTREMITY_BASE_RATIOS[`.concat(n.length,"] = float[](").concat(c,");"):"",`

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
`).concat(Qr(a),`

// Path selector functions
`).concat(Jr(a),`

// All extremity functions
`).concat(bh(n),`

// Extremity SDF selector (shared pool for head/tail)
`).concat(_h(n),`

// Layer functions
`).concat(e.map(function(m){return m.glsl}).join(`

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
`).concat(a.every(function(m){return m.linearParameterization})?`  // All paths have linear parameterization: t maps directly to arc distance
  context.distanceFromSource = pathTNorm * visibleLength;
  context.distanceToTarget = (1.0 - pathTNorm) * visibleLength;`:a.every(function(m){return!m.linearParameterization})?`  // No paths have linear parameterization: use numerical integration
  context.distanceFromSource = computeArcLengthMulti(v_pathId, v_tStart, pathT, v_source, v_target, 16);
  context.distanceToTarget = computeArcLengthMulti(v_pathId, pathT, v_tEnd, v_source, v_target, 16);`:`  // Mixed parameterization: use analytical for linear paths, numerical for others
  if (`.concat(a.filter(function(m){return m.linearParameterization}).map(function(m){return"v_pathId == ".concat(a.indexOf(m))}).join(" || "),`) {
    context.distanceFromSource = pathTNorm * visibleLength;
    context.distanceToTarget = (1.0 - pathTNorm) * visibleLength;
  } else {
    context.distanceFromSource = computeArcLengthMulti(v_pathId, v_tStart, pathT, v_source, v_target, 16);
    context.distanceToTarget = computeArcLengthMulti(v_pathId, pathT, v_tEnd, v_source, v_target, 16);
  }`),`

  // Compute SDF based on zone using extremity selector (shared pool)
  float bodySDF = distFromCenter - halfThickness;
  float finalSDF;

`).concat(f?`  // Base ratios, from baseRatioLookup
  float headBaseRatio = `.concat(u("v_headId"),`;
  float tailBaseRatio = `).concat(u("v_tailId"),`;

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

`).concat(p,`

    // Mix with transparent to fade both color AND alpha (pre-multiplied alpha for correct blending)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);return v}function Rh(a,n,e){var t=at(n.length)?!0:n.length>0,r=at(e.length)?!0:e.length>0;if(a.generateConstantData){var i=a.generateConstantData();return{data:i.data,attributes:i.attributes,verticesPerEdge:i.verticesPerEdge}}return Sh(a.segments,t,r)}function ss(a){var n,e=ws(a),t=e.paths,r=e.extremities,i=e.layers,o=(n=a.antialias)!==null&&n!==void 0?n:!0,s=new Map,l=new Map,d=new Map,c=$(t),u;try{for(c.s();!(u=c.n()).done;){var f=u.value,g=$(r),h;try{for(g.s();!(h=g.n()).done;){var p=h.value,v=$(r),m;try{for(v.s();!(m=v.n()).done;){var b=m.value,y="".concat(f.name,":").concat(p.name,":").concat(b.name),_=Rh(f,p,b);s.set(y,_.verticesPerEdge),l.set(y,_.data);var x=$(_.attributes),E;try{for(x.s();!(E=x.n()).done;){var T=E.value;d.has(T.name)||d.set(T.name,T)}}catch(V){x.e(V)}finally{x.f()}}}catch(V){v.e(V)}finally{v.f()}}}catch(V){g.e(V)}finally{g.f()}}}catch(V){c.e(V)}finally{c.f()}var w=Array.from(d.values()),S={};w.forEach(function(V,Z){S[V.name]=Z});var C=0,A="",R=$(s),L;try{for(R.s();!(L=R.n()).done;){var k=ae(L.value,2),F=k[0],z=k[1];z>C&&(C=z,A=F)}}catch(V){R.e(V)}finally{R.f()}var N=l.get(A)||[],I=A.split(":"),G=ae(I,1),M=G[0],q=t.find(function(V){return V.name===M}),H=[];q!=null&&q.generateConstantData?H=q.generateConstantData().attributes:H=[{name:"a_zone"},{name:"a_zoneT"},{name:"a_side"}];var K=N.map(function(V){var Z=new Array(w.length).fill(0);return H.forEach(function(et,Fe){var ct=S[et.name];ct!==void 0&&Fe<V.length&&(Z[ct]=V[Fe])}),Z});return{vertexShader:wh(t,r,i,w),fragmentShader:Ah(t,r,i,o),uniforms:mh(t,r,i),attributes:Dh(),verticesPerEdge:C,constantData:K,constantAttributes:w,vertexCountsPerCombination:s,constantDataPerCombination:l}}function Dh(a,n,e){return[{name:"a_edgeIndex",size:1,type:jn},{name:"a_color",size:4,type:is,normalized:!0},{name:"a_id",size:4,type:is,normalized:!0},{name:"a_opacity",size:1,type:jn}]}var kh=`#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`,Lh=(function(){function a(n,e){Q(this,a),D(this,"uniformLocations",{});var t=e.paths,r=e.extremities,i=e.layers,o=e.nodeShapes,s=e.nodeLayers;this.gl=n,this.hasAttributeData=Je([].concat(X(t),X(i))).floatsPerItem>0,this.hasNodeAttributeData=Object.keys(xn(o,s).offsets).length>0,this.vertexShader=qr(n,Eh(t,r,i,o,s)),this.fragmentShader=jr(n,kh),this.program=Vr(n,[this.vertexShader,this.fragmentShader]);var l=new Set;this.customUniforms=[];for(var d=0,c=[].concat(X(t),X(r));d<c.length;d++){var u=c[d],f=$(u.uniforms),g;try{for(f.s();!(g=f.n()).done;){var h=g.value;l.has(h.name)||(l.add(h.name),this.customUniforms.push(h))}}catch(y){f.e(y)}finally{f.f()}}var p=["u_sizeRatio","u_correctionRatio","u_cameraAngle","u_minEdgeThickness","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode","u_frameTextureWidth","u_frameTextureHeight"].concat(X(this.customUniforms.map(function(y){return y.name}))),v=$(p),m;try{for(v.s();!(m=v.n()).done;){var b=m.value;this.uniformLocations[b]=n.getUniformLocation(this.program,b)}}catch(y){v.e(y)}finally{v.f()}this.vao=n.createVertexArray()}return J(a,[{key:"run",value:function(e,t,r,i,o){if(r!==0){var s=this.gl,l=this.uniformLocations;s.useProgram(this.program),s.bindVertexArray(this.vao),l.u_sizeRatio&&s.uniform1f(l.u_sizeRatio,e.sizeRatio),l.u_correctionRatio&&s.uniform1f(l.u_correctionRatio,e.correctionRatio),l.u_cameraAngle&&s.uniform1f(l.u_cameraAngle,e.cameraAngle),l.u_minEdgeThickness&&s.uniform1f(l.u_minEdgeThickness,e.minEdgeThickness),l.u_nodeDataTexture&&s.uniform1i(l.u_nodeDataTexture,e.nodeDataTextureUnit),l.u_nodeDataTextureWidth&&s.uniform1i(l.u_nodeDataTextureWidth,e.nodeDataTextureWidth),l.u_edgeDataTexture&&s.uniform1i(l.u_edgeDataTexture,e.edgeDataTextureUnit),l.u_edgeDataTextureWidth&&s.uniform1i(l.u_edgeDataTextureWidth,e.edgeDataTextureWidth),l.u_frameTextureWidth&&s.uniform1f(l.u_frameTextureWidth,t.getTextureWidth()),l.u_frameTextureHeight&&s.uniform1f(l.u_frameTextureHeight,t.getTextureHeight()),this.hasAttributeData&&i&&(i.bind(It),l.u_edgeAttributeTexture&&s.uniform1i(l.u_edgeAttributeTexture,It),l.u_edgeAttributeTextureWidth&&s.uniform1i(l.u_edgeAttributeTextureWidth,i.getTextureWidth()),l.u_edgeAttributeTexelsPerEdge&&s.uniform1i(l.u_edgeAttributeTexelsPerEdge,i.getTexelsPerItem())),this.hasNodeAttributeData&&o&&(o.bind(Ft),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Ft),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var d=$(this.customUniforms),c;try{for(d.s();!(c=d.n()).done;){var u=c.value;Zr(s,this.uniformLocations[u.name],u)}}catch(f){d.e(f)}finally{d.f()}t.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,r),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var e=this.gl;e.deleteProgram(this.program),e.deleteShader(this.vertexShader),e.deleteShader(this.fragmentShader),e.deleteVertexArray(this.vao)}}])})();function Hn(a,n,e,t,r,i){if(a.length===1)return"".concat(t," ").concat(n,"(int pathId, ").concat(r,`) {
  return path_`).concat(a[0].name,"_").concat(e,"(").concat(i,`);
}`);var o=a.map(function(s,l){return"    case ".concat(l,": return path_").concat(s.name,"_").concat(e,"(").concat(i,");")}).join(`
`);return"".concat(t," ").concat(n,"(int pathId, ").concat(r,`) {
  switch (pathId) {
`).concat(o,`
    default: return path_`).concat(a[0].name,"_").concat(e,"(").concat(i,`);
  }
}`)}var Ch=`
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
`;function Ph(a,n){var e=ve(a),t=ve(n);return`
float computeEdgeLabelAlpha(float bodyLength, float textWidthWebGL) {
  float ratio = textWidthWebGL > 0.0001 ? min(bodyLength / textWidthWebGL, 1.0) : 1.0;
  if (ratio < `.concat(e,`) return 0.0;
  if (ratio < `).concat(t,") return (ratio - ").concat(e,") / (").concat(t," - ").concat(e,`);
  return 1.0;
}
`)}var Fh=`
float computeEdgeLabelScreenDir(int pathId, float t, vec2 source, vec2 target, mat3 matrix) {
  vec2 tangent = queryPathTangent(pathId, t, source, target);
  return (matrix * vec3(tangent, 0.0)).x < 0.0 ? -1.0 : 1.0;
}
`,Ih=`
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
`;function Rs(a){var n=a.paths,e=a.minVisibilityThreshold,t=a.fullVisibilityThreshold,r=n.some(function(s){return s.hasSharpCorners}),i=n.map(function(s){return"// --- Path: ".concat(s.name,` ---
`).concat(s.glsl,`

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(s.analyticalTangentGlsl||Es(s.name),`

// Auto-generated fallbacks for any missing path functions
`).concat(Ss(s.name,s.glsl),`

// Corner skip helpers (for paths with sharp corners like step/taxi)
`).concat(s.cornerSkipGlsl||"",`
`)}).join(`
`),o=r?`// Corner function selectors (only some paths have sharp corners)
vec2 queryGetCornerTs(int pathId, vec2 source, vec2 target) {
  switch (pathId) {
`.concat(n.map(function(s,l){return s.hasSharpCorners?"    case ".concat(l,": return path_").concat(s.name,"_getCornerTs(source, target);"):"    case ".concat(l,": return vec2(-1.0, -1.0); // No corners for ").concat(s.name)}).join(`
`),`
    default: return vec2(-1.0, -1.0);
  }
}

vec2 queryGetCornerConcavity(int pathId, vec2 source, vec2 target, float perpOffset) {
  switch (pathId) {
`).concat(n.map(function(s,l){return s.hasSharpCorners?"    case ".concat(l,": return path_").concat(s.name,"_getCornerConcavity(source, target, perpOffset);"):"    case ".concat(l,": return vec2(0.0, 0.0); // No corners for ").concat(s.name)}).join(`
`),`
    default: return vec2(0.0, 0.0);
  }
}`):"";return`
// ============================================================================
// Node data fetch (geometry texel) and per-edge clamp fetch (edge-frame texture)
// ============================================================================

`.concat(bt,`
`).concat(yn,`

// ============================================================================
// Path Functions (one block per path)
// ============================================================================

`).concat(i,`

// ============================================================================
// Path Query Selectors (dispatch by pathId)
// ============================================================================

`).concat(Hn(n,"queryPathPosition","position","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Hn(n,"queryPathTangent","tangent","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Hn(n,"queryPathNormal","normal","vec2","float t, vec2 source, vec2 target","t, source, target"),`

`).concat(Hn(n,"queryPathLength","length","float","vec2 source, vec2 target","source, target"),`

`).concat(Hn(n,"queryPathTAtDistance","t_at_distance","float","float dist, vec2 source, vec2 target","dist, source, target"),`

`).concat(o,`

// ============================================================================
// Shared helpers (body bounds, alpha ramp, screen direction, perpendicular offset)
// ============================================================================

`).concat(Ch,`
`).concat(Ph(e,t),`
`).concat(Fh,`
`).concat(Ih,`
`)}var Gh=lt.fontSize,Nh=new Map,Ds=24,ls=(Ds+1)*2;function zh(a){var n=a.paths,e=a.fontSizeMode,t=a.headLengthRatio,r=a.tailLengthRatio,i=a.minVisibilityThreshold,o=a.fullVisibilityThreshold,s=a.keepUpright,l=e==="scaled",d=Lt(),c=Je([].concat(X(n),[d])),u=Kn(c),f=`#version 300 es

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

`).concat(u.uniformDeclarations,`

out vec4 v_color;
out vec4 v_id;
out float v_alphaModifier;

const float ATLAS_FONT_SIZE = `).concat(ve(Gh),`;
const float HEAD_RATIO = `).concat(ve(t),`;
const float TAIL_RATIO = `).concat(ve(r),`;
const int RIBBON_SEGMENTS = `).concat(Ds,`;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(u.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(Rs({paths:n,minVisibilityThreshold:i,fullVisibilityThreshold:o}),`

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
`).concat(u.fetchCode,`
`).concat(u.varyingAssignments,`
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
`);return f}var Mh=`#version 300 es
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
`;function $h(a,n,e,t){var r=t.shaderConfig,i=r.paths,o=r.fontSizeMode;if(i.length===0)throw new Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");var s=Lt(),l=Je([].concat(X(i),[s])),d=Va([].concat(X(i),[s]),l),c=zh(r),u=(function(f){function g(h,p,v){var m;return Q(this,g),m=fe(this,g,[h,p,v]),D(m,"totalCount",0),D(m,"bufferCapacity",0),D(m,"edgeAttributeTexture",null),m.edgeAttributeTexture=new ja(h,l),m.packedAttributeData=new Float32Array(l.floatsPerItem),m}return ge(g,f),J(g,[{key:"getDefinition",value:function(){for(var p=WebGL2RenderingContext,v=p.FLOAT,m=p.UNSIGNED_BYTE,b=p.TRIANGLE_STRIP,y=[],_=0;_<ls;_++)y.push([_]);var x=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_resolution","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth"];return o==="scaled"&&x.push("u_zoomSizeRatio"),l.floatsPerItem>0&&x.push("u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"),{VERTICES:ls,VERTEX_SHADER_SOURCE:c,FRAGMENT_SHADER_SOURCE:Mh,METHOD:b,UNIFORMS:x,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:v},{name:"a_edgeAttrIndex",size:1,type:v},{name:"a_baseFontSize",size:1,type:v},{name:"a_totalTextWidth",size:1,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_margin",size:1,type:v},{name:"a_padding",size:1,type:v},{name:"a_color",size:4,type:m,normalized:!0},{name:"a_id",size:4,type:m,normalized:!0}],CONSTANT_ATTRIBUTES:[{name:"a_vertexIndex",size:1,type:v}],CONSTANT_DATA:y}}},{key:"processEdgeLabelBackground",value:function(p,v,m){var b=0;if(this.edgeAttributeTexture&&l.floatsPerItem>0){b=this.edgeAttributeTexture.allocate(v);var y=this.packedAttributeData;Xa(d,m.edgeAttributes,y,"",Nh,0),this.edgeAttributeTexture.updateAllAttributes(v,y)}var _=this.floats,x=this.ints,E=p*this.STRIDE;_[E++]=m.edgeIndex,_[E++]=b,_[E++]=m.baseFontSize,_[E++]=m.totalTextWidth,_[E++]=m.positionMode,_[E++]=m.margin,_[E++]=m.padding,_[E++]=m.color,x[E++]=m.id}},{key:"setUniforms",value:function(p,v){var m=v.gl,b=v.uniformLocations;if(m.uniformMatrix3fv(b.u_matrix,!1,p.matrix),m.uniform1f(b.u_sizeRatio,p.sizeRatio),m.uniform1f(b.u_correctionRatio,p.correctionRatio),m.uniform1f(b.u_pixelRatio,p.pixelRatio),m.uniform1f(b.u_cameraAngle,p.cameraAngle),m.uniform2f(b.u_resolution,p.width,p.height),b.u_nodeDataTexture!==void 0&&m.uniform1i(b.u_nodeDataTexture,p.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&m.uniform1i(b.u_nodeDataTextureWidth,p.nodeDataTextureWidth),b.u_edgeDataTexture!==void 0&&m.uniform1i(b.u_edgeDataTexture,p.edgeDataTextureUnit),b.u_edgeDataTextureWidth!==void 0&&m.uniform1i(b.u_edgeDataTextureWidth,p.edgeDataTextureWidth),b.u_edgeFrameTexture!==void 0&&m.uniform1i(b.u_edgeFrameTexture,p.edgeFrameTextureUnit),b.u_edgeFrameTextureWidth!==void 0&&m.uniform1i(b.u_edgeFrameTextureWidth,p.edgeFrameTextureWidth),o==="scaled"&&b.u_zoomSizeRatio!==void 0){var y=this.renderer.getSetting("zoomToSizeRatioFunction");m.uniform1f(b.u_zoomSizeRatio,1/y(p.zoomRatio))}this.edgeAttributeTexture&&l.floatsPerItem>0&&b.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(It),m.uniform1i(b.u_edgeAttributeTexture,It),m.uniform1i(b.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),m.uniform1i(b.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()))}},{key:"renderProgram",value:function(p,v){this.edgeAttributeTexture&&l.floatsPerItem>0&&this.edgeAttributeTexture.upload(),_e(g,"renderProgram",this,3)([p,v])}},{key:"kill",value:function(){this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),_e(g,"kill",this,3)([])}},{key:"drawWebGL",value:function(p,v){var m=v.gl;this.totalCount!==0&&m.drawArraysInstanced(m.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(p){this.totalCount=p,p>this.bufferCapacity&&(this.bufferCapacity=Math.max(p,Math.ceil(this.bufferCapacity*1.5)||10),_e(g,"reallocate",this,3)([this.bufferCapacity]))}}])})(Vt);return new u(a,n,e)}function ks(a){var n,e,t,r,i,o;return{paths:a.paths,headLengthRatio:(n=a.headLengthRatio)!==null&&n!==void 0?n:0,tailLengthRatio:(e=a.tailLengthRatio)!==null&&e!==void 0?e:0,fontSizeMode:(t=a.fontSizeMode)!==null&&t!==void 0?t:"fixed",minVisibilityThreshold:(r=a.minVisibilityThreshold)!==null&&r!==void 0?r:.7,fullVisibilityThreshold:(i=a.fullVisibilityThreshold)!==null&&i!==void 0?i:.8,keepUpright:(o=a.keepUpright)!==null&&o!==void 0?o:!0}}var Oh=lt.fontSize,Bh=17/64;function Wh(a){var n=a.paths,e=a.hasBorder,t=e===void 0?!1:e,r=a.fontSizeMode,i=r===void 0?"fixed":r,o=a.minVisibilityThreshold,s=o===void 0?.5:o,l=a.fullVisibilityThreshold,d=l===void 0?.6:l,c=a.keepUpright,u=c===void 0?!0:c,f=i==="scaled",g=n.some(function(b){return b.hasSharpCorners}),h=Lt(),p=Je([].concat(X(n),[h])),v=Kn(p),m=`#version 300 es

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
`).concat(f?"uniform float u_zoomSizeRatio;  // Zoom-based size ratio from zoomToSizeRatioFunction":"",`

// Edge path attribute texture uniforms (for curvature and other path attributes)
`).concat(v.uniformDeclarations,`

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
const float ATLAS_FONT_SIZE = `).concat(ve(Oh),`;  // Base font size used in SDF atlas
const float VERTICAL_CENTER_RATIO = `).concat(ve(Bh),`;  // Baseline to visual center ratio

// ============================================================================
// Path Attribute Variables (set in main, used by path functions)
// ============================================================================
// Path attributes are fetched from the edge attribute texture and stored in
// variables with v_ prefix (e.g., v_curvature) for path functions to access.
`).concat(v.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables (set in main, used by some path functions like loops).
// These mirror the v_sourceNodeSize / v_targetNodeSize varyings in generator.ts,
// but are plain floats here since the label shader is vertex-only.
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(Rs({paths:n,minVisibilityThreshold:s,fullVisibilityThreshold:d}),`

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
`).concat(v.fetchCode,`
`).concat(v.varyingAssignments,`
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
  `).concat(f?`// Scaled mode: font scales with zoom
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
  float readingSign = `).concat(u?"screenDir":"1.0",`;

  // Character center position relative to label center (on centerline, before curvature adjustment)
  float charCenterOffset = readingSign * (charOffsetWebGL + charAdvanceWebGL * 0.5 - textWidthWebGL * 0.5);

  // -------------------------------------------------------------------------
  // Step 6: Compute perpendicular offset based on position mode
  // -------------------------------------------------------------------------
  // Position modes: 0=over, 1=above, 2=below, 3=auto
  // Needed early for curvature-adaptive character spacing in Step 7
  float halfThickness = webGLThickness * 0.5;
  `).concat(f?`// Scaled mode: margin and text height scale with zoom (same factor as font)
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

    `).concat(g?`// -----------------------------------------------------------------------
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
    `.concat(f?"float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;":"float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * pixelToGraph;",`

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

      `).concat(g?`// Track which concave corners we've crossed to add skip distance
      bool crossedCorner1 = false;
      bool crossedCorner2 = false;
      float effectiveTargetDist = targetOffsetDist;`:"",`

      const int STEPS = 32;
      for (int i = 1; i <= STEPS; i++) {
        // Step along centerline t, from center toward target
        float stepT = centerT + searchDir * float(i) * abs(tSearchEnd - centerT) / float(STEPS);

        `).concat(g?`// Check for concave corner crossings and add skip distance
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

        `).concat(g?`if (accumDist + segDist >= effectiveTargetDist) {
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
  `).concat(f?"vec2 quadPosWebGL = quadPos * u_correctionRatio / u_sizeRatio; // Scaled mode":"vec2 quadPosWebGL = quadPos * pixelToGraph; // Fixed mode: use pixelToGraph for zoom-independent size",`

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
  `).concat(f?"float fadeWidthWebGL = FADE_WIDTH_PIXELS * u_correctionRatio / u_sizeRatio;":"float fadeWidthWebGL = FADE_WIDTH_PIXELS * pixelToGraph;",`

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
`);return m}function Uh(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=a.hasBorder,e=n===void 0?!1:n,t=`#version 300 es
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
`);return t}function Hh(a){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,e=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"fixed",t=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_sdfBufferPixels","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"];e==="scaled"&&t.push("u_zoomSizeRatio"),n&&t.push("u_borderWidth");var r=$(a),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=$(o.uniforms),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;t.includes(d.name)||t.push(d.name)}}catch(c){s.e(c)}finally{s.f()}}}catch(c){r.e(c)}finally{r.f()}return t}function qh(a){var n=a.hasBorder,e=n===void 0?!1:n,t=a.fontSizeMode,r=t===void 0?"fixed":t;return{vertexShader:Wh(a),fragmentShader:Uh({hasBorder:e}),uniforms:Hh(a.paths,e,r)}}var jh=new Map;function Vh(a){switch(a){case"over":return 0;case"above":return 1;case"below":return 2;case"auto":return 3;default:return 0}}function Xh(a,n,e,t){var r=t.color,i=t.margin,o=t.textBorder,s=ks(t),l=s.paths,d=s.fontSizeMode,c=s.minVisibilityThreshold,u=s.fullVisibilityThreshold,f=s.keepUpright,g=!!o,h=qh({paths:l,hasBorder:g,fontSizeMode:d,minVisibilityThreshold:c,fullVisibilityThreshold:u,keepUpright:f}),p=(function(v){function m(b,y,_){var x;Q(this,m),x=fe(this,m,[b,y,_]),D(x,"atlasTexture",null),D(x,"atlasNeedsUpdate",!1),D(x,"refreshTimeout",null),D(x,"labelGlyphCache",new Map),D(x,"edgeAttributeTexture",null);var E=Lt();if(x.attributeLayout=Je([].concat(X(l),[E])),x.attrDescriptors=Va([].concat(X(l),[E]),x.attributeLayout),x.edgeAttributeTexture=new ja(b,x.attributeLayout),x.packedAttributeData=new Float32Array(x.attributeLayout.floatsPerItem),x.atlasManager=new qt,x.gamma=.025,x.sdfBuffer=lt.cutoff,x.atlasTexture=b.createTexture(),!x.atlasTexture)throw new Error("EdgeLabelProgram: failed to create atlas texture");b.bindTexture(b.TEXTURE_2D,x.atlasTexture),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_S,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_T,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MAG_FILTER,b.LINEAR),b.bindTexture(b.TEXTURE_2D,null),x.atlasManager.on(qt.ATLAS_UPDATED_EVENT,function(){x.atlasNeedsUpdate=!0,x.refreshTimeout!==null&&clearTimeout(x.refreshTimeout),x.refreshTimeout=setTimeout(function(){x.refreshTimeout=null,x.renderer.refresh()},0)});var T={family:"sans-serif",weight:"normal",style:"normal"};return x.defaultFontKey=x.atlasManager.registerFont(T),x}return ge(m,v),J(m,[{key:"getDefinition",value:function(){var y=WebGL2RenderingContext,_=y.FLOAT,x=y.UNSIGNED_BYTE,E=y.TRIANGLE_STRIP,T=new Set,w=[],S=$(l),C;try{for(S.s();!(C=S.n()).done;){var A=C.value,R=$(A.attributes),L;try{for(R.s();!(L=R.n()).done;){var k=L.value,F=k.name.startsWith("a_")?k.name:"a_".concat(k.name);T.has(F)||(T.add(F),w.push({name:F,size:k.size,type:k.type}))}}catch(z){R.e(z)}finally{R.f()}}}catch(z){S.e(z)}finally{S.f()}return{VERTICES:4,VERTEX_SHADER_SOURCE:h.vertexShader,FRAGMENT_SHADER_SOURCE:h.fragmentShader,METHOD:E,UNIFORMS:h.uniforms,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:_},{name:"a_edgeAttrIndex",size:1,type:_},{name:"a_baseFontSize",size:1,type:_},{name:"a_charMetrics",size:4,type:_},{name:"a_charDims",size:4,type:_},{name:"a_texCoords",size:4,type:_},{name:"a_labelParams",size:2,type:_},{name:"a_color",size:4,type:x,normalized:!0}].concat(X(g?[{name:"a_borderColor",size:4,type:x,normalized:!0}]:[]),X(w.filter(function(z){return!["a_curvature","curvature"].includes(z.name)}))),CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:_}],CONSTANT_DATA:[[0,0],[1,0],[0,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(y,_){if(_.hidden||!_.text){this.labelGlyphCache.delete(y);return}var x=_.text,E=_.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(x,E);var T=[],w=[],S=0,C=$(x),A;try{for(C.s();!(A=C.n()).done;){var R=A.value,L=R.codePointAt(0);if(L===void 0){T.push(void 0),w.push(S);continue}var k=this.atlasManager.getGlyph(L,E);T.push(k),w.push(S),k&&(S+=k.advance)}}catch(F){C.e(F)}finally{C.f()}this.labelGlyphCache.set(y,{glyphs:T,xOffsets:w,totalWidth:S})}},{key:"processCharacter",value:function(y,_,x,E){var T,w,S,C=this.floats,A=this.STRIDE,R=y*A,L=this.labelGlyphCache.get(_.parentKey);if(!L||!L.glyphs[E]){for(var k=0;k<A;k++)C[R+k]=0;return}var F=L.glyphs[E],z=L.xOffsets[E],N=m.labelColor,I=N&&te(N)==="object"&&"color"in N&&N.color?N.color:_.color,G=Ze(I),M=R;C[M++]=_.edgeIndex,C[M++]=(T=(w=this.edgeAttributeTexture)===null||w===void 0?void 0:w.getIndex(_.parentKey))!==null&&T!==void 0?T:0,C[M++]=_.size,C[M++]=z,C[M++]=F.advance,C[M++]=L.totalWidth,C[M++]=Vh(_.position),C[M++]=F.atlasWidth,C[M++]=F.atlasHeight,C[M++]=F.bearingX,C[M++]=-F.bearingY,C[M++]=F.atlasX,C[M++]=F.atlasY,C[M++]=F.atlasWidth,C[M++]=F.atlasHeight;var q=(S=m.labelMargin)!==null&&S!==void 0?S:_.margin;if(C[M++]=q,C[M++]=0,C[M++]=G,g&&o){var H;typeof o.color=="string"?H=o.color:H=o.color.color||"#ffffff",C[M++]=Ze(H)}var K=new Set,V=$(l),Z;try{for(V.s();!(Z=V.n()).done;){var et=Z.value,Fe=$(et.attributes),ct;try{for(Fe.s();!(ct=Fe.n()).done;){var Qt=ct.value,wn=Qt.name.startsWith("a_")?Qt.name.slice(2):Qt.name;if(wn!=="curvature"&&!K.has(wn)){K.add(wn);for(var An=0;An<Qt.size;An++)C[M++]=0}}}catch(Rn){Fe.e(Rn)}finally{Fe.f()}}}catch(Rn){V.e(Rn)}finally{V.f()}}},{key:"processEdgeLabel",value:function(y,_,x){if(this.prepareLabelGlyphs(y,x),this.edgeAttributeTexture&&!x.hidden&&x.text){this.edgeAttributeTexture.allocate(y);var E=this.packedAttributeData;Xa(this.attrDescriptors,x.edgeAttributes,E,"",jh,0),this.edgeAttributeTexture.updateAllAttributes(y,E)}return _e(m,"processLabel",this,3)([y,_,x])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var y=this.normalProgram.gl,_=this.atlasManager.getTextures();if(_.length!==0){var x=_[0];y.bindTexture(y.TEXTURE_2D,this.atlasTexture),y.texImage2D(y.TEXTURE_2D,0,y.RGBA,x.width,x.height,0,y.RGBA,y.UNSIGNED_BYTE,x.data),y.bindTexture(y.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(y,_){var x=_.gl,E=_.uniformLocations,T=this.atlasManager.getTextures(),w=T.length>0?[T[0].width,T[0].height]:[1,1];if(x.uniformMatrix3fv(E.u_matrix,!1,y.matrix),x.uniform1f(E.u_sizeRatio,y.sizeRatio),x.uniform1f(E.u_correctionRatio,y.correctionRatio),x.uniform1f(E.u_pixelRatio,y.pixelRatio),x.uniform1f(E.u_cameraAngle,y.cameraAngle),x.uniform1f(E.u_sdfBufferPixels,lt.buffer),x.uniform2f(E.u_resolution,y.width,y.height),x.uniform2f(E.u_atlasSize,w[0],w[1]),x.uniform1f(E.u_gamma,this.gamma),x.uniform1f(E.u_sdfBuffer,this.sdfBuffer),x.activeTexture(x.TEXTURE0),x.bindTexture(x.TEXTURE_2D,this.atlasTexture),x.uniform1i(E.u_atlas,0),E.u_nodeDataTexture!==void 0&&x.uniform1i(E.u_nodeDataTexture,y.nodeDataTextureUnit),E.u_nodeDataTextureWidth!==void 0&&x.uniform1i(E.u_nodeDataTextureWidth,y.nodeDataTextureWidth),E.u_edgeDataTexture!==void 0&&x.uniform1i(E.u_edgeDataTexture,y.edgeDataTextureUnit),E.u_edgeDataTextureWidth!==void 0&&x.uniform1i(E.u_edgeDataTextureWidth,y.edgeDataTextureWidth),E.u_edgeFrameTexture!==void 0&&x.uniform1i(E.u_edgeFrameTexture,y.edgeFrameTextureUnit),E.u_edgeFrameTextureWidth!==void 0&&x.uniform1i(E.u_edgeFrameTextureWidth,y.edgeFrameTextureWidth),g&&o&&E.u_borderWidth!==void 0){var S=o.width/lt.buffer*this.sdfBuffer;x.uniform1f(E.u_borderWidth,S)}if(this.edgeAttributeTexture&&E.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(It),x.uniform1i(E.u_edgeAttributeTexture,It),x.uniform1i(E.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),x.uniform1i(E.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())),d==="scaled"&&E.u_zoomSizeRatio!==void 0){var C=this.renderer.getSetting("zoomToSizeRatioFunction"),A=1/C(y.zoomRatio);x.uniform1f(E.u_zoomSizeRatio,A)}}},{key:"renderProgram",value:function(y,_){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),this.edgeAttributeTexture&&this.edgeAttributeTexture.upload(),_e(m,"renderProgram",this,3)([y,_])}},{key:"registerFont",value:function(y){var _=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",x=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:y,weight:_,style:x})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"ensureGlyphsReady",value:function(y,_){var x=_||this.defaultFontKey,E=$(y),T;try{for(E.s();!(T=E.n()).done;){var w=T.value;this.atlasManager.ensureGlyphs(w,x)}}catch(S){E.e(S)}finally{E.f()}this.atlasManager.flush()}},{key:"measureLabelAtlasWidth",value:function(y,_){var x=_||this.defaultFontKey;this.atlasManager.ensureGlyphs(y,x),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var E=0,T=$(y),w;try{for(T.s();!(w=T.n()).done;){var S=w.value,C=S.codePointAt(0);if(C!==void 0){var A=this.atlasManager.getGlyph(C,x);A&&(E+=A.advance)}}}catch(R){T.e(R)}finally{T.f()}return E}},{key:"measureLabel",value:function(y,_,x){var E=this.measureLabelAtlasWidth(y,x),T=_/lt.fontSize;return{width:E*T,height:_,textHeight:_}}},{key:"kill",value:function(){var y=this.normalProgram.gl;this.refreshTimeout!==null&&(clearTimeout(this.refreshTimeout),this.refreshTimeout=null),this.atlasTexture&&(y.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),_e(m,"kill",this,3)([])}}])})(xs);return D(p,"labelColor",r),D(p,"labelMargin",i),new p(a,n,e)}function Yh(){var a=`
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;return{name:"none",glsl:a,length:0,widthFactor:1,margin:0,uniforms:[],attributes:[]}}function Ls(a,n,e,t,r,i,o){var s,l,d=ws(t),c=d.paths,u=d.layers,f=d.defaultHead,g=d.defaultTail,h=[Yh()].concat(X(d.extremities)),p={},v={};c.forEach(function(R,L){return p[R.name]=L}),h.forEach(function(R,L){return v[R.name]=L});var m=(s=v[f])!==null&&s!==void 0?s:0,b=(l=v[g])!==null&&l!==void 0?l:0,y=null,_=Je([].concat(X(c),X(u))),x=(function(R){function L(k,F,z){var N;Q(this,L),y||(y=ss({paths:c,extremities:h,layers:u,antialias:r})),N=fe(this,L,[k,F,z]),D(N,"layerLifecycles",new Map),D(N,"needsShaderRegeneration",!1),D(N,"edgeAttributeTexture",null),D(N,"layout",_),D(N,"attrDescriptors",[]),D(N,"lifecycleIndexOffset",c.length),N._pickingBuffer=F,N.edgeAttributeTexture=new ja(k,N.layout),N.packedAttributeData=new Float32Array(N.layout.floatsPerItem),u.forEach(function(G,M){if(G.lifecycle){var q={gl:k,renderer:{refresh:function(){return z.refresh()}},getUniformLocation:function(K){return k.getUniformLocation(N.normalProgram.program,K)},requestShaderRegeneration:function(){N.needsShaderRegeneration=!0},requestRefresh:function(){z.refresh()}};N.layerLifecycles.set(M,G.lifecycle(q))}}),N.layerLifecycles.forEach(function(G){var M;return(M=G.init)===null||M===void 0?void 0:M.call(G)});var I=new Map;return N.layerLifecycles.forEach(function(G,M){G.getAttributeData&&I.set(c.length+M,G)}),N.attrDescriptors=Va([].concat(X(c),X(u)),N.layout,I),N}return ge(L,R),J(L,[{key:"getAttributeTexture",value:function(){return this.edgeAttributeTexture}},{key:"resolveEdgeIds",value:function(F,z,N){var I=F,G=0,M=m,q=b,H=z?I.selfLoopPath:N&&I.parallelPath?I.parallelPath:I.path;H&&p[H]!==void 0&&(G=p[H]),I.head&&I.head!=="none"&&v[I.head]!==void 0&&(M=v[I.head]),I.tail&&I.tail!=="none"&&v[I.tail]!==void 0&&(q=v[I.tail]);var K=h[M],V=h[q];return{pathId:G,headId:M,tailId:q,headLengthRatio:at(K.length)?0:K.length,tailLengthRatio:at(V.length)?0:V.length}}},{key:"getDefinition",value:function(){var F=WebGL2RenderingContext,z=F.TRIANGLE_STRIP,N=z,I=y;return{VERTICES:I.verticesPerEdge,VERTEX_SHADER_SOURCE:I.vertexShader,FRAGMENT_SHADER_SOURCE:I.fragmentShader,METHOD:N,UNIFORMS:I.uniforms,ATTRIBUTES:I.attributes,CONSTANT_ATTRIBUTES:I.constantAttributes,CONSTANT_DATA:I.constantData}}},{key:"maybeRegenerateShaders",value:function(){var F=this;if(this.needsShaderRegeneration){this.needsShaderRegeneration=!1;var z=u.map(function(K,V){var Z=F.layerLifecycles.get(V);return Z!=null&&Z.regenerate?Z.regenerate():K});y=ss({paths:c,extremities:h,layers:z,antialias:this.renderer.getSetting("antialiasEdges")});var N=this.normalProgram.gl,I=this.normalProgram,G=I.program,M=I.buffer,q=I.vertexShader,H=I.fragmentShader;N.deleteProgram(G),N.deleteBuffer(M),N.deleteShader(q),N.deleteShader(H),this.normalProgram=this.getProgramInfo("normal",N,y.vertexShader,y.fragmentShader,this._pickingBuffer)}}},{key:"process",value:function(F,z,N,I,G,M){var q=z*this.STRIDE;if(G.visibility==="hidden"||N.visibility==="hidden"||I.visibility==="hidden"){for(var H=q+this.STRIDE;q<H;q++)this.floats[q]=0;this.floats[z*this.STRIDE]=ms;return}this.processVisibleItem(un(F),q,N,I,G,M)}},{key:"processVisibleItem",value:function(F,z,N,I,G,M){var q,H=this.floats,K=this.ints;H[z++]=M,H[z++]=Ze(G.color),K[z++]=F,H[z++]=(q=G.opacity)!==null&&q!==void 0?q:1;var V=this.packedAttributeData;Xa(this.attrDescriptors,G,V,G.color,this.layerLifecycles,this.lifecycleIndexOffset),this.edgeAttributeTexture.updateAllAttributesAtRow(M,V)}},{key:"setUniforms",value:function(F,z){var N=this,I=z.gl,G=z.uniformLocations;G.u_matrix&&I.uniformMatrix3fv(G.u_matrix,!1,F.matrix),G.u_sizeRatio&&I.uniform1f(G.u_sizeRatio,F.sizeRatio),G.u_correctionRatio&&I.uniform1f(G.u_correctionRatio,F.correctionRatio),G.u_zoomRatio&&I.uniform1f(G.u_zoomRatio,F.zoomRatio),G.u_pixelRatio&&I.uniform1f(G.u_pixelRatio,F.pixelRatio),G.u_cameraAngle&&I.uniform1f(G.u_cameraAngle,F.cameraAngle),G.u_feather&&I.uniform1f(G.u_feather,F.antiAliasingFeather),G.u_minEdgeThickness&&I.uniform1f(G.u_minEdgeThickness,F.minEdgeThickness),G.u_pickingPadding&&I.uniform1f(G.u_pickingPadding,F.edgePickingPadding),G.u_nodeDataTexture&&I.uniform1i(G.u_nodeDataTexture,F.nodeDataTextureUnit),G.u_nodeDataTextureWidth&&I.uniform1i(G.u_nodeDataTextureWidth,F.nodeDataTextureWidth),G.u_edgeDataTexture&&I.uniform1i(G.u_edgeDataTexture,F.edgeDataTextureUnit),G.u_edgeDataTextureWidth&&I.uniform1i(G.u_edgeDataTextureWidth,F.edgeDataTextureWidth),G.u_edgeFrameTexture&&I.uniform1i(G.u_edgeFrameTexture,F.edgeFrameTextureUnit),G.u_edgeFrameTextureWidth&&I.uniform1i(G.u_edgeFrameTextureWidth,F.edgeFrameTextureWidth),this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&(this.edgeAttributeTexture.bind(It),G.u_edgeAttributeTexture&&I.uniform1i(G.u_edgeAttributeTexture,It),G.u_edgeAttributeTextureWidth&&I.uniform1i(G.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),G.u_edgeAttributeTexelsPerEdge&&I.uniform1i(G.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()));var M=new Set;c.forEach(function(q){q.uniforms.forEach(function(H){M.has(H.name)||(M.add(H.name),N.setTypedUniform(H,z))})}),h.forEach(function(q){q.uniforms.forEach(function(H){M.has(H.name)||(M.add(H.name),N.setTypedUniform(H,z))})}),u.forEach(function(q){q.uniforms.forEach(function(H){M.has(H.name)||(M.add(H.name),N.setTypedUniform(H,z))})})}},{key:"render",value:function(F,z,N){this.maybeRegenerateShaders(),_e(L,"render",this,3)([F,z,N])}},{key:"renderProgram",value:function(F,z){this.layerLifecycles.forEach(function(N){var I;return(I=N.beforeRender)===null||I===void 0?void 0:I.call(N)}),_e(L,"renderProgram",this,3)([F,z])}},{key:"uploadAttributeTexture",value:function(){this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&this.edgeAttributeTexture.upload()}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(F){var z;return(z=F.kill)===null||z===void 0?void 0:z.call(F)}),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),_e(L,"kill",this,3)([])}}])})(Vt),E=h[m],T=h[b],w=O({paths:c,headLengthRatio:at(E.length)?0:E.length,tailLengthRatio:at(T.length)?0:T.length},t.label),S=ks(w),C=function(){return{labelProgram:Xh(a,null,e,w),labelBackgroundProgram:$h(a,n,e,{shaderConfig:S})}},A=new Lh(a,{paths:c,extremities:h,layers:u,nodeShapes:i,nodeLayers:o});return{edgeProgram:new x(a,null,e),createLabelPrograms:C,framePass:A}}function Kh(a){return te(a)==="object"&&"uniforms"in a&&Array.isArray(a.uniforms)}function Zh(a){return te(a)==="object"&&"uniforms"in a&&"attributes"in a&&"glsl"in a}function Qh(a){return te(a)==="object"&&"uniforms"in a&&"attributes"in a&&"segments"in a}function Jh(a){return te(a)==="object"&&"uniforms"in a&&"attributes"in a&&"length"in a}function ef(a){return te(a)==="object"&&"uniforms"in a&&"attributes"in a&&"glsl"in a}function tf(a){return te(a)==="object"&&"glsl"in a&&"name"in a&&!("uniforms"in a)}function nf(a){return te(a)==="object"&&"glsl"in a&&"name"in a&&!("uniforms"in a)}function af(a){return te(a)==="object"&&"glsl"in a&&"name"in a&&!("uniforms"in a)}function rf(a){if(Kh(a))return a;if(tf(a))return{name:a.name,glsl:a.glsl,inradiusFactor:a.inradiusFactor,uniforms:[]};throw new Error("Invalid node shape specification: ".concat(JSON.stringify(a)))}function of(a){if(Zh(a))return a;if(Fo(a))return{name:a.name,glsl:a.glsl,uniforms:[],attributes:[]};throw new Error("Invalid node layer specification: ".concat(JSON.stringify(a)))}function sf(a){if(Qh(a))return a;if(nf(a))return{name:a.name,glsl:a.glsl,segments:a.segments,uniforms:[],attributes:[]};throw new Error("Invalid edge path specification: ".concat(JSON.stringify(a)))}function lf(a){if(ef(a))return a;if(Io(a))return{name:a.name,glsl:a.glsl,uniforms:[],attributes:[]};throw new Error("Invalid edge layer specification: ".concat(JSON.stringify(a)))}function df(a){if(Jh(a))return a;if(af(a))return{name:a.name,glsl:a.glsl,length:a.length,widthFactor:a.widthFactor,margin:0,uniforms:[],attributes:[]};throw new Error("Invalid edge extremity specification: ".concat(JSON.stringify(a)))}function Cs(a){var n,e,t=(n=a?.shapes)!==null&&n!==void 0?n:Bn.shapes,r=(e=a?.layers)!==null&&e!==void 0?e:Bn.layers,i=t.map(rf),o=r.map(of);if(i.length===0)throw new Error("At least one node shape must be specified.");if(o.length===0)throw new Error("At least one node layer must be specified.");return{shapes:i,layers:o}}function cf(a){var n,e,t,r=(n=a?.paths)!==null&&n!==void 0?n:hn.paths,i=(e=a?.extremities)!==null&&e!==void 0?e:hn.extremities,o=(t=a?.layers)!==null&&t!==void 0?t:hn.layers,s=r.map(sf),l=i.map(df).filter(function(c){return c!==null}),d=o.map(lf);if(s.length===0)throw new Error("At least one edge path must be specified.");if(d.length===0)throw new Error("At least one edge layer must be specified.");return{paths:s,extremities:l,layers:d}}function Ps(a,n){var e={},t=$(a),r;try{for(t.s();!(r=t.n()).done;){var i=r.value;i.variables&&Object.assign(e,i.variables)}}catch(o){t.e(o)}finally{t.f()}return Object.assign(e,n||{}),e}function Fs(a,n,e,t,r){var i=Cs(t),o=i.shapes,s=i.layers,l=Ps(o,t?.variables),d=Ts(a,n,e,{shapes:o,layers:s,label:t?.label,backdrop:t?.backdrop,labelAttachments:t?.labelAttachments},r);return O(O({},d),{},{variables:l})}function Is(a,n,e,t,r,i){var o=cf(t),s=o.paths,l=o.extremities,d=o.layers,c=Cs(i),u=c.shapes,f=c.layers,g=Ps(s,t?.variables),h=Ls(a,n,e,{paths:s,extremities:l,layers:d,defaultHead:t?.defaultHead,defaultTail:t?.defaultTail,label:t?.label},r,u,f);return O(O({},h),{},{variables:g,paths:s})}var uf=2;function Gs(a,n,e){var t=arguments.length>3&&arguments[3]!==void 0?arguments[3]:uf,r=n.canvas,i=r.width,o=r.height,s=e.x,l=e.y,d=e.rowHeight,c=e.maxRowWidth,u={},f=[],g=$(a),h;try{for(g.s();!(h=g.n()).done;){var p=h.value,v=p.width+t,m=p.height+t;if(v>i||m>o||s+v>i&&l+d+m>o){f.push(p);continue}s+v>i&&(c=Math.max(c,s),s=0,l+=d,d=m),p.draw(n,s,l),u[p.key]={x:s,y:l,width:p.width,height:p.height},s+=v,d=Math.max(d,m)}}catch(b){g.e(b)}finally{g.f()}return c=Math.max(c,s),{atlas:u,cursor:{x:s,y:l,rowHeight:d,maxRowWidth:c},remaining:f}}function $e(a,n,e,t){var r=Object.defineProperty;try{r({},"",{})}catch{r=0}$e=function(i,o,s,l){function d(c,u){$e(i,c,function(f){return this._invoke(c,u,f)})}o?r?r(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(d("next",0),d("throw",1),d("return",2))},$e(a,n,e,t)}function Oe(){var a,n,e=typeof Symbol=="function"?Symbol:{},t=e.iterator||"@@iterator",r=e.toStringTag||"@@toStringTag";function i(g,h,p,v){var m=h&&h.prototype instanceof s?h:s,b=Object.create(m.prototype);return $e(b,"_invoke",(function(y,_,x){var E,T,w,S=0,C=x||[],A=!1,R={p:0,n:0,v:a,a:L,f:L.bind(a,4),d:function(k,F){return E=k,T=0,w=a,R.n=F,o}};function L(k,F){for(T=k,w=F,n=0;!A&&S&&!z&&n<C.length;n++){var z,N=C[n],I=R.p,G=N[2];k>3?(z=G===F)&&(w=N[(T=N[4])?5:(T=3,3)],N[4]=N[5]=a):N[0]<=I&&((z=k<2&&I<N[1])?(T=0,R.v=F,R.n=N[1]):I<G&&(z=k<3||N[0]>F||F>G)&&(N[4]=k,N[5]=F,R.n=G,T=0))}if(z||k>1)return o;throw A=!0,F}return function(k,F,z){if(S>1)throw TypeError("Generator is already running");for(A&&F===1&&L(F,z),T=F,w=z;(n=T<2?a:w)||!A;){E||(T?T<3?(T>1&&(R.n=-1),L(T,w)):R.n=w:R.v=w);try{if(S=2,E){if(T||(k="next"),n=E[k]){if(!(n=n.call(E,w)))throw TypeError("iterator result is not an object");if(!n.done)return n;w=n.value,T<2&&(T=0)}else T===1&&(n=E.return)&&n.call(E),T<2&&(w=TypeError("The iterator does not provide a '"+k+"' method"),T=1);E=a}else if((n=(A=R.n<0)?w:y.call(_,R))!==o)break}catch(N){E=a,T=1,w=N}finally{S=1}}return{value:n,done:A}}})(g,p,v),!0),b}var o={};function s(){}function l(){}function d(){}n=Object.getPrototypeOf;var c=[][t]?n(n([][t]())):($e(n={},t,function(){return this}),n),u=d.prototype=s.prototype=Object.create(c);function f(g){return Object.setPrototypeOf?Object.setPrototypeOf(g,d):(g.__proto__=d,$e(g,r,"GeneratorFunction")),g.prototype=Object.create(u),g}return l.prototype=d,$e(u,"constructor",d),$e(d,"constructor",l),l.displayName="GeneratorFunction",$e(d,r,"GeneratorFunction"),$e(u),$e(u,r,"Generator"),$e(u,t,function(){return this}),$e(u,"toString",function(){return"[object Generator]"}),(Oe=function(){return{w:i,m:f}})()}function Ns(a,n,e,t,r,i,o){try{var s=a[i](o),l=s.value}catch(d){return void e(d)}s.done?n(l):Promise.resolve(l).then(t,r)}function Tn(a){return function(){var n=this,e=arguments;return new Promise(function(t,r){var i=a.apply(n,e);function o(l){Ns(i,t,r,o,s,"next",l)}function s(l){Ns(i,t,r,o,s,"throw",l)}o(void 0)})}}var Ka=new Map,zs=!1;function hf(a){return new Promise(function(n,e){var t=new FileReader;t.onload=function(){return n(t.result)},t.onerror=e,t.readAsDataURL(a)})}function ff(a){if(!Ka.has(a)){var n=fetch(a).then(function(e){return e.blob()}).then(hf).catch(function(){return Ka.delete(a),null});Ka.set(a,n)}return Ka.get(a)}function gf(a){return ei.apply(this,arguments)}function ei(){return ei=Tn(Oe().m(function a(n){var e,t,r;return Oe().w(function(i){for(;;)switch(i.n){case 0:return e=document.createElement("div"),e.innerHTML=n,t=Array.from(e.querySelectorAll("img[src]")),r=t.filter(function(o){return!o.getAttribute("src").startsWith("data:")}),i.n=1,Promise.all(r.map((function(){var o=Tn(Oe().m(function s(l){var d;return Oe().w(function(c){for(;;)switch(c.n){case 0:return c.n=1,ff(l.getAttribute("src"));case 1:d=c.v,d&&l.setAttribute("src",d);case 2:return c.a(2)}},s)}));return function(s){return o.apply(this,arguments)}})()));case 1:return i.a(2,e.innerHTML)}},a)})),ei.apply(this,arguments)}function Ms(a){return ti.apply(this,arguments)}function ti(){return ti=Tn(Oe().m(function a(n){var e,t,r,i,o,s,l,d,c,u,f,g,h,p=arguments;return Oe().w(function(v){for(;;)switch(v.n){case 0:if(e=p.length>1&&p[1]!==void 0?p[1]:1,t=n instanceof SVGElement?new XMLSerializer().serializeToString(n):n,r=new DOMParser,i=r.parseFromString(t,"image/svg+xml"),o=i.querySelector("svg"),o){v.n=1;break}return v.a(2,null);case 1:if(s=parseFloat(o.getAttribute("width")||""),l=parseFloat(o.getAttribute("height")||""),(!(s>0)||!(l>0))&&(d=o.getAttribute("viewBox"),d&&(c=d.trim().split(/[\s,]+/),s=parseFloat(c[2]),l=parseFloat(c[3]))),!(!(s>0)||!(l>0))){v.n=2;break}return console.warn("Sigma: SVG label attachment has no parseable dimensions \u2014 skipped."),v.a(2,null);case 2:return u=Math.ceil(s*e),f=Math.ceil(l*e),g=new Blob([t],{type:"image/svg+xml"}),h=URL.createObjectURL(g),v.a(2,new Promise(function(m){var b=new Image;b.onload=function(){var y=document.createElement("canvas");y.width=u,y.height=f,y.getContext("2d").drawImage(b,0,0,u,f),URL.revokeObjectURL(h);try{y.getContext("2d").getImageData(0,0,1,1)}catch(_){if(_ instanceof DOMException&&_.name==="SecurityError"){zs||(zs=!0,console.warn('Sigma: A label attachment was skipped because the rendered canvas is tainted. SVG with <foreignObject> (used by the "html" attachment type) is blocked in Chromium and Safari. Use type: "canvas" with Canvas 2D rendering instead.')),m(null);return}throw _}m(y)},b.onerror=function(){URL.revokeObjectURL(h),m(null)},b.src=h}))}},a)})),ti.apply(this,arguments)}function pf(a,n){var e=document.createElement("div");e.style.cssText="position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content",e.innerHTML=(n?"<style>".concat(n,"</style>"):"")+a,document.body.appendChild(e);var t=e.getBoundingClientRect(),r=t.width,i=t.height;return document.body.removeChild(e),{width:Math.ceil(r),height:Math.ceil(i)}}function vf(a,n,e,t){return ni.apply(this,arguments)}function ni(){return ni=Tn(Oe().m(function a(n,e,t,r){var i,o,s,l,d,c,u,f,g=arguments;return Oe().w(function(h){for(;;)switch(h.n){case 0:return i=g.length>4&&g[4]!==void 0?g[4]:1,o=n instanceof HTMLElement?n.outerHTML:n,h.n=1,gf(o);case 1:return s=h.v,(t==null||r==null)&&(l=pf(s,e),t=t??l.width,r=r??l.height),d=Math.ceil(t*i),c=Math.ceil(r*i),u=e?"<style>".concat(e,"</style>"):"",f='<svg xmlns="http://www.w3.org/2000/svg" '+'width="'.concat(d,'" height="').concat(c,'" viewBox="0 0 ').concat(t," ").concat(r,'">')+'<foreignObject width="'.concat(t,'" height="').concat(r,'">')+'<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0">'.concat(u).concat(s,"</body>")+"</foreignObject></svg>",h.a(2,Ms(f,1))}},a)})),ni.apply(this,arguments)}function mf(a){return ai.apply(this,arguments)}function ai(){return ai=Tn(Oe().m(function a(n){var e,t=arguments,r;return Oe().w(function(i){for(;;)switch(i.n){case 0:e=t.length>1&&t[1]!==void 0?t[1]:1,r=n.type,i.n=r==="canvas"?1:r==="svg"?2:r==="html"?3:4;break;case 1:return i.a(2,n.canvas);case 2:return i.a(2,Ms(n.svg,e));case 3:return i.a(2,vf(n.html,n.css,n.width,n.height,e));case 4:return i.a(2)}},a)})),ai.apply(this,arguments)}var _n=2048,$s=(function(){function a(n,e,t){Q(this,a),D(this,"cache",new Map),D(this,"pending",new Set),D(this,"atlas",{}),D(this,"glTexture",null),D(this,"dirty",!0),this.gl=n,this.renderers=e,this.scheduleRender=t,this.packCanvas=document.createElement("canvas"),this.packCanvas.width=_n,this.packCanvas.height=_n,this.packCtx=this.packCanvas.getContext("2d")}return J(a,[{key:"renderAttachment",value:function(e,t,r){var i=this,o="".concat(e,":").concat(t);if(!(this.cache.has(o)||this.pending.has(o))){var s=this.renderers[t];if(s){var l=s(r);if(l){this.pending.add(o);var d=r.pixelRatio;Promise.resolve(l).then((function(){var c=Tn(Oe().m(function u(f){var g;return Oe().w(function(h){for(;;)switch(h.n){case 0:if(i.pending.has(o)){h.n=1;break}return h.a(2);case 1:if(i.pending.delete(o),f){h.n=2;break}return h.a(2);case 2:return h.n=3,mf(f,d);case 3:if(g=h.v,!(!g||g.width===0||g.height===0)){h.n=4;break}return h.a(2);case 4:i.cache.set(o,{image:g,width:g.width,height:g.height}),i.dirty=!0,i.scheduleRender();case 5:return h.a(2)}},u)}));return function(u){return c.apply(this,arguments)}})())}}}}},{key:"regenerateAtlas",value:function(){if(this.dirty){this.dirty=!1;var e=[];if(this.cache.forEach(function(d,c){e.push({key:c,width:d.width,height:d.height,draw:function(f,g,h){f.drawImage(d.image,g,h)}})}),e.length===0){this.atlas={},this.deleteGLTexture();return}var t={x:0,y:0,rowHeight:0,maxRowWidth:0};this.packCtx.clearRect(0,0,_n,_n);var r=Gs(e,this.packCtx,t),i=r.atlas,o=r.remaining;this.atlas=i,o.length>0&&console.warn("Sigma: ".concat(o.length," label attachment(s) could not fit in the ").concat(_n,"x").concat(_n," atlas and will not be rendered.")),this.deleteGLTexture();var s=this.gl,l=s.createTexture();s.activeTexture(s.TEXTURE0+Yn),s.bindTexture(s.TEXTURE_2D,l),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.packCanvas),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.glTexture=l}}},{key:"bindTexture",value:function(e){if(this.glTexture){var t=this.gl;t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,this.glTexture)}}},{key:"getEntry",value:function(e,t){var r="".concat(e,":").concat(t);return this.atlas[r]||null}},{key:"invalidateNode",value:function(e){var t="".concat(e,":"),r=$(this.cache.keys()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;o.startsWith(t)&&(this.cache.delete(o),this.dirty=!0)}}catch(c){r.e(c)}finally{r.f()}var s=$(this.pending),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;d.startsWith(t)&&this.pending.delete(d)}}catch(c){s.e(c)}finally{s.f()}}},{key:"restore",value:function(){this.glTexture=null,this.dirty=!0}},{key:"clear",value:function(){this.cache.clear(),this.pending.clear(),this.atlas={},this.dirty=!0,this.deleteGLTexture()}},{key:"kill",value:function(){this.clear(),this.packCanvas=null,this.packCtx=null,this.gl=null}},{key:"deleteGLTexture",value:function(){this.glTexture&&(this.gl.deleteTexture(this.glTexture),this.glTexture=null)}}])})(),ri=(function(){function a(n){Q(this,a),D(this,"buckets",new Map),D(this,"keyDepth",new Map);var e=$(n),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;this.buckets.set(r,new Set)}}catch(i){e.e(i)}finally{e.f()}}return J(a,[{key:"has",value:function(e){return this.keyDepth.has(e)}},{key:"getBucket",value:function(e){return this.buckets.get(e)}},{key:"set",value:function(e,t){var r,i=this.keyDepth.get(e);if(i!==t){var o=this.buckets.get(t);if(!o)throw new Error('Sigma: "'.concat(t,'" is not a declared depth layer'));i!==void 0&&((r=this.buckets.get(i))===null||r===void 0||r.delete(e)),o.add(e),this.keyDepth.set(e,t)}}},{key:"remove",value:function(e){var t=this.keyDepth.get(e);t!==void 0&&(this.buckets.get(t).delete(e),this.keyDepth.delete(e))}},{key:"clearAll",value:function(){var e=$(this.buckets.values()),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;r.clear()}}catch(i){e.e(i)}finally{e.f()}this.keyDepth.clear()}},{key:"getSorted",value:function(e,t){var r=this.buckets.get(e);return!r||r.size===0?[]:X(r).sort(function(i,o){return t(i)-t(o)})}}])})(),Os=(function(a){function n(e,t){return Q(this,n),fe(this,n,[e,2,t])}return ge(n,a),J(n,[{key:"updateNode",value:function(t,r,i,o,s,l,d,c){var u=this.indexMap.get(t);if(u===void 0)throw new Error('Node "'.concat(t,'" not allocated in NodeDataTexture'));var f=kt(c),g=ae(f,4),h=g[0],p=g[1],v=g[2],m=g[3],b=u*2*4;this.data[b]=r,this.data[b+1]=i,this.data[b+2]=o,this.data[b+3]=s,this.data[b+4]=l,this.data[b+5]=d,this.data[b+6]=h*65536+p*256+v,this.data[b+7]=m/255,this.markDirty(u)}}])})(qa),bf=1024,yf=1.5,xf=4096,ii=(function(){function a(n,e){var t;if(Q(this,a),D(this,"texture",null),D(this,"framebuffer",null),!n.getExtension("EXT_color_buffer_float"))throw new Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");this.gl=n,this.channels=e.channels,this.capacity=this.roundUpToPowerOfTwo((t=e.initialCapacity)!==null&&t!==void 0?t:bf);var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.create()}return J(a,[{key:"roundUpToPowerOfTwo",value:function(e){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,e))))}},{key:"computeDimensions",value:function(e){var t=Math.min(e,xf),r=Math.ceil(e/t);return{width:t,height:r}}},{key:"create",value:function(){var e=this.gl,t=this.channels===1?e.R32F:e.RGBA32F,r=this.channels===1?e.RED:e.RGBA;if(this.texture=e.createTexture(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.texture),e.texImage2D(e.TEXTURE_2D,0,t,this.textureWidth,this.textureHeight,0,r,e.FLOAT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.framebuffer=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.framebuffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.texture,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("sigma: float framebuffer for frame-pass placement is incomplete.");e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,null)}},{key:"ensureCapacity",value:function(e){if(!(e<=this.capacity)){var t=this.gl;this.capacity=this.roundUpToPowerOfTwo(Math.ceil(e*yf));var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.texture&&t.deleteTexture(this.texture),this.framebuffer&&t.deleteFramebuffer(this.framebuffer),this.create()}}},{key:"bindAsRenderTarget",value:function(){var e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,this.framebuffer),e.viewport(0,0,this.textureWidth,this.textureHeight)}},{key:"bind",value:function(e){var t=this.gl;t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"restore",value:function(){this.gl.getExtension("EXT_color_buffer_float"),this.create()}},{key:"kill",value:function(){var e=this.gl;this.texture&&(e.deleteTexture(this.texture),this.texture=null),this.framebuffer&&(e.deleteFramebuffer(this.framebuffer),this.framebuffer=null)}}])})(),Bs=(function(a){function n(e,t){return Q(this,n),fe(this,n,[e,2,t])}return ge(n,a),J(n,[{key:"updateEdge",value:function(t,r,i,o,s,l){var d=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,c=arguments.length>7&&arguments[7]!==void 0?arguments[7]:0,u=arguments.length>8&&arguments[8]!==void 0?arguments[8]:0,f=this.indexMap.get(t);if(f===void 0)throw new Error('Edge "'.concat(t,'" not allocated in EdgeDataTexture'));var g=f*this.TEXELS_PER_ITEM*4;this.data[g+0]=r,this.data[g+1]=i,this.data[g+2]=o,this.data[g+3]=0,this.data[g+4]=s,this.data[g+5]=l,this.data[g+6]=d,this.data[g+7]=(c&15)<<4|u&15,this.markDirty(f)}}])})(qa);var Zp=yt(an()),Qp=yt(ma());function _f(a,n){if(a==null)return{};var e={};for(var t in a)if({}.hasOwnProperty.call(a,t)){if(n.indexOf(t)!==-1)continue;e[t]=a[t]}return e}function Ws(a,n){if(a==null)return{};var e,t,r=_f(a,n);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(a);for(t=0;t<i.length;t++)e=i[t],n.indexOf(e)===-1&&{}.propertyIsEnumerable.call(a,e)&&(r[e]=a[e])}return r}var Tf=["factor"],Ef=["factor"],Us=1.5,oi={x:.5,y:.5,angle:0,ratio:1},Hs=(function(a){function n(){var e;Q(this,n);for(var t=arguments.length,r=new Array(t),i=0;i<t;i++)r[i]=arguments[i];return e=fe(this,n,[].concat(r)),D(e,"minRatio",null),D(e,"maxRatio",null),D(e,"enabled",!0),D(e,"enabledZooming",!0),D(e,"enabledPanning",!0),D(e,"enabledRotation",!0),D(e,"constrainState",null),D(e,"state",O({},oi)),D(e,"previousState",O({},oi)),D(e,"nextFrame",null),D(e,"currentAnimationFrom",null),D(e,"currentAnimationTo",null),D(e,"animationCallback",null),e}return ge(n,a),J(n,[{key:"x",get:function(){return this.state.x}},{key:"y",get:function(){return this.state.y}},{key:"angle",get:function(){return this.state.angle}},{key:"ratio",get:function(){return this.state.ratio}},{key:"getState",value:function(){return O({},this.state)}},{key:"getPreviousState",value:function(){return O({},this.previousState)}},{key:"getBoundedRatio",value:function(t){var r=t;return typeof this.minRatio=="number"&&(r=Math.max(r,this.minRatio)),typeof this.maxRatio=="number"&&(r=Math.min(r,this.maxRatio)),r}},{key:"validateState",value:function(t){var r=this.getState();return this.enabledPanning&&typeof t.x=="number"&&(r.x=t.x),this.enabledPanning&&typeof t.y=="number"&&(r.y=t.y),this.enabledZooming&&typeof t.ratio=="number"&&(r.ratio=this.getBoundedRatio(t.ratio)),this.enabledRotation&&typeof t.angle=="number"&&(r.angle=t.angle),this.constrainState?this.constrainState(r):r}},{key:"isAnimating",value:function(){return this.nextFrame!==null}},{key:"setState",value:function(t){if(!this.enabled)return this;var r=this.validateState(t);return Yo(this.state,r)?this:(this.previousState=this.state,this.state=r,this.emit("updated",this.getState()),this)}},{key:"updateState",value:function(t){return this.setState(t(this.getState())),this}},{key:"animate",value:function(t,r){var i=this;return this.enabled?new Promise(function(o){return i.runAnimation(t,O(O({},Zo),r),o)}):Promise.resolve()}},{key:"cancelAnimation",value:function(){return this.nextFrame!==null&&(cancelAnimationFrame(this.nextFrame),this.nextFrame=null),this.resolveAnimation(),this.emitAnimationEnd(!1),this}},{key:"zoomIn",value:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=t.factor,i=r===void 0?Us:r,o=Ws(t,Tf);return this.animate({ratio:this.ratio/i},o)}},{key:"zoomOut",value:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=t.factor,i=r===void 0?Us:r,o=Ws(t,Ef);return this.animate({ratio:this.ratio*i},o)}},{key:"reset",value:function(t){return this.animate(oi,t)}},{key:"runAnimation",value:function(t,r,i){var o=this,s=Da(r.easing),l=Date.now(),d=this.getState(),c=this.validateState(t),u=function(){if(!o.enabled){o.cancelAnimation();return}var g=r.duration>0?(Date.now()-l)/r.duration:1;if(g>=1){o.nextFrame=null,o.setState(c),o.resolveAnimation(),o.emitAnimationEnd(!0);return}var h=s(g);o.setState({x:d.x+(c.x-d.x)*h,y:d.y+(c.y-d.y)*h,angle:d.angle+(c.angle-d.angle)*h,ratio:d.ratio+(c.ratio-d.ratio)*h}),o.nextFrame=requestAnimationFrame(u)};this.cancelAnimation(),this.currentAnimationFrom=d,this.currentAnimationTo=c,this.animationCallback=i,this.emit("animationStart",{from:d,to:c}),u()}},{key:"resolveAnimation",value:function(){var t=this.animationCallback;this.animationCallback=null,t&&t()}},{key:"emitAnimationEnd",value:function(t){var r=this.currentAnimationFrom,i=this.currentAnimationTo;!r||!i||(this.currentAnimationFrom=null,this.currentAnimationTo=null,this.emit("animationEnd",{from:r,to:i,completed:t}))}}],[{key:"from",value:function(t){var r=new n;return r.setState(t)}}])})(Ca);function Be(a,n){var e=n.getBoundingClientRect();return{x:a.clientX-e.left,y:a.clientY-e.top}}function dt(a,n){var e=O(O({},Be(a,n)),{},{sigmaDefaultPrevented:!1,preventSigmaDefault:function(){e.sigmaDefaultPrevented=!0},original:a});return e}function Xt(a){var n="x"in a?a:O(O({},a.touches[0]||a.previousTouches[0]),{},{original:a.original,sigmaDefaultPrevented:a.sigmaDefaultPrevented,preventSigmaDefault:function(){a.sigmaDefaultPrevented=!0,n.sigmaDefaultPrevented=!0}});return n}function Sf(a,n){var e=dt(a,n);return e.delta=il(a),e}var wf=2;function Qa(a){for(var n=[],e=0,t=Math.min(a.length,wf);e<t;e++)n.push(a[e]);return n}function Zn(a,n,e){var t={touches:Qa(a.touches).map(function(r){return Be(r,e)}),previousTouches:n.map(function(r){return Be(r,e)}),sigmaDefaultPrevented:!1,preventSigmaDefault:function(){t.sigmaDefaultPrevented=!0},original:a};return t}function il(a){if(typeof a.deltaY<"u")return a.deltaY*-3/360;if(typeof a.detail<"u")return a.detail/-9;throw new Error("Captor: could not extract delta from event.")}var ol=(function(a){function n(e,t){var r;return Q(this,n),r=fe(this,n),r.container=e,r.renderer=t,r}return ge(n,a),J(n)})(Ca),Af=["doubleClickTimeout","doubleClickZoomingDuration","doubleClickZoomingRatio","dragTimeout","draggedEventsTolerance","enableCameraMouseRotation","gestureTarget","inertiaDuration","inertiaRatio","zoomDuration","zoomingRatio"],Rf=Af.reduce(function(a,n){return O(O({},a),{},D({},n,Ia[n]))},{});function Qn(a){return a instanceof PointerEvent&&a.pointerType==="touch"}var Df=(function(a){function n(e,t){var r;return Q(this,n),r=fe(this,n,[e,t]),D(r,"enabled",!0),D(r,"draggedEvents",0),D(r,"downStartTime",null),D(r,"lastMouseX",null),D(r,"lastMouseY",null),D(r,"isMouseDown",!1),D(r,"isMoving",!1),D(r,"isPanningStage",!1),D(r,"movingTimeout",null),D(r,"startCameraState",null),D(r,"clicks",0),D(r,"doubleClickTimeout",null),D(r,"isRightMouseDown",!1),D(r,"startRotationAngle",null),D(r,"startCameraAngle",null),D(r,"currentWheelDirection",0),D(r,"lastWheelAnimationId",0),D(r,"settings",Rf),r.handleRightClick=r.handleRightClick.bind(r),r.handleDown=r.handleDown.bind(r),r.handleUp=r.handleUp.bind(r),r.handleMove=r.handleMove.bind(r),r.handleWheel=r.handleWheel.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleEnter=r.handleEnter.bind(r),e.addEventListener("contextmenu",r.handleRightClick,{capture:!1}),e.addEventListener("pointerdown",r.handleDown,{capture:!1}),e.addEventListener("wheel",r.handleWheel,{capture:!1,passive:!1}),e.addEventListener("pointerleave",r.handleLeave,{capture:!1}),e.addEventListener("pointerenter",r.handleEnter,{capture:!1}),document.addEventListener("pointermove",r.handleMove,{capture:!1}),document.addEventListener("pointerup",r.handleUp,{capture:!1}),r}return ge(n,a),J(n,[{key:"kill",value:function(){var t=this.container;t.removeEventListener("contextmenu",this.handleRightClick),t.removeEventListener("pointerdown",this.handleDown),t.removeEventListener("wheel",this.handleWheel),t.removeEventListener("pointerleave",this.handleLeave),t.removeEventListener("pointerenter",this.handleEnter),document.removeEventListener("pointermove",this.handleMove),document.removeEventListener("pointerup",this.handleUp)}},{key:"handleClick",value:function(t){var r=this;if(this.enabled){if(this.clicks++,this.clicks===2)return this.clicks=0,typeof this.doubleClickTimeout=="number"&&(clearTimeout(this.doubleClickTimeout),this.doubleClickTimeout=null),this.handleDoubleClick(t);setTimeout(function(){r.clicks=0,r.doubleClickTimeout=null},this.settings.doubleClickTimeout),this.draggedEvents<this.settings.draggedEventsTolerance&&this.emit("click",dt(t,this.container))}}},{key:"handleRightClick",value:function(t){this.enabled&&(this.settings.enableCameraMouseRotation&&t.preventDefault(),this.emit("rightClick",dt(t,this.container)))}},{key:"handleDoubleClick",value:function(t){if(this.enabled){t.preventDefault(),t.stopPropagation();var r=dt(t,this.container);if(this.emit("doubleClick",r),!r.sigmaDefaultPrevented){var i=this.renderer.getCamera(),o=i.getBoundedRatio(i.getState().ratio/this.settings.doubleClickZoomingRatio);i.animate(this.renderer.getViewportZoomedState(Be(t,this.container),o),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}}},{key:"handleDown",value:function(t){if(!(!this.enabled||Qn(t))){if(t.button===0){this.startCameraState=this.renderer.getCamera().getState();var r=Be(t,this.container),i=r.x,o=r.y;this.lastMouseX=i,this.lastMouseY=o,this.draggedEvents=0,this.downStartTime=Date.now(),this.isMouseDown=!0}if(t.button===2&&this.settings.enableCameraMouseRotation){var s=Be(t,this.container),l=s.x,d=s.y,c=this.container.offsetWidth/2,u=this.container.offsetHeight/2;this.startRotationAngle=Math.atan2(d-u,l-c),this.startCameraAngle=this.renderer.getCamera().getState().angle,this.isRightMouseDown=!0}this.emit("mousedown",dt(t,this.container))}}},{key:"handleUp",value:function(t){var r=this;if(!(!this.enabled||Qn(t)||!this.isMouseDown&&!this.isRightMouseDown)){if(this.isRightMouseDown){this.isRightMouseDown=!1,this.startRotationAngle=null,this.startCameraAngle=null,this.emit("mouseup",dt(t,this.container));return}var i=this.renderer.getCamera();this.isMouseDown=!1,this.isPanningStage&&(this.isPanningStage=!1,this.renderer._setPanning(!1)),typeof this.movingTimeout=="number"&&(clearTimeout(this.movingTimeout),this.movingTimeout=null);var o=Be(t,this.container),s=o.x,l=o.y,d=i.getState(),c=i.getPreviousState();this.isMoving?i.animate({x:d.x+this.settings.inertiaRatio*(d.x-c.x),y:d.y+this.settings.inertiaRatio*(d.y-c.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"}):(this.lastMouseX!==s||this.lastMouseY!==l)&&i.setState({x:d.x,y:d.y}),this.isMoving=!1,setTimeout(function(){var u=r.draggedEvents>0;r.draggedEvents=0;var f=r.renderer.getSetting("hideEdgesOnMove")||r.renderer.getSetting("hideLabelsOnMove");u&&f&&r.renderer.refresh()},0),this.emit("mouseup",dt(t,this.container)),(t.target===this.container||t.composedPath()[0]===this.container)&&this.handleClick(t)}}},{key:"handleMove",value:function(t){var r=this;if(!(!this.enabled||Qn(t))){var i=dt(t,this.container);if(this.emit("mousemovebody",i),(t.target===this.container||t.composedPath()[0]===this.container)&&this.emit("mousemove",i),this.isMouseDown&&this.draggedEvents++,!i.sigmaDefaultPrevented){if(this.isMouseDown){this.isMoving=!0,typeof this.movingTimeout=="number"&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){r.movingTimeout=null,r.isMoving=!1},this.settings.dragTimeout);var o=this.renderer.getCamera(),s=Be(t,this.container),l=s.x,d=s.y,c=this.renderer.viewportToFramedGraph({x:this.lastMouseX,y:this.lastMouseY}),u=this.renderer.viewportToFramedGraph({x:l,y:d}),f=c.x-u.x,g=c.y-u.y,h=o.getState(),p=h.x+f,v=h.y+g;this.isPanningStage||(this.isPanningStage=!0,this.renderer._setPanning(!0)),o.setState({x:p,y:v}),this.lastMouseX=l,this.lastMouseY=d,t.preventDefault(),t.stopPropagation()}if(this.isRightMouseDown){var m=Be(t,this.container),b=m.x,y=m.y,_=this.container.offsetWidth/2,x=this.container.offsetHeight/2,E=Math.atan2(y-x,b-_),T=E-this.startRotationAngle,w=this.renderer.getCamera();w.setState({angle:this.startCameraAngle+T}),t.preventDefault(),t.stopPropagation()}}}}},{key:"handleLeave",value:function(t){Qn(t)||this.emit("mouseleave",dt(t,this.container))}},{key:"handleEnter",value:function(t){Qn(t)||this.emit("mouseenter",dt(t,this.container))}},{key:"handleWheel",value:function(t){var r=this,i=this.renderer.getCamera();if(!(!this.enabled||!i.enabledZooming)){var o=Sf(t,this.container);if(this.emit("wheel",o),!o.sigmaDefaultPrevented){var s=this.settings.gestureTarget;if(s!=="page"){if(s==="shared"&&!t.ctrlKey&&!t.metaKey){this.renderer._showGestureHint("wheel");return}var l=il(t);if(l){t.preventDefault(),t.stopPropagation();var d=i.getState().ratio,c=l>0?1/this.settings.zoomingRatio:this.settings.zoomingRatio,u=i.getBoundedRatio(d*c),f=l>0?1:-1,g=Date.now();if(d!==u&&!(this.currentWheelDirection===f&&this.lastWheelTriggerTime&&g-this.lastWheelTriggerTime<this.settings.zoomDuration/5)){var h=++this.lastWheelAnimationId;i.animate(this.renderer.getViewportZoomedState(Be(t,this.container),u),{easing:"quadraticOut",duration:this.settings.zoomDuration}).then(function(){r.lastWheelAnimationId===h&&(r.currentWheelDirection=0)}),this.currentWheelDirection=f,this.lastWheelTriggerTime=g}}}}}}},{key:"setSettings",value:function(t){this.settings=t}}])})(ol),kf=["dragTimeout","gestureTarget","inertiaDuration","inertiaRatio","doubleClickTimeout","doubleClickZoomingRatio","doubleClickZoomingDuration","tapMoveTolerance"],Lf=kf.reduce(function(a,n){return O(O({},a),{},D({},n,Ia[n]))},{}),Cf=(function(a){function n(e,t){var r;return Q(this,n),r=fe(this,n,[e,t]),D(r,"enabled",!0),D(r,"isMoving",!1),D(r,"hasMoved",!1),D(r,"isPanningStage",!1),D(r,"isZoomingStage",!1),D(r,"touchMode",0),D(r,"startTouchesPositions",[]),D(r,"lastTouches",[]),D(r,"lastTap",null),D(r,"settings",Lf),r.handleStart=r.handleStart.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleMove=r.handleMove.bind(r),e.addEventListener("touchstart",r.handleStart,{capture:!1}),e.addEventListener("touchcancel",r.handleLeave,{capture:!1}),document.addEventListener("touchend",r.handleLeave,{capture:!1,passive:!1}),document.addEventListener("touchmove",r.handleMove,{capture:!1,passive:!1}),r}return ge(n,a),J(n,[{key:"kill",value:function(){var t=this.container;t.removeEventListener("touchstart",this.handleStart),t.removeEventListener("touchcancel",this.handleLeave),document.removeEventListener("touchend",this.handleLeave),document.removeEventListener("touchmove",this.handleMove)}},{key:"getDimensions",value:function(){return{width:this.container.offsetWidth,height:this.container.offsetHeight}}},{key:"doesCapture",value:function(t){var r=this.settings.gestureTarget;return r==="graph"?!0:r==="page"?!1:t>=2}},{key:"syncStageFlags",value:function(){var t=this.touchMode===1&&this.hasMoved,r=this.touchMode===2;t!==this.isPanningStage&&(this.isPanningStage=t,this.renderer._setPanning(t)),r!==this.isZoomingStage&&(this.isZoomingStage=r,this.renderer._setZooming(r))}},{key:"handleStart",value:function(t){var r=this;if(this.enabled){var i=Qa(t.touches);if(this.touchMode=i.length,this.startCameraState=this.renderer.getCamera().getState(),this.startTouchesPositions=i.map(function(g){return Be(g,r.container)}),this.touchMode===2){var o=ae(this.startTouchesPositions,2),s=o[0],l=s.x,d=s.y,c=o[1],u=c.x,f=c.y;this.startTouchesAngle=Math.atan2(f-d,u-l),this.startTouchesDistance=Math.sqrt(Math.pow(u-l,2)+Math.pow(f-d,2))}this.syncStageFlags(),this.emit("touchdown",Zn(t,this.lastTouches,this.container)),this.lastTouches=i,this.lastTouchesPositions=this.startTouchesPositions,t.cancelable&&(this.doesCapture(t.touches.length)||this.renderer._hasNodeDrag())&&t.preventDefault()}}},{key:"handleLeave",value:function(t){if(!(!this.enabled||!this.startTouchesPositions.length)){switch(t.cancelable&&this.doesCapture(this.touchMode)&&t.preventDefault(),this.movingTimeout&&(this.isMoving=!1,clearTimeout(this.movingTimeout)),this.touchMode){case 2:if(t.touches.length===1){this.handleStart(t);break}case 1:if(this.isMoving){var r=this.renderer.getCamera(),i=r.getState(),o=r.getPreviousState();r.animate({x:i.x+this.settings.inertiaRatio*(i.x-o.x),y:i.y+this.settings.inertiaRatio*(i.y-o.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"})}this.hasMoved=!1,this.isMoving=!1,this.touchMode=0;break}if(this.syncStageFlags(),this.emit("touchup",Zn(t,this.lastTouches,this.container)),!t.touches.length){var s=Be(this.lastTouches[0],this.container),l=this.startTouchesPositions[0],d=Math.pow(s.x-l.x,2)+Math.pow(s.y-l.y,2);if(!t.touches.length&&d<Math.pow(this.settings.tapMoveTolerance,2))if(this.lastTap&&Date.now()-this.lastTap.time<this.settings.doubleClickTimeout){var c=Zn(t,this.lastTouches,this.container);if(this.emit("doubletap",c),this.lastTap=null,!c.sigmaDefaultPrevented&&this.settings.gestureTarget!=="page"){var u=this.renderer.getCamera(),f=u.getBoundedRatio(u.getState().ratio/this.settings.doubleClickZoomingRatio);u.animate(this.renderer.getViewportZoomedState(s,f),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}else{var g=Zn(t,this.lastTouches,this.container);this.emit("tap",g),this.lastTap={time:Date.now(),position:g.touches[0]||g.previousTouches[0]}}}this.lastTouches=Qa(t.touches),this.startTouchesPositions=[]}}},{key:"handleMove",value:function(t){var r=this;if(!(!this.enabled||!this.startTouchesPositions.length)){var i=this.doesCapture(t.touches.length);i&&t.preventDefault();var o=Qa(t.touches),s=o.map(function(H){return Be(H,r.container)}),l=this.lastTouches;this.lastTouches=o,this.lastTouchesPositions=s;var d=Zn(t,l,this.container);if(this.emit("touchmove",d),!d.sigmaDefaultPrevented&&(this.hasMoved||(this.hasMoved=s.some(function(H,K){var V=r.startTouchesPositions[K];return V&&(H.x!==V.x||H.y!==V.y)})),!!this.hasMoved)){if(!i){this.settings.gestureTarget==="shared"&&this.renderer._showGestureHint("touch");return}this.isMoving=!0,this.syncStageFlags(),this.movingTimeout&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){r.isMoving=!1},this.settings.dragTimeout);var c=this.renderer.getCamera(),u=this.startCameraState,f=this.renderer.getSetting("stagePadding");switch(this.touchMode){case 1:{var g=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0]),h=g.x,p=g.y,v=this.renderer.viewportToFramedGraph(s[0]),m=v.x,b=v.y;c.setState({x:u.x+h-m,y:u.y+p-b});break}case 2:{var y={x:.5,y:.5,angle:0,ratio:1},_=s[0],x=_.x,E=_.y,T=s[1],w=T.x,S=T.y,C=Math.atan2(S-E,w-x)-this.startTouchesAngle,A=Math.hypot(S-E,w-x)/this.startTouchesDistance,R=c.getBoundedRatio(u.ratio/A);y.ratio=R,y.angle=u.angle+C;var L=this.getDimensions(),k=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0],{cameraState:u}),F=Math.min(L.width,L.height)-2*f,z=F/L.width,N=F/L.height,I=R/F,G=x-F/2/z,M=E-F/2/N,q=Tr({x:G,y:M},y.angle);G=q.x,M=q.y,y.x=k.x-G*I,y.y=k.y+M*I,c.setState(y);break}}}}}},{key:"setSettings",value:function(t){this.settings=t}}])})(ol),Pf=(function(){function a(n,e,t,r){Q(this,a),D(this,"pendingNode",null),D(this,"session",null),this.graph=n,this.viewportToGraph=e,this.setNodesState=t,this.emit=r}return J(a,[{key:"start",value:function(e,t,r,i,o){var s=r(e),l=!1;if(this.emit("nodeDragStart",{node:e,allDraggedNodes:s,event:t,preventSigmaDefault:function(){l=!0}}),l)return!1;var d=new Map,c=$(s),u;try{for(c.s();!(u=c.n()).done;){var f=u.value;d.set(f,{x:this.graph.getNodeAttribute(f,i),y:this.graph.getNodeAttribute(f,o)})}}catch(g){c.e(g)}finally{c.f()}return this.session={node:e,allNodes:s,startPosition:this.viewportToGraph(t),startNodePositions:d,xAttr:i,yAttr:o},this.setNodesState(s,{isDragged:!0}),!0}},{key:"applyMove",value:function(e,t){var r=this.session,i=r.allNodes,o=r.startNodePositions,s=r.startPosition,l=r.xAttr,d=r.yAttr,c=this.viewportToGraph(e),u={x:c.x-s.x,y:c.y-s.y},f=$(i),g;try{for(f.s();!(g=f.n()).done;){var h=g.value,p=o.get(h);if(!(!p||!this.graph.hasNode(h))){var v={x:p.x+u.x,y:p.y+u.y};t?this.graph.mergeNodeAttributes(h,t(v,h)):(this.graph.setNodeAttribute(h,l,v.x),this.graph.setNodeAttribute(h,d,v.y))}}}catch(m){f.e(m)}finally{f.f()}}},{key:"end",value:function(){if(this.pendingNode=null,!this.session)return null;var e=this.session,t=e.node,r=e.allNodes;return this.setNodesState(r,{isDragged:!1}),this.session=null,{node:t,allNodes:r}}},{key:"removeNode",value:function(e){e===this.pendingNode&&(this.pendingNode=null),this.session&&(this.session.node===e?(this.setNodesState(this.session.allNodes,{isDragged:!1}),this.session=null):this.session.allNodes.includes(e)&&(this.session.allNodes=this.session.allNodes.filter(function(t){return t!==e}),this.session.startNodePositions.delete(e)))}},{key:"clear",value:function(){this.pendingNode=null,this.session=null}}])})();function qs(a,n){return a<n?"".concat(a,"\0").concat(n):"".concat(n,"\0").concat(a)}var Ff=(function(){function a(n,e){Q(this,a),D(this,"groups",new Map),D(this,"edgeToGroupKey",new Map),this.graph=n,this.onGroupChanged=e}return J(a,[{key:"getGroupKey",value:function(e){return qs(this.graph.source(e),this.graph.target(e))}},{key:"sortGroup",value:function(e,t){var r=this,i=t.split("\0")[0];e.sort(function(o,s){var l=r.graph.source(o)===i||!r.graph.isDirected(o)?0:1,d=r.graph.source(s)===i||!r.graph.isDirected(s)?0:1;return l-d})}},{key:"register",value:function(e){var t=this.getGroupKey(e),r=this.groups.get(t);r||(r=[],this.groups.set(t,r)),r.includes(e)||r.push(e),this.edgeToGroupKey.set(e,t),r.length>1&&this.sortGroup(r,t),this.onGroupChanged(r,r.length)}},{key:"unregister",value:function(e){var t=this.edgeToGroupKey.get(e);if(t){this.edgeToGroupKey.delete(e);var r=this.groups.get(t);if(r){var i=r.indexOf(e);i!==-1&&r.splice(i,1),r.length===0?this.groups.delete(t):this.onGroupChanged(r,r.length)}}}},{key:"getGroup",value:function(e){var t,r=this.edgeToGroupKey.get(e);return r?(t=this.groups.get(r))!==null&&t!==void 0?t:[]:[]}},{key:"getSiblings",value:function(e){return this.getGroup(e).filter(function(t){return t!==e})}},{key:"rebuild",value:function(){var e=this;this.groups.clear(),this.edgeToGroupKey.clear(),this.graph.forEachEdge(function(l,d,c,u){var f=qs(c,u),g=e.groups.get(f);g||(g=[],e.groups.set(f,g)),g.push(l),e.edgeToGroupKey.set(l,f)});var t=$(this.groups),r;try{for(t.s();!(r=t.n()).done;){var i=ae(r.value,2),o=i[0],s=i[1];s.length>1&&this.sortGroup(s,o),this.onGroupChanged(s,s.length)}}catch(l){t.e(l)}finally{t.f()}}},{key:"clear",value:function(){this.groups.clear(),this.edgeToGroupKey.clear()}}])})();function js(a,n){var e;if(a===!1||a==="extend"||a==="separate")return a;var t=a[n];return t!==void 0?t:(e=a.default)!==null&&e!==void 0?e:!1}function Vs(a){return a===!1?!1:a==="extend"||a==="separate"?!0:Object.values(a).some(function(n){return n==="extend"||n==="separate"})}function Xs(a){return a==="separate"?!0:a===!1||a==="extend"?!1:a.default==="separate"?!0:Object.values(a).includes("separate")}var ke={node:{parent:null,eventSuffix:"Node",payloadKey:"node",isEnabled:function(){return!0},writesPickingThisFrame:function(){return!0},setHover:function(n,e,t){return n.setNodeState(e,{isHovered:t})},getCursor:function(n,e){var t;return(t=n.nodeDataCache[e])===null||t===void 0?void 0:t.cursor},isHitValid:function(n,e){var t;return((t=n.nodeDataCache[e])===null||t===void 0?void 0:t.visibility)!=="hidden"}},edge:{parent:null,eventSuffix:"Edge",payloadKey:"edge",isEnabled:function(n){return!!n.settings.enableEdgeEvents},writesPickingThisFrame:function(n){return!!n.settings.enableEdgeEvents},setHover:function(n,e,t){return n.setEdgeState(e,{isHovered:t})},getCursor:function(n,e){var t;return(t=n.edgeDataCache[e])===null||t===void 0?void 0:t.cursor}},nodeLabel:{parent:"node",eventSuffix:"NodeLabel",payloadKey:"node",isEnabled:function(n){return Xs(n.settings.nodeLabelEvents)},writesPickingThisFrame:function(n){return Vs(n.settings.nodeLabelEvents)},setHover:function(n,e,t){return n.setNodeState(e,{isLabelHovered:t})},getCursor:function(n,e){var t;return(t=n.nodeDataCache[e])===null||t===void 0?void 0:t.labelCursor},resolveForVerb:function(n,e,t){var r=js(t.settings.nodeLabelEvents,e);return r===!1?null:r==="extend"?{kind:"node",key:n.key}:n}},edgeLabel:{parent:"edge",eventSuffix:"EdgeLabel",payloadKey:"edge",isEnabled:function(n){return Xs(n.settings.edgeLabelEvents)},writesPickingThisFrame:function(n){return Vs(n.settings.edgeLabelEvents)},setHover:function(n,e,t){return n.setEdgeState(e,{isLabelHovered:t})},getCursor:function(n,e){var t;return(t=n.edgeDataCache[e])===null||t===void 0?void 0:t.labelCursor},resolveForVerb:function(n,e,t){var r=js(t.settings.edgeLabelEvents,e);return r===!1?null:r==="extend"?{kind:"edge",key:n.key}:n}}},Zt=["node","edge","nodeLabel","edgeLabel"];function If(){return{lookup:[null],idsByKind:{node:new Map,edge:new Map,nodeLabel:new Map,edgeLabel:new Map},nextId:1}}function Kt(a,n,e){var t;return(t=a.idsByKind[n].get(e))!==null&&t!==void 0?t:0}function si(a,n){var e=$(Zt),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;if(r===n||ke[r].parent===n){var i=$(a.idsByKind[r].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;a.lookup[s]=null}}catch(f){i.e(f)}finally{i.f()}a.idsByKind[r]=new Map}}}catch(f){e.e(f)}finally{e.f()}var l=1,d=$(Zt),c;try{for(d.s();!(c=d.n()).done;){var u=c.value;if(u===n)break;l+=a.idsByKind[u].size}}catch(f){d.e(f)}finally{d.f()}a.nextId=l}function Ys(a,n,e){var t=a.nextId++;return a.idsByKind[n].set(e,t),a.lookup[t]={kind:n,key:e},t}function Gf(a,n){var e=$(Zt),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;if(ke[r].parent!==null){var i=$(a.idsByKind[r].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;a.lookup[s]=null}}catch(x){i.e(x)}finally{i.f()}a.idsByKind[r]=new Map}}}catch(x){e.e(x)}finally{e.f()}a.nextId=1;var l=$(Zt),d;try{for(l.s();!(d=l.n()).done;){var c=d.value;if(ke[c].parent===null){var u=$(a.idsByKind[c].values()),f;try{for(u.s();!(f=u.n()).done;){var g=f.value;g>=a.nextId&&(a.nextId=g+1)}}catch(x){u.e(x)}finally{u.f()}}}}catch(x){l.e(x)}finally{l.f()}var h=$(Zt),p;try{for(h.s();!(p=h.n()).done;){var v=p.value,m=ke[v];if(!(m.parent===null||!m.isEnabled(n))){var b=$(a.idsByKind[m.parent].keys()),y;try{for(b.s();!(y=b.n()).done;){var _=y.value;a.idsByKind[v].set(_,a.nextId),a.lookup[a.nextId]={kind:v,key:_},a.nextId++}}catch(x){b.e(x)}finally{b.f()}}}}catch(x){h.e(x)}finally{h.f()}}function Nf(a,n){var e=$(Zt),t;try{for(e.s();!(t=e.n()).done;){var r=t.value,i=a[r],o=n[r];if(i!==o){if(i.size!==o.size)return!1;var s=$(i),l;try{for(s.s();!(l=s.n()).done;){var d=ae(l.value,2),c=d[0],u=d[1];if(o.get(c)!==u)return!1}}catch(f){s.e(f)}finally{s.f()}}}}catch(f){e.e(f)}finally{e.f()}return!0}function Ks(a,n,e){ke[n.kind].setHover(a,n.key,e)}function zf(a,n){return ke[n.kind].getCursor(a,n.key)}function Jn(a,n){return"".concat(n).concat(ke[a].eventSuffix)}function ea(a,n){return O(O({},n),{},D({},ke[a.kind].payloadKey,a.key))}function Mf(a,n,e){var t=ke[n.kind].resolveForVerb;return t?t(n,e,a):n}function $f(a,n){var e=ke[n.kind].isHitValid;return e?e(a,n.key):!0}function li(a){return Zt.filter(function(n){return n===a||ke[n].parent===a})}function sl(a,n,e){return n&&(n=Mf(a,n,e)),n&&!$f(a,n)&&(n=null),n}function di(a,n,e){var t=e==="wheel"?a.stateManager.hovered:a.getHitAtPosition(n);return sl(a,t,e)}function Of(a,n){return!a||!n?a===n:a.kind===n.kind&&a.key===n.key}function ll(a,n,e){var t={event:e,preventSigmaDefault:function(){return e.preventSigmaDefault()}},r=a.dragManager.session,i=r?{kind:"node",key:r.node}:sl(a,n,"enter"),o=a.stateManager,s=o.hovered;Of(s,i)||(s&&(Ks(a,s,!1),a.emit(Jn(s.kind,"leave"),ea(s,t))),o.setHovered(i),i&&(Ks(a,i,!0),a.emit(Jn(i.kind,"enter"),ea(i,t))),a.updateContainerCursor())}function Bf(a,n,e,t){t.handleResize=function(){return a.scheduleRefresh()},window.addEventListener("resize",t.handleResize),t.handleMove=function(i){a.hoverResolver.pointerMoved(Xt(i))},t.handleMoveBody=function(i){var o=Xt(i),s=a.dragManager;if(s.pendingNode&&!s.session){var l=a.nodeStyleAnalysis,d=l.xAttribute,c=l.yAttribute,u=a.settings;s.start(s.pendingNode,o,u.getDraggedNodes,d||"x",c||"y"),s.pendingNode=null}s.session&&(s.applyMove(o,a.settings.dragPositionToAttributes),a.emit("nodeDrag",{node:s.session.node,allDraggedNodes:s.session.allNodes,event:o}),o.preventSigmaDefault()),a.emit("moveBody",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})},t.handleLeave=function(i){var o=Xt(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}};a.hoverResolver.pointerLeft(),ll(a,null,o),a.emit("leaveStage",s)},t.handleEnter=function(i){var o=Xt(i);a.emit("enterStage",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})};var r=function(o){return function(s){var l=Xt(s),d={event:l,preventSigmaDefault:function(){return l.preventSigmaDefault()}},c=di(a,l,o);if(c){a.emit(Jn(c.kind,o),ea(c,d));return}a.emit("".concat(o,"Stage"),d)}};t.handleClick=r("click"),t.handleRightClick=r("rightClick"),t.handleDoubleClick=r("doubleClick"),t.handleWheel=r("wheel"),t.handleDown=function(i){var o=Xt(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=di(a,o,"down");if(l){l.kind==="node"&&a.settings.enableNodeDrag&&(a.dragManager.pendingNode=l.key),a.emit(Jn(l.kind,"down"),ea(l,s));return}a.emit("downStage",s)},t.handleUp=function(i){var o=Xt(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=a.dragManager.end();l&&a.emit("nodeDragEnd",O({node:l.node,allDraggedNodes:l.allNodes},s));var d=di(a,o,"up");if(d){a.emit(Jn(d.kind,"up"),ea(d,s));return}a.emit("upStage",s)},n.on("mousemove",t.handleMove),n.on("mousemovebody",t.handleMoveBody),n.on("click",t.handleClick),n.on("rightClick",t.handleRightClick),n.on("doubleClick",t.handleDoubleClick),n.on("wheel",t.handleWheel),n.on("mousedown",t.handleDown),n.on("mouseup",t.handleUp),n.on("mouseleave",t.handleLeave),n.on("mouseenter",t.handleEnter),e.on("touchdown",t.handleDown),e.on("touchdown",t.handleMove),e.on("touchup",t.handleUp),e.on("touchmove",t.handleMove),e.on("tap",t.handleClick),e.on("doubletap",t.handleDoubleClick),e.on("touchmove",t.handleMoveBody)}function Wf(a,n){var e=a.graph,t=new Set(["x","y","zIndex","type"]);n.eachNodeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=!o||o.some(function(l){return t.has(l)});a.refresh({partialGraph:{nodes:e.nodes()},skipIndexation:!s,schedule:!0})},n.eachEdgeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=o&&["zIndex","type"].some(function(l){return o?.includes(l)});a.refresh({partialGraph:{edges:e.edges()},skipIndexation:!s,schedule:!0})},n.addNodeGraphUpdate=function(r){a.addNode(r.key),a.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},n.updateNodeGraphUpdate=function(r){a.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},n.dropNodeGraphUpdate=function(r){a.removeNode(r.key),a.refresh({schedule:!0})},n.addEdgeGraphUpdate=function(r){var i=r.key;a.edgeGroups.register(i),a.addEdge(i);var o=a.edgeGroups.getSiblings(i),s=$(o),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;a.addEdge(d)}}catch(c){s.e(c)}finally{s.f()}a.refresh({partialGraph:{edges:[i].concat(X(o))},schedule:!0})},n.updateEdgeGraphUpdate=function(r){a.refresh({partialGraph:{edges:[r.key]},skipIndexation:!1,schedule:!0})},n.dropEdgeGraphUpdate=function(r){var i=r.key,o=a.edgeGroups.getSiblings(i);a.edgeGroups.unregister(i),a.removeEdge(i);var s=$(o),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;a.addEdge(d)}}catch(c){s.e(c)}finally{s.f()}a.refresh({schedule:!0})},n.clearEdgesGraphUpdate=function(){a.clearEdgeState(),a.clearEdgeIndices(),a.refresh({schedule:!0})},n.clearGraphUpdate=function(){a.clearEdgeState(),a.clearNodeState(),a.clearEdgeIndices(),a.clearNodeIndices(),a.refresh({schedule:!0})},e.on("nodeAdded",n.addNodeGraphUpdate),e.on("nodeDropped",n.dropNodeGraphUpdate),e.on("nodeAttributesUpdated",n.updateNodeGraphUpdate),e.on("eachNodeAttributesUpdated",n.eachNodeAttributesUpdatedGraphUpdate),e.on("edgeAdded",n.addEdgeGraphUpdate),e.on("edgeDropped",n.dropEdgeGraphUpdate),e.on("edgeAttributesUpdated",n.updateEdgeGraphUpdate),e.on("eachEdgeAttributesUpdated",n.eachEdgeAttributesUpdatedGraphUpdate),e.on("edgesCleared",n.clearEdgesGraphUpdate),e.on("cleared",n.clearGraphUpdate)}function Uf(a,n){a.removeListener("nodeAdded",n.addNodeGraphUpdate),a.removeListener("nodeDropped",n.dropNodeGraphUpdate),a.removeListener("nodeAttributesUpdated",n.updateNodeGraphUpdate),a.removeListener("eachNodeAttributesUpdated",n.eachNodeAttributesUpdatedGraphUpdate),a.removeListener("edgeAdded",n.addEdgeGraphUpdate),a.removeListener("edgeDropped",n.dropEdgeGraphUpdate),a.removeListener("edgeAttributesUpdated",n.updateEdgeGraphUpdate),a.removeListener("eachEdgeAttributesUpdated",n.eachEdgeAttributesUpdatedGraphUpdate),a.removeListener("edgesCleared",n.clearEdgesGraphUpdate),a.removeListener("cleared",n.clearGraphUpdate)}var Hf={x:.5,y:.5,angle:0,ratio:1},qf=8,jf=.001;function Vf(a){var n=a.coords,e=a.nodeData,t=a.dimensions,r=a.stagePadding,i=a.zoomToSizeRatioFunction,o=a.itemSizesReference,s=a.fitLabels,l=a.nodeLabelBox,d=Object.keys(n);if(!d.length)return a.extent;for(var c=i(1)||1,u=o==="positions",f=t.width,g=t.height,h=a.extent,p=0;p<qf;p++){for(var v=Fa(h),m={width:h.x[1]-h.x[0]||1,height:h.y[1]-h.y[0]||1},b=Dt(Hf,t,m,r),y=Zs(b,v({x:0,y:0}),f,g),_=Zs(b,v({x:1,y:0}),f,g),x=Math.hypot(_.x-y.x,_.y-y.y)||1,E=1/0,T=-1/0,w=1/0,S=-1/0,C=0,A=d.length;C<A;C++){var R=d[C],L=e[R],k=L.size/c*(u?x:1),F=-k,z=k,N=-k,I=k;if(s){var G=l(L,k);G&&(G.minX<F&&(F=G.minX),G.maxX>z&&(z=G.maxX),G.minY<N&&(N=G.minY),G.maxY>I&&(I=G.maxY))}var M=n[R],q=M.x,H=M.y;E=Math.min(E,q+F/x),T=Math.max(T,q+z/x),w=Math.min(w,H-I/x),S=Math.max(S,H-N/x)}var K={x:[E,T],y:[w,S]},V=Math.max(K.x[1]-K.x[0],K.y[1]-K.y[0])||1,Z=Math.max(Math.abs(K.x[0]-h.x[0]),Math.abs(K.x[1]-h.x[1]),Math.abs(K.y[0]-h.y[0]),Math.abs(K.y[1]-h.y[1]));if(h=K,Z/V<jf)break}return h}function Zs(a,n,e,t){var r=cn(a,n);return{x:(1+r.x)*e/2,y:(1-r.y)*t/2}}var Xf=typeof navigator<"u"&&/Mac|iP(hone|ad|od)/.test(navigator.platform),Yf=1500,Kf=`.sigma-gesture-hint {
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
}`;function Qs(a){var n,e,t=pn("style");t.textContent=a,document.head.appendChild(t);var r=((n=(e=t.sheet)===null||e===void 0?void 0:e.cssRules.length)!==null&&n!==void 0?n:0)>0;return t.remove(),r}var Yt=null;function Zf(){return Yt===null&&(Yt=Kf,Qs("@scope {}")&&(Yt=`@scope {
`.concat(Yt,`
}`)),Qs("@layer sigma-gesture-hint {}")&&(Yt=`@layer sigma-gesture-hint {
`.concat(Yt,`
}`))),Yt}var Qf=(function(){function a(n){Q(this,a),D(this,"hideTimeout",null),this.styleElement=pn("style"),this.styleElement.textContent=Zf(),n.appendChild(this.styleElement),this.element=pn("div",{opacity:"0"},{class:"sigma-gesture-hint"}),n.appendChild(this.element)}return J(a,[{key:"show",value:function(e,t){var r=this,i=e==="touch"?t.sharedGestureTouchMessage:Xf?t.sharedGestureAppleWheelMessage:t.sharedGestureWheelMessage;i&&(this.element.textContent=i,this.element.style.opacity="1",typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.hideTimeout=window.setTimeout(function(){r.hideTimeout=null,r.element.style.opacity="0"},Yf))}},{key:"kill",value:function(){typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.styleElement.remove(),this.element.remove()}}])})(),Jf=(function(){function a(n){Q(this,a),D(this,"readBuffer",null),D(this,"fence",null),D(this,"result",new Uint8Array(4)),D(this,"generation",0),D(this,"readGeneration",0),D(this,"lastEvent",null),D(this,"active",!1),D(this,"dirty",!1),D(this,"rafId",null),D(this,"killed",!1),this.options=n}return J(a,[{key:"pointerMoved",value:function(e){this.lastEvent=e,this.active=!0,!this.options.isRenderPending()&&this.request()}},{key:"pointerLeft",value:function(){this.active=!1,this.dirty=!1}},{key:"frameRendered",value:function(){this.request()}},{key:"invalidate",value:function(){this.generation++}},{key:"request",value:function(){if(!(this.killed||!this.active||!this.lastEvent)){if(this.fence){this.dirty=!0;return}this.startRead()}}},{key:"startRead",value:function(){var e=this.options,t=e.gl,r=e.getFrameBuffer,i=e.getPixelRatio,o=e.getDownSizingRatio;this.readGeneration=this.generation;var s=this.lastEvent,l=Er(t,s.x,s.y,i(),o()),d=ae(l,2),c=d[0],u=d[1];this.readBuffer||(this.readBuffer=t.createBuffer()),t.bindFramebuffer(t.FRAMEBUFFER,r()),t.bindBuffer(t.PIXEL_PACK_BUFFER,this.readBuffer),t.bufferData(t.PIXEL_PACK_BUFFER,4,t.STREAM_READ),t.readPixels(c,u,1,1,t.RGBA,t.UNSIGNED_BYTE,0),t.bindBuffer(t.PIXEL_PACK_BUFFER,null),t.bindFramebuffer(t.FRAMEBUFFER,null),this.fence=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),t.flush(),this.schedulePoll(s)}},{key:"schedulePoll",value:function(e){var t=this;this.rafId=requestAnimationFrame(function(){t.rafId=null,t.poll(e)})}},{key:"poll",value:function(e){var t=this.options,r=t.gl,i=t.onIndex;if(!(this.killed||!this.fence)){var o=r.clientWaitSync(this.fence,0,0);if(o===r.TIMEOUT_EXPIRED){this.schedulePoll(e);return}if(r.deleteSync(this.fence),this.fence=null,o!==r.WAIT_FAILED&&this.readGeneration===this.generation){r.bindBuffer(r.PIXEL_PACK_BUFFER,this.readBuffer),r.getBufferSubData(r.PIXEL_PACK_BUFFER,0,this.result),r.bindBuffer(r.PIXEL_PACK_BUFFER,null);var s=ae(this.result,4),l=s[0],d=s[1],c=s[2],u=s[3];this.active&&i(Sr(l,d,c,u),e)}this.dirty&&(this.dirty=!1,this.active&&this.lastEvent&&!this.options.isRenderPending()&&this.startRead())}}},{key:"reset",value:function(){this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,this.fence=null,this.readBuffer=null,this.dirty=!1}},{key:"kill",value:function(){this.killed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null;var e=this.options.gl;this.fence&&e.deleteSync(this.fence),this.fence=null,this.readBuffer&&e.deleteBuffer(this.readBuffer),this.readBuffer=null}}])})(),Js=(function(){function a(n,e){Q(this,a),this.key=n,this.size=e}return J(a,null,[{key:"compare",value:function(e,t){return e.size>t.size?-1:e.size<t.size||e.key>t.key?1:-1}}])})(),Za=(function(){function a(){Q(this,a),D(this,"width",0),D(this,"height",0),D(this,"cellSize",0),D(this,"columns",0),D(this,"rows",0),D(this,"cells",{})}return J(a,[{key:"resizeAndClear",value:function(e,t){this.width=e.width,this.height=e.height,this.cellSize=t,this.columns=Math.ceil(e.width/t),this.rows=Math.ceil(e.height/t),this.cells={}}},{key:"getIndex",value:function(e){var t=Math.floor(e.x/this.cellSize),r=Math.floor(e.y/this.cellSize);return r*this.columns+t}},{key:"add",value:function(e,t,r){var i=new Js(e,t),o=this.getIndex(r),s=this.cells[o];s||(s=[],this.cells[o]=s),s.push(i)}},{key:"organize",value:function(){for(var e in this.cells){var t=this.cells[e];t.sort(Js.compare)}}},{key:"getLabelsToDisplay",value:function(e,t,r){var i=this.cellSize*this.cellSize,o=i/e/e,s=o*t/i,l=Math.ceil(s),d=[];if(r)for(var c=Math.max(0,Math.floor(r.x1/this.cellSize)),u=Math.min(this.columns-1,Math.floor(r.x2/this.cellSize)),f=Math.max(0,Math.floor(r.y1/this.cellSize)),g=Math.min(this.rows-1,Math.floor(r.y2/this.cellSize)),h=f;h<=g;h++)for(var p=c;p<=u;p++){var v=h*this.columns+p,m=this.cells[v];if(m)for(var b=0;b<Math.min(l,m.length);b++)d.push(m[b].key)}else for(var y in this.cells)for(var _=this.cells[y],x=0;x<Math.min(l,_.length);x++)d.push(_[x].key);return d}}])})();function eg(a){var n=a.graph,e=a.hoveredNode,t=a.highlightedNodes,r=a.displayedNodeLabels,i=new Set,o=new Set(t);e&&o.add(e);var s=$(o),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;n.hasNode(d)&&n.forEachEdge(d,function(g){i.add(g)})}}catch(g){s.e(g)}finally{s.f()}var c=$(r),u;try{var f=function(){var h=u.value;if(o.has(h))return 1;n.forEachEdge(h,function(p,v,m,b){var y=m===h?b:m;r.has(y)&&i.add(p)})};for(c.s();!(u=c.n()).done;)f()}catch(g){c.e(g)}finally{c.f()}return Array.from(i)}var En=150,Sn=50,tg={both:0,node:1,label:2},ng={over:0,above:1,below:2,auto:3},el=12,ag=3,rg=(function(){function a(n){Q(this,a),D(this,"labelGrid",new Za),D(this,"edgeAnchorGrid",new Za),D(this,"displayedNodeLabels",new Set),D(this,"displayedEdgeLabels",new Set),D(this,"edgeLabelCandidates",[]),D(this,"renderedNodeLabels",new Set),D(this,"labelSizeCache",new Map),D(this,"framePassPoints",new Float32Array(0)),D(this,"labelsDirty",!0),this.internals=n}return J(a,[{key:"resetFrame",value:function(){this.displayedNodeLabels=new Set,this.renderedNodeLabels=new Set,this.labelSizeCache.clear()}},{key:"clearEdgeLabels",value:function(){this.displayedEdgeLabels=new Set}},{key:"resetLabelGrid",value:function(){this.labelGrid=new Za,this.edgeAnchorGrid=new Za}},{key:"processWebGLLabels",value:function(e){for(var t,r=this.internals,i=r.labelProgram,o=r.primitives,s=r.nodeDataCache,l=(o==null||(t=o.nodes)===null||t===void 0||(t=t.label)===null||t===void 0||(t=t.font)===null||t===void 0?void 0:t.family)||"sans-serif",d=new Map,c=0,u=e.length;c<u;c++){var f=e[c],g=s[f];if(!(g.visibility==="hidden"||!g.label)){var h=g.labelFont||l,p=d.get(h);p?p.push(g.label):d.set(h,[g.label])}}var v=$(d),m;try{for(v.s();!(m=v.n()).done;){var b=ae(m.value,2),y=b[0],_=b[1],x=Na(y),E=x.family,T=x.weight,w=x.style,S=i.registerFont(E,T,w);i.ensureGlyphsReady(_,S)}}catch(C){v.e(C)}finally{v.f()}}},{key:"measureNodeLabel",value:function(e){var t,r;if(!e.label)return{width:0,height:0,textHeight:0};var i=this.internals,o=i.labelProgram,s=i.primitives,l=(t=e.labelSize)!==null&&t!==void 0?t:14,d=e.labelFont||(s==null||(r=s.nodes)===null||r===void 0||(r=r.label)===null||r===void 0||(r=r.font)===null||r===void 0?void 0:r.family)||"sans-serif",c="".concat(e.label,"|").concat(l,"|").concat(d);if(this.labelSizeCache.has(c))return this.labelSizeCache.get(c);var u=Na(d),f=u.family,g=u.weight,h=u.style,p=o.registerFont(f,g,h),v=o.measureLabel(e.label,l,p);return this.labelSizeCache.set(c,v),v}},{key:"nodeLabelBox",value:function(e,t){var r,i,o,s,l;if(e.visibility==="hidden"||e.labelVisibility==="hidden")return null;var d=this.measureNodeLabel(e),c=d.width,u=d.height,f=d.textHeight;if(!c)return null;var g=(r=(i=this.internals.primitives)===null||i===void 0||(i=i.nodes)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:bn,h=t+g,p=e.labelBackgroundColor?(o=e.labelBackgroundPadding)!==null&&o!==void 0?o:Yr:0,v=c/2,m=u/2,b=v+p,y=m+p,_=f/2,x=0,E=0;switch((s=e.labelPosition)!==null&&s!==void 0?s:"right"){case"left":x=-(h+v);break;case"above":E=-(h+_);break;case"below":E=h+_;break;case"over":break;default:x=h+v}var T=(l=e.labelAngle)!==null&&l!==void 0?l:0,w=Tr({x,y:E},T),S=w.x,C=w.y,A=Math.abs(Math.cos(T)),R=Math.abs(Math.sin(T)),L=A*b+R*y,k=R*b+A*y;return{minX:S-L,maxX:S+L,minY:C-k,maxY:C+k}}},{key:"computeDisplayedNodeLabels",value:function(){var e=this.internals.getCameraState(),t=this.internals.getDimensions(),r=t.width,i=t.height,o=this.internals.viewportToFramedGraph({x:-En,y:-Sn}),s=this.internals.viewportToFramedGraph({x:r+En,y:-Sn}),l=this.internals.viewportToFramedGraph({x:-En,y:i+Sn}),d=this.internals.viewportToFramedGraph({x:r+En,y:i+Sn}),c=Math.min(o.x,s.x,l.x,d.x),u=Math.max(o.x,s.x,l.x,d.x),f=Math.min(o.y,s.y,l.y,d.y),g=Math.max(o.y,s.y,l.y,d.y),h=Dt({x:.5,y:.5,ratio:1,angle:0},{width:r,height:i},this.internals.getGraphDimensions(),this.internals.getStagePadding()),p=function(G){var M=cn(h,G);return{x:(1+M.x)*r/2,y:(1-M.y)*i/2}},v=p({x:c,y:f}),m=p({x:u,y:f}),b=p({x:c,y:g}),y=p({x:u,y:g}),_={x1:Math.min(v.x,m.x,b.x,y.x),y1:Math.min(v.y,m.y,b.y,y.y),x2:Math.max(v.x,m.x,b.x,y.x),y2:Math.max(v.y,m.y,b.y,y.y)},x=this.internals,E=x.settings,T=x.nodeDataCache,w=x.nodesWithForcedLabels,S=this.labelGrid.getLabelsToDisplay(e.ratio,E.labelDensity,_);$r(S,w);for(var C=0,A=S.length;C<A;C++){var R=S[C],L=T[R];if(!this.displayedNodeLabels.has(R)&&!(L.visibility==="hidden"||L.labelVisibility==="hidden")&&L.label&&!(L.x<c||L.x>u||L.y<f||L.y>g)){var k=this.internals.framedGraphToViewport(L),F=k.x,z=k.y,N=this.internals.scaleSize(L.size);!Pt(L)&&N<E.labelRenderedSizeThreshold||F<-En-N||F>r+En+N||z<-Sn-N||z>i+Sn+N||this.displayedNodeLabels.add(R)}}}},{key:"buildFramePassPoints",value:function(){var e=this.internals,t=e.nodeDataCache,r=e.nodeDataTexture;if(!r)return{data:this.framePassPoints,count:0};var i=this.displayedNodeLabels.size*3;this.framePassPoints.length<i&&(this.framePassPoints=new Float32Array(i));var o=this.framePassPoints,s=0,l=$(this.displayedNodeLabels),d;try{for(l.s();!(d=l.n()).done;){var c,u,f=d.value,g=t[f];if(g){var h=r.getIndex(f);h<0||(o[s*3]=h,o[s*3+1]=(c=mn[g.labelPosition||mt.labelPosition])!==null&&c!==void 0?c:0,o[s*3+2]=(u=g.labelAngle)!==null&&u!==void 0?u:0,s++)}}}catch(p){l.e(p)}finally{l.f()}return{data:o,count:s}}},{key:"renderWebGLLabels",value:function(e,t){var r=this.internals,i=r.nodeDataCache,o=r.labelProgram,s=r.primitives,l=r.nodeDataTexture,d=[],c=$(this.displayedNodeLabels),u;try{for(c.s();!(u=c.n()).done;){var f=u.value;if(!this.renderedNodeLabels.has(f)){var g=i[f];t&&g.labelDepth!==t||(this.renderedNodeLabels.add(f),d.push(f))}}}catch(Fe){c.e(Fe)}finally{c.f()}if(d.length!==0){if(this.labelsDirty){for(var h,p,v,m=0,b=0,y=d.length;b<y;b++){var _=i[d[b]];m+=_.label.length}o.reallocate(m);for(var x=14,E=(h=s==null||(p=s.nodes)===null||p===void 0||(p=p.label)===null||p===void 0?void 0:p.margin)!==null&&h!==void 0?h:bn,T=mt.labelPosition,w=(s==null||(v=s.nodes)===null||v===void 0||(v=v.label)===null||v===void 0||(v=v.font)===null||v===void 0?void 0:v.family)||"sans-serif",S=new Map,C=0,A=0,R=d.length;A<R;A++){var L,k,F,z,N=d[A],I=i[N],G=I.labelFont||w,M=S.get(G);if(M===void 0){var q=Na(G),H=q.family,K=q.weight,V=q.style;M=o.registerFont(H,K,V),S.set(G,M)}var Z={text:I.label,x:I.x,y:I.y,size:(L=I.labelSize)!==null&&L!==void 0?L:x,color:I.labelColor,nodeSize:I.size,margin:E,position:(k=I.labelPosition)!==null&&k!==void 0?k:T,hidden:!1,forceLabel:Pt(I),type:"default",zIndex:(F=I.zIndex)!==null&&F!==void 0?F:0,parentType:"node",parentKey:N,fontKey:M,labelAngle:(z=I.labelAngle)!==null&&z!==void 0?z:0,nodeIndex:l.getIndex(N)},et=o.processLabel(N,C,Z);C+=et}o.invalidateBuffers()}o.render(e)}}},{key:"renderBackdrops",value:function(e,t){var r=this.internals,i=r.backdropProgram,o=r.nodeDataCache,s=r.nodesWithBackdrop,l=r.attachmentManager,d=r.pixelRatio,c=r.nodeDataTexture,u=[],f=$(s),g;try{for(f.s();!(g=f.n()).done;){var h,p=g.value,v=o[p];if(!(!v||v.visibility==="hidden")&&!(t&&v.depth!==t)){var m=(h=c?.getIndex(p))!==null&&h!==void 0?h:-1;m<0||u.push({key:p,nodeIndex:m})}}}catch(zt){f.e(zt)}finally{f.f()}if(u.length!==0){i.reallocate(u.length);for(var b=0;b<u.length;b++){var y,_,x,E,T,w,S,C,A=u[b],R=A.key,L=A.nodeIndex,k=o[R],F=this.displayedNodeLabels.has(R),z=F?this.measureNodeLabel(k):{width:0,height:0,textHeight:0},N=z.textHeight,I=z.width,G=z.height,M=0,q=0;if(F&&k.labelAttachment&&l){var H=l.getEntry(R,k.labelAttachment);if(H){var K=k.labelAttachmentPlacement||"below";if(K==="below"||K==="above"){var V=H.height/d;G+=V+Gt,I=Math.max(I,H.width/d),q=K==="below"?(V+Gt)/2:-(V+Gt)/2}else{var Z=H.width/d;I+=Z+Gt,G=Math.max(G,H.height/d),M=K==="right"?(Z+Gt)/2:-(Z+Gt)/2}}}var et=k.backdropColor?kt(k.backdropColor):[255,255,255,255],Fe=k.backdropShadowColor?kt(k.backdropShadowColor):[0,0,0,128],ct=et.map(function(zt){return zt/255}),Qt=Fe.map(function(zt){return zt/255}),wn=(y=k.backdropShadowBlur)!==null&&y!==void 0?y:12,An=(_=k.backdropPadding)!==null&&_!==void 0?_:6,Rn=k.backdropBorderColor?kt(k.backdropBorderColor):[0,0,0,0],Tl=Rn.map(function(zt){return zt/255}),El=(x=k.backdropBorderWidth)!==null&&x!==void 0?x:0,Sl=(E=k.backdropCornerRadius)!==null&&E!==void 0?E:0,pi=(T=k.backdropLabelPadding)!==null&&T!==void 0?T:-1,wl=pi<0?An:pi,Al=(w=tg[(S=k.backdropArea)!==null&&S!==void 0?S:"both"])!==null&&w!==void 0?w:0,Rl={key:R,nodeIndex:L,label:k.label,labelWidth:I,labelHeight:G,textHeight:N,type:"default",position:k.labelPosition||mt.labelPosition,labelAngle:(C=k.labelAngle)!==null&&C!==void 0?C:0,backdropColor:ct,backdropShadowColor:Qt,backdropShadowBlur:wn,backdropPadding:An,backdropBorderColor:Tl,backdropBorderWidth:El,backdropCornerRadius:Sl,backdropLabelPadding:wl,backdropArea:Al,labelBoxOffset:[M,q]};i.processBackdrop(b,Rl)}i.invalidateBuffers(),i.render(e)}}},{key:"renderLabelBackgrounds",value:function(e,t){var r=this.internals,i=r.labelBackgroundProgram,o=r.nodeDataCache,s=r.nodeDataTexture,l=ke.nodeLabel.writesPickingThisFrame(this.internals),d=[],c=$(this.displayedNodeLabels),u;try{for(c.s();!(u=c.n()).done;){var f=u.value,g=o[f];!g||g.visibility==="hidden"||t&&g.labelDepth!==t||!l&&!g.labelBackgroundColor||d.push(f)}}catch(L){c.e(L)}finally{c.f()}if(d.length!==0){i.reallocate(d.length);for(var h=0;h<d.length;h++){var p,v,m,b,y=d[h],_=o[y],x=(p=s?.getIndex(y))!==null&&p!==void 0?p:-1;if(!(x<0)){var E=this.measureNodeLabel(_),T=E.width,w=E.height,S=E.textHeight,C=Kt(this.internals.pickingState,"nodeLabel",y)||Kt(this.internals.pickingState,"node",y),A=_.labelBackgroundColor?Ze(_.labelBackgroundColor):Ze("transparent"),R={nodeIndex:x,id:un(C),color:A,labelWidth:T,labelHeight:w,textHeight:S,positionMode:(v=mn[_.labelPosition||mt.labelPosition])!==null&&v!==void 0?v:0,labelAngle:(m=_.labelAngle)!==null&&m!==void 0?m:0,padding:(b=_.labelBackgroundPadding)!==null&&b!==void 0?b:Yr};i.processLabelBackground(h,R)}}i.invalidateBuffers(),i.render(e)}}},{key:"cacheAttachments",value:function(e){var t=this.internals,r=t.attachmentManager,i=t.pixelRatio,o=t.nodeDataCache,s=t.nodesWithBackdrop,l=t.graph;if(r){var d=$(s),c;try{for(d.s();!(c=d.n()).done;){var u=c.value;if(this.displayedNodeLabels.has(u)){var f=o[u];if(!(!f||f.visibility==="hidden")&&!(e&&f.depth!==e)&&f.labelAttachment){var g=l.getNodeAttributes(u),h=this.measureNodeLabel(f),p=h.width,v=h.height,m={node:u,attributes:g,pixelRatio:i,labelWidth:p,labelHeight:v};r.renderAttachment(u,f.labelAttachment,m)}}}}catch(b){d.e(b)}finally{d.f()}r.regenerateAtlas()}}},{key:"renderAttachments",value:function(e,t){var r=this.internals,i=r.attachmentManager,o=r.attachmentProgram,s=r.nodeDataCache,l=r.nodesWithBackdrop,d=r.pixelRatio,c=r.nodeDataTexture;if(!(!i||!o)){var u=0;o.reallocateAttachments(l.size);var f=$(l),g;try{for(f.s();!(g=f.n()).done;){var h,p,v,m,b=g.value;if(this.displayedNodeLabels.has(b)){var y=s[b];if(!(!y||y.visibility==="hidden")&&!(t&&y.labelDepth!==t)&&y.labelAttachment){var _=i.getEntry(b,y.labelAttachment);if(_){var x=(h=c?.getIndex(b))!==null&&h!==void 0?h:-1;if(!(x<0)){var E=this.measureNodeLabel(y),T=E.width,w=E.height,S=E.textHeight,C=(p=bs[y.labelAttachmentPlacement||"below"])!==null&&p!==void 0?p:0;o.processAttachment(u,{nodeIndex:x,atlasX:_.x,atlasY:_.y,atlasW:_.width,atlasH:_.height,attachWidth:_.width/d,attachHeight:_.height/d,positionMode:(v=mn[y.labelPosition||mt.labelPosition])!==null&&v!==void 0?v:0,attachmentPlacement:C,labelWidth:T,labelHeight:w,textHeight:S,labelAngle:(m=y.labelAngle)!==null&&m!==void 0?m:0}),u++}}}}}}catch(A){f.e(A)}finally{f.f()}u!==0&&(o.reallocateAttachments(u),i.bindTexture(Yn),o.invalidateBuffers(),o.render(e))}}},{key:"computeDisplayedEdgeLabels",value:function(){var e=this.internals,t=e.graph,r=e.stateManager,i=e.settings,o=e.edgesWithForcedLabels,s=r.getHighlightedNodes(),l=i.edgeLabelAnchors==="allNodes"?new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio,i.labelDensity)):this.displayedNodeLabels,d=r.hovered,c=eg({graph:t,hoveredNode:d?.kind==="node"?d.key:null,displayedNodeLabels:l,highlightedNodes:s});$r(c,o),this.edgeLabelCandidates=c,this.displayedEdgeLabels=new Set}},{key:"filterEdgeLabelsForDepth",value:function(e){for(var t=this.internals,r=t.graph,i=t.nodeDataCache,o=t.edgeDataCache,s=[],l=new Set,d=0,c=this.edgeLabelCandidates.length;d<c;d++){var u=this.edgeLabelCandidates[d];if(!l.has(u)){l.add(u);var f=r.extremities(u),g=i[f[0]],h=i[f[1]],p=o[u];!p||!g||!h||p.visibility==="hidden"||p.labelVisibility==="hidden"||g.visibility==="hidden"||h.visibility==="hidden"||e&&p.labelDepth!==e||p.label&&s.push(u)}}return s}},{key:"renderEdgeLabels",value:function(e,t){var r=this.internals,i=r.graph,o=r.nodeDataCache,s=r.edgeDataCache,l=r.primitives,d=r.edgeLabelProgram,c=r.nodeDataTexture,u=r.edgeDataTexture;if(d){var f=this.filterEdgeLabelsForDepth(t),g=$(f),h;try{for(g.s();!(h=g.n()).done;){var p=h.value;this.displayedEdgeLabels.add(p)}}catch(Z){g.e(Z)}finally{g.f()}if(f.length!==0){if(this.labelsDirty){var v,m,b=0,y=$(f),_;try{for(y.s();!(_=y.n()).done;){var x=_.value;b+=s[x].label.length}}catch(Z){y.e(Z)}finally{y.f()}d.reallocate(b);var E=(v=l==null||(m=l.edges)===null||m===void 0||(m=m.label)===null||m===void 0?void 0:m.margin)!==null&&v!==void 0?v:5,T="over",w=0,S=$(f),C;try{for(S.s();!(C=S.n()).done;){var A,R,L=C.value,k=i.extremities(L),F=k[0],z=k[1],N=o[F],I=o[z],G=s[L],M=c.getIndex(F),q=c.getIndex(z),H=u.getIndex(L),K={text:G.label,x:(N.x+I.x)/2,y:(N.y+I.y)/2,size:el,color:G.labelColor,nodeSize:0,nodeIndex:-1,margin:E,position:(A=G.labelPosition)!==null&&A!==void 0?A:T,hidden:!1,forceLabel:Pt(G),type:"default",zIndex:(R=G.zIndex)!==null&&R!==void 0?R:0,parentType:"edge",parentKey:L,fontKey:"",labelAngle:0,sourceX:N.x,sourceY:N.y,targetX:I.x,targetY:I.y,sourceSize:N.size,targetSize:I.size,sourceShape:N.shape||"circle",targetShape:I.shape||"circle",edgeSize:G.size,offset:0,edgeAttributes:G,sourceNodeIndex:M,targetNodeIndex:q,edgeIndex:H},V=d.processEdgeLabel(L,w,K);w+=V}}catch(Z){S.e(Z)}finally{S.f()}d.invalidateBuffers()}d.render(e)}}}},{key:"renderEdgeLabelBackgrounds",value:function(e,t){var r,i,o=this.internals,s=o.edgeLabelBackgroundProgram,l=o.edgeLabelProgram,d=o.edgeDataCache,c=o.primitives,u=o.edgeDataTexture;if(!(!u||!l||!s)){var f=ke.edgeLabel.writesPickingThisFrame(this.internals),g=(r=c==null||(i=c.edges)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:5,h="over",p=this.filterEdgeLabelsForDepth(t),v=[],m=$(p),b;try{for(m.s();!(b=m.n()).done;){var y=b.value;!f&&!d[y].labelBackgroundColor||v.push(y)}}catch(N){m.e(N)}finally{m.f()}if(v.length!==0){s.reallocate(v.length);for(var _=0;_<v.length;_++){var x,E,T,w=v[_],S=d[w],C=S.label,A=l.measureLabelAtlasWidth(C),R=(x=S.labelPosition)!==null&&x!==void 0?x:h,L=typeof R=="string"&&(E=ng[R])!==null&&E!==void 0?E:0,k=Kt(this.internals.pickingState,"edgeLabel",w)||Kt(this.internals.pickingState,"edge",w),F=S.labelBackgroundColor?Ze(S.labelBackgroundColor):Ze("transparent"),z={edgeIndex:u.getIndex(w),baseFontSize:el,totalTextWidth:A,positionMode:L,margin:g,padding:(T=S.labelBackgroundPadding)!==null&&T!==void 0?T:ag,color:F,id:un(k),edgeAttributes:S};s.processEdgeLabelBackground(_,w,z)}s.invalidateBuffers(),s.render(e)}}}}])})(),ig=(function(){function a(n,e,t,r){Q(this,a),D(this,"nodeStates",new Map),D(this,"edgeStates",new Map),D(this,"hovered",null),D(this,"dirtyNodes",new Set),D(this,"dirtyEdges",new Set),D(this,"graphStateChanged",!1),D(this,"graphStateFlagsDirty",!1),this.scheduleRefresh=n,this.customNodeStateDefaults=e,this.customEdgeStateDefaults=t,this.customGraphStateDefaults=r,this.graphState=Pr(r)}return J(a,[{key:"getNodeState",value:function(e){e=""+e;var t=this.nodeStates.get(e);return t||(t=Uo(this.customNodeStateDefaults),this.nodeStates.set(e,t)),t}},{key:"getEdgeState",value:function(e){e=""+e;var t=this.edgeStates.get(e);return t||(t=Ho(this.customEdgeStateDefaults),this.edgeStates.set(e,t)),t}},{key:"getGraphState",value:function(){return this.flushGraphStateFlags(),this.graphState}},{key:"getHighlightedNodes",value:function(){var e=new Set,t=$(this.nodeStates),r;try{for(t.s();!(r=t.n()).done;){var i=ae(r.value,2),o=i[0],s=i[1];s.isHighlighted&&e.add(o)}}catch(l){t.e(l)}finally{t.f()}return e}},{key:"setNodeState",value:function(e,t){e=""+e;var r=this.getNodeState(e);if(gn(r,t)){var i=O(O({},r),t);this.nodeStates.set(e,i),this.dirtyNodes.add(e),this.updateHoveredNodeTracking(e,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setEdgeState",value:function(e,t){e=""+e;var r=this.getEdgeState(e);if(gn(r,t)){var i=O(O({},r),t);this.edgeStates.set(e,i),this.dirtyEdges.add(e),this.updateHoveredEdgeTracking(e,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setGraphState",value:function(e){if(gn(this.graphState,e)){var t=O(O({},this.graphState),e);t.isIdle=!t.isPanning&&!t.isZooming&&!t.isDragging,this.graphState=t,this.graphStateChanged=!0,this.scheduleRefresh()}}},{key:"setNodesState",value:function(e,t){var r=!1,i=$(e),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getNodeState(s);if(gn(l,t)){var d=O(O({},l),t);this.nodeStates.set(s,d),this.dirtyNodes.add(s),this.updateHoveredNodeTracking(s,l,d),r=!0}}}catch(c){i.e(c)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"setEdgesState",value:function(e,t){var r=!1,i=$(e),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getEdgeState(s);if(gn(l,t)){var d=O(O({},l),t);this.edgeStates.set(s,d),this.dirtyEdges.add(s),this.updateHoveredEdgeTracking(s,l,d),r=!0}}}catch(c){i.e(c)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"removeNode",value:function(e){this.nodeStates.delete(e),this.dirtyNodes.delete(e),this.clearHoveredFor("node",e)}},{key:"removeEdge",value:function(e){this.edgeStates.delete(e),this.dirtyEdges.delete(e),this.clearHoveredFor("edge",e)}},{key:"pruneNodes",value:function(e){var t=$(this.nodeStates.keys()),r;try{for(t.s();!(r=t.n()).done;){var i=r.value;e(i)||this.removeNode(i)}}catch(o){t.e(o)}finally{t.f()}}},{key:"pruneEdges",value:function(e){var t=$(this.edgeStates.keys()),r;try{for(t.s();!(r=t.n()).done;){var i=r.value;e(i)||this.removeEdge(i)}}catch(o){t.e(o)}finally{t.f()}}},{key:"clearNodes",value:function(){this.nodeStates.clear(),this.dirtyNodes.clear(),this.clearHoveredForKinds(li("node"))}},{key:"clearEdges",value:function(){this.edgeStates.clear(),this.dirtyEdges.clear(),this.clearHoveredForKinds(li("edge"))}},{key:"resetGraphState",value:function(){this.graphState=Pr(this.customGraphStateDefaults),this.graphStateChanged=!1,this.graphStateFlagsDirty=!1}},{key:"clearDirtyTracking",value:function(){this.dirtyNodes.clear(),this.dirtyEdges.clear(),this.graphStateChanged=!1}},{key:"setHovered",value:function(e){this.hovered=e}},{key:"clearHoveredFor",value:function(e,t){this.hovered&&this.hovered.key===t&&li(e).includes(this.hovered.kind)&&(this.hovered=null)}},{key:"clearHoveredForKinds",value:function(e){this.hovered&&e.includes(this.hovered.kind)&&(this.hovered=null)}},{key:"updateGraphStateFromNodes",value:function(){var e,t=!1,r=!1,i=!1,o=$(this.nodeStates),s;try{for(o.s();!(s=o.n()).done;){var l=ae(s.value,2),d=l[1];if(d.isHovered&&(t=!0),d.isHighlighted&&(r=!0),d.isDragged&&(i=!0),t&&r&&i)break}}catch(u){o.e(u)}finally{o.f()}!t&&((e=this.hovered)===null||e===void 0?void 0:e.kind)==="edge"&&(t=!0);var c=!this.graphState.isPanning&&!this.graphState.isZooming&&!i;(this.graphState.hasHovered!==t||this.graphState.hasHighlighted!==r||this.graphState.isDragging!==i||this.graphState.isIdle!==c)&&(this.graphStateChanged=!0),this.graphState=O(O({},this.graphState),{},{hasHovered:t,hasHighlighted:r,isDragging:i,isIdle:c})}},{key:"updateGraphStateFromEdges",value:function(){var e,t=((e=this.hovered)===null||e===void 0?void 0:e.kind)==="node";if(!t){var r=$(this.edgeStates),i;try{for(r.s();!(i=r.n()).done;){var o=ae(i.value,2),s=o[1];if(s.isHovered){t=!0;break}}}catch(l){r.e(l)}finally{r.f()}}this.graphState.hasHovered!==t&&(this.graphStateChanged=!0),this.graphState=O(O({},this.graphState),{},{hasHovered:t})}},{key:"flushGraphStateFlags",value:function(){this.graphStateFlagsDirty&&(this.updateGraphStateFromNodes(),this.updateGraphStateFromEdges(),this.graphStateFlagsDirty=!1)}},{key:"updateHoveredNodeTracking",value:function(e,t,r){var i;if(t.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="node"&&this.hovered.key!==e){var s=this.hovered.key,l=this.getNodeState(s);this.nodeStates.set(s,O(O({},l),{},{isHovered:!1})),this.dirtyNodes.add(s)}this.hovered={kind:"node",key:e}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="node"&&this.hovered.key===e&&(this.hovered=null)}},{key:"updateHoveredEdgeTracking",value:function(e,t,r){var i;if(t.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="edge"&&this.hovered.key!==e){var s=this.hovered.key,l=this.getEdgeState(s);this.edgeStates.set(s,O(O({},l),{},{isHovered:!1})),this.dirtyEdges.add(s)}this.hovered={kind:"edge",key:e}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="edge"&&this.hovered.key===e&&(this.hovered=null)}}])})(),tl=1,nl=2,al=3,rl=4,og=(function(a){function n(e,t){var r,i,o,s,l,d=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};Q(this,n),l=fe(this,n),D(l,"nodeReducer",null),D(l,"edgeReducer",null),D(l,"stageCanvas",null),D(l,"mouseLayer",null),D(l,"gestureHint",null),D(l,"extraElements",{}),D(l,"webGLContext",null),D(l,"pickingFrameBuffer",null),D(l,"pickingTexture",null),D(l,"pickingDepthBuffer",null),D(l,"activeListeners",{}),D(l,"nodeVariableEntries",[]),D(l,"edgeVariableEntries",[]),D(l,"edgePathsByName",new Map),D(l,"nodeProgramIndex",{}),D(l,"edgeProgramIndex",{}),D(l,"edgeTextureIndexCache",{}),D(l,"nodeGraphCoords",{}),D(l,"nodeExtent",{x:[0,1],y:[0,1]}),D(l,"matrix",Ke()),D(l,"invMatrix",Ke()),D(l,"correctionRatio",1),D(l,"frameId",0),D(l,"customBBox",null),D(l,"gpuTimerExt",void 0),D(l,"activeGpuTimerQuery",null),D(l,"pendingGpuTimerQueries",[]),D(l,"normalizationFunction",Fa({x:[0,1],y:[0,1]})),D(l,"graphToViewportRatio",1),D(l,"pickingState",If()),D(l,"prevNodeVisibilities",{}),D(l,"width",0),D(l,"height",0),D(l,"autoRescaleFrozen",!1),D(l,"stylesDeclaration",null),D(l,"resolvedStageStyle",{}),D(l,"renderFrame",null),D(l,"contextLost",!1),D(l,"pendingProcess","full"),D(l,"needToRefreshState",!1),D(l,"checkEdgesEventsFrame",null),D(l,"edgeStyleAnalysis",{dependency:"static",xAttribute:null,yAttribute:null}),D(l,"depthLayers",X(Ra)),D(l,"customLayerPrograms",new Map),D(l,"nodeShapeSlug",null),D(l,"sdfAtlas",null),D(l,"depthRanges",{nodes:{},edges:{}}),D(l,"nodeBaseDepth",{}),D(l,"edgeBaseDepth",{});var c=d.primitives,u=d.styles,f=d.settings,g=f===void 0?{}:f,h=d.nodeReducer,p=d.edgeReducer,v=d.customNodeState,m=d.customEdgeState,b=d.customGraphState;l.stateManager=new ig(function(){return l.scheduleStateRefresh()},v,m,b);var y=c??Vo;l.stylesDeclaration=u?{nodes:(r=u.nodes)!==null&&r!==void 0?r:Ct.nodes,edges:(i=u.edges)!==null&&i!==void 0?i:Ct.edges,stage:u.stage}:Ct,l.nodeReducer=h??null,l.edgeReducer=p??null;var _=Fr(l.stylesDeclaration.nodes);l.nodeReducer&&(_.dependency="graph-state"),l.edgeStyleAnalysis=Fr(l.stylesDeclaration.edges),l.edgeReducer&&(l.edgeStyleAnalysis.dependency="graph-state"),l.stylesDeclaration.stage&&(l.resolvedStageStyle=Mr(l.stylesDeclaration.stage,l.stateManager.graphState));var x=Jo(g);if(Ga(x),x.enableNodeDrag){var E=_.xAttribute,T=_.yAttribute;if((!E||!T)&&!x.dragPositionToAttributes)throw new Error('Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. Either use attribute bindings for x/y in your node styles (e.g. `x: { attribute: "x" }`), or provide a `dragPositionToAttributes` setting.')}if(Qo(e),!(t instanceof HTMLElement))throw new Error("Sigma: container should be an html element.");l.container=t,l.edgeGroups=new Ff(e,function(I,G){for(var M=0;M<I.length;M++){var q=l.stateManager.getEdgeState(I[M]);q.parallelIndex=M,q.parallelCount=G}});var w=new Pf(e,l.viewportToGraph.bind(l),l.setNodesState.bind(l),function(I,G){return l.emit(I,G)});if(l.depthLayers=(o=y.depthLayers)!==null&&o!==void 0?o:X(Ra),!(u!=null&&u.nodes)&&!wa.every(function(I){return l.depthLayers.includes(I)}))throw new Error("Sigma: depthLayers must include ".concat(wa.join(", ")," for the built-in node styles."));if(!(u!=null&&u.edges)&&!Aa.every(function(I){return l.depthLayers.includes(I)}))throw new Error("Sigma: depthLayers must include ".concat(Aa.join(", ")," for the built-in edge styles."));l.itemBuckets={nodes:new ri(l.depthLayers),edges:new ri(l.depthLayers)},l.initWebGLContext(),l.mouseLayer=pn("div",{position:"absolute",touchAction:"none",userSelect:"none"},{class:"sigma-mouse"}),l.container.appendChild(l.mouseLayer),l.resolvedStageStyle.background&&(l.container.style.backgroundColor=l.resolvedStageStyle.background),l.resolvedStageStyle.cursor&&(l.container.style.cursor=l.resolvedStageStyle.cursor);var S=new Os(l.webGLContext),C=new ii(l.webGLContext,{channels:1}),A=new Bs(l.webGLContext),R=new ii(l.webGLContext,{channels:4}),L=l.webGLContext,k=new Jf({gl:L,getFrameBuffer:function(){return l.pickingFrameBuffer},getPixelRatio:function(){return l.internals.pixelRatio},getDownSizingRatio:function(){return l.internals.settings.pickingDownSizingRatio},isRenderPending:function(){return l.renderFrame!==null},onIndex:function(G,M){var q;return ll(l.internals,(q=l.pickingState.lookup[G])!==null&&q!==void 0?q:null,M)}}),F=l.initPrograms(y,x),z=y==null||(s=y.nodes)===null||s===void 0?void 0:s.labelAttachments,N=null;return z&&Object.keys(z).length>0&&(N=new $s(L,z,function(){return l.scheduleRender()})),l.internals=O(O({nodeDataCache:{},edgeDataCache:{},nodesWithForcedLabels:new Set,nodesWithBackdrop:new Set,edgesWithForcedLabels:new Set,settings:x,primitives:y,pixelRatio:Wn(),graph:e,stateManager:l.stateManager,dragManager:w,hoverResolver:k,nodeStyleAnalysis:_,pickingState:l.pickingState},F),{},{attachmentManager:N,nodeDataTexture:S,nodeFrameTexture:C,edgeDataTexture:A,edgeFrameTexture:R,getDimensions:function(){return l.getDimensions()},getGraphDimensions:function(){return l.getGraphDimensions()},getStagePadding:function(){return l.getStagePadding()},getCameraState:function(){return l.camera.getState()},getHitAtPosition:function(G){return l.getHitAtPosition(G)},setNodeState:function(G,M){return l.setNodeState(G,M)},setEdgeState:function(G,M){return l.setEdgeState(G,M)},updateContainerCursor:function(){return l.updateContainerCursor()},scheduleRefresh:function(){return l.scheduleRefresh()},viewportToFramedGraph:function(G){return l.viewportToFramedGraph(G)},viewportToGraph:function(G){return l.viewportToGraph(G)},framedGraphToViewport:function(G){return l.framedGraphToViewport(G)},scaleSize:function(G){return l.scaleSize(G)},emit:function(G,M){return l.emit(G,M)}}),l.labelRenderer=new rg(l.internals),l.resize(),l.initializeWebGLLabels(),l.camera=new Hs,l.bindCameraHandlers(),l.mouseCaptor=new Df(l.mouseLayer,l),l.mouseCaptor.setSettings(l.internals.settings),l.touchCaptor=new Cf(l.mouseLayer,l),l.touchCaptor.setSettings(l.internals.settings),l.bindEventHandlers(),l.bindGraphHandlers(),l.handleSettingsUpdate(),l.refresh(),l}return ge(n,a),J(n,[{key:"initializeWebGLLabels",value:function(){this.sdfAtlas=new qt,this.sdfAtlas.registerFont({family:"sans-serif",weight:"normal",style:"normal"})}},{key:"resetWebGLTexture",value:function(){var t=this.webGLContext;if(!this.pickingFrameBuffer)return this;var r=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),i=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);t.bindFramebuffer(t.FRAMEBUFFER,this.pickingFrameBuffer),this.pickingTexture&&t.deleteTexture(this.pickingTexture);var o=t.createTexture();o&&(t.bindTexture(t.TEXTURE_2D,o),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,r,i,0,t.RGBA,t.UNSIGNED_BYTE,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,o,0),this.pickingTexture=o),this.pickingDepthBuffer&&t.deleteRenderbuffer(this.pickingDepthBuffer);var s=t.createRenderbuffer();return s&&(t.bindRenderbuffer(t.RENDERBUFFER,s),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT16,r,i),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,s),this.pickingDepthBuffer=s),t.bindFramebuffer(t.FRAMEBUFFER,null),this}},{key:"bindCameraHandlers",value:function(){var t=this;return this.activeListeners.camera=function(){t.refreshMatrices(),t.labelRenderer.labelsDirty=!0,t.scheduleRender()},this.activeListeners.cameraAnimationStart=function(r){var i=r.from,o=r.to;i.ratio!==o.ratio&&t.stateManager.setGraphState({isZooming:!0})},this.activeListeners.cameraAnimationEnd=function(){t.stateManager.setGraphState({isZooming:!1})},this.camera.on("updated",this.activeListeners.camera),this.camera.on("animationStart",this.activeListeners.cameraAnimationStart),this.camera.on("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"unbindCameraHandlers",value:function(){return this.camera.removeListener("updated",this.activeListeners.camera),this.camera.removeListener("animationStart",this.activeListeners.cameraAnimationStart),this.camera.removeListener("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"getHitAtPosition",value:function(t){var r;if(this.contextLost)return null;var i=this.webGLContext;i.bindFramebuffer(i.FRAMEBUFFER,this.pickingFrameBuffer);var o=Ro(i,this.pickingFrameBuffer,t.x,t.y,this.internals.pixelRatio,this.internals.settings.pickingDownSizingRatio),s=Sr.apply(void 0,X(o));return(r=this.pickingState.lookup[s])!==null&&r!==void 0?r:null}},{key:"bindEventHandlers",value:function(){return Bf(this.internals,this.mouseCaptor,this.touchCaptor,this.activeListeners),this}},{key:"bindGraphHandlers",value:function(){return Wf({graph:this.internals.graph,edgeGroups:this.edgeGroups,addNode:this.addNode.bind(this),updateNode:this.updateNode.bind(this),removeNode:this.removeNode.bind(this),addEdge:this.addEdge.bind(this),updateEdge:this.updateEdge.bind(this),removeEdge:this.removeEdge.bind(this),clearEdgeState:this.clearEdgeState.bind(this),clearNodeState:this.clearNodeState.bind(this),clearEdgeIndices:this.clearEdgeIndices.bind(this),clearNodeIndices:this.clearNodeIndices.bind(this),refresh:this.refresh.bind(this)},this.activeListeners),this}},{key:"unbindGraphHandlers",value:function(){Uf(this.internals.graph,this.activeListeners)}},{key:"getNodeShapeId",value:function(t){return this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&t.shape&&t.shape in this.internals.nodeShapeMap?this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[t.shape]]:Vn(t.shape||"circle")}},{key:"processNodes",value:function(){var t=this,r=this.internals.graph,i=this.internals.settings,o=this.getDimensions(),s=i.autoRescale,l=i.autoRescaleContent,d=this.nodeExtent;if(s===!1){var c=o.width,u=o.height;d={x:[-c/2,c/2],y:[-u/2,u/2]}}else(s!=="once"||!this.autoRescaleFrozen)&&(d=this.computeNodeExtent(),l!=="positions"&&!this.customBBox&&(d=Vf({extent:d,coords:this.nodeGraphCoords,nodeData:this.internals.nodeDataCache,dimensions:o,stagePadding:this.getStagePadding(),zoomToSizeRatioFunction:i.zoomToSizeRatioFunction,itemSizesReference:i.itemSizesReference,fitLabels:l==="labels",nodeLabelBox:function(q,H){return t.labelRenderer.nodeLabelBox(q,H)}})),s==="once"&&(this.autoRescaleFrozen=!0));this.nodeExtent=d,this.normalizationFunction=Fa(this.customBBox||this.nodeExtent);var f=new Hs,g=Dt(f.getState(),o,this.getGraphDimensions(),this.getStagePadding());this.labelRenderer.labelGrid.resizeAndClear(o,i.labelGridCellSize),this.labelRenderer.edgeAnchorGrid.resizeAndClear(o,i.labelGridCellSize);var h=i.renderEdgeLabels&&i.edgeLabelAnchors==="allNodes",p=!1;si(this.pickingState,"node");for(var v=r.nodes(),m=0,b=v.length;m<b;m++){var y=v[m],_=this.internals.nodeDataCache[y],x=this.nodeGraphCoords[y];_.x=x.x,_.y=x.y,this.normalizationFunction.applyTo(_),_.visibility!==this.prevNodeVisibilities[y]&&(p=!0),typeof _.label=="string"&&_.visibility!=="hidden"&&_.labelVisibility!=="hidden"&&this.labelRenderer.labelGrid.add(y,_.size,this.framedGraphToViewport(_,{matrix:g})),h&&_.visibility!=="hidden"&&this.labelRenderer.edgeAnchorGrid.add(y,_.size,this.framedGraphToViewport(_,{matrix:g}))}this.labelRenderer.labelGrid.organize(),this.labelRenderer.edgeAnchorGrid.organize(),this.nodeProgram.reallocate(v.length);var E=0;this.depthRanges.nodes={},this.nodeBaseDepth={};var T=this.internals.nodeDataCache,w=$(this.depthLayers),S;try{for(w.s();!(S=w.n()).done;){var C=S.value,A=this.itemBuckets.nodes.getSorted(C,function(M){return T[M].zIndex});if(A.length!==0){this.depthRanges.nodes[C]=[{offset:E,count:A.length}];var R=$(A),L;try{for(R.s();!(L=R.n()).done;){var k=L.value;this.nodeBaseDepth[k]=C,this.nodeProgram.allocateNode(k),Ys(this.pickingState,"node",k),this.addNodeToProgram(k,E++)}}catch(M){R.e(M)}finally{R.f()}}}}catch(M){w.e(M)}finally{w.f()}this.nodeProgram.invalidateBuffers();for(var F=0,z=v.length;F<z;F++)this.prevNodeVisibilities[v[F]]=this.internals.nodeDataCache[v[F]].visibility;this.labelRenderer.processWebGLLabels(v);var N=$(this.customLayerPrograms.values()),I;try{for(N.s();!(I=N.n()).done;){var G=I.value.program;G.cacheData&&G.cacheData()}}catch(M){N.e(M)}finally{N.f()}return p}},{key:"processEdges",value:function(){var t=this.internals.graph,r=t.edges();this.edgeProgram.reallocate(r.length);var i=0;si(this.pickingState,"edge"),this.depthRanges.edges={},this.edgeBaseDepth={};var o=this.internals.edgeDataCache,s=$(this.depthLayers),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,c=this.itemBuckets.edges.getSorted(d,function(h){return o[h].zIndex});if(c.length!==0){this.depthRanges.edges[d]=[{offset:i,count:c.length}];var u=$(c),f;try{for(u.s();!(f=u.n()).done;){var g=f.value;this.edgeBaseDepth[g]=d,Ys(this.pickingState,"edge",g),this.addEdgeToProgram(g,i++)}}catch(h){u.e(h)}finally{u.f()}}}}catch(h){s.e(h)}finally{s.f()}this.edgeProgram.invalidateBuffers()}},{key:"updateNodeDepthRanges",value:function(t,r,i){var o=this.nodeProgramIndex[t];o!==void 0&&(Br(this.depthRanges.nodes,r,o),Wr(this.depthRanges.nodes,i,o))}},{key:"updateEdgeDepthRanges",value:function(t,r,i){var o=this.edgeProgramIndex[t];o!==void 0&&(Br(this.depthRanges.edges,r,o),Wr(this.depthRanges.edges,i,o))}},{key:"handleSettingsUpdate",value:function(){var t=this,r=this.internals.settings;return this.camera.minRatio=r.minCameraRatio,this.camera.maxRatio=r.maxCameraRatio,this.camera.enabledZooming=r.enableCameraZooming,this.camera.enabledPanning=r.enableCameraPanning,this.camera.enabledRotation=r.enableCameraRotation,r.cameraPanBoundaries?this.camera.constrainState=function(i){return t.cleanCameraState(i,r.cameraPanBoundaries&&te(r.cameraPanBoundaries)==="object"?r.cameraPanBoundaries:{})}:this.camera.constrainState=null,this.camera.setState(this.camera.getState()),this.mouseLayer.style.touchAction=r.gestureTarget==="graph"?"none":r.gestureTarget==="shared"?"pan-x pan-y":"auto",r.gestureTarget!=="shared"&&this.gestureHint&&(this.gestureHint.kill(),this.gestureHint=null),this.mouseCaptor.setSettings(this.internals.settings),this.touchCaptor.setSettings(this.internals.settings),this}},{key:"cleanCameraState",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=r.tolerance,o=i===void 0?0:i,s=r.boundaries,l=O({},t),d=s||this.nodeExtent,c=ae(d.x,2),u=c[0],f=c[1],g=ae(d.y,2),h=g[0],p=g[1],v=[this.graphToViewport({x:u,y:h},{cameraState:t}),this.graphToViewport({x:f,y:h},{cameraState:t}),this.graphToViewport({x:u,y:p},{cameraState:t}),this.graphToViewport({x:f,y:p},{cameraState:t})],m=1/0,b=-1/0,y=1/0,_=-1/0;v.forEach(function(k){var F=k.x,z=k.y;m=Math.min(m,F),b=Math.max(b,F),y=Math.min(y,z),_=Math.max(_,z)});var x=b-m,E=_-y,T=this.getDimensions(),w=T.width,S=T.height,C=0,A=0;if(x>=w?b<w-o?C=b-(w-o):m>o&&(C=m-o):b>w+o?C=b-(w+o):m<-o&&(C=m+o),E>=S?_<S-o?A=_-(S-o):y>o&&(A=y-o):_>S+o?A=_-(S+o):y<-o&&(A=y+o),C||A){var R=this.viewportToFramedGraph({x:0,y:0},{cameraState:t}),L=this.viewportToFramedGraph({x:C,y:A},{cameraState:t});C=L.x-R.x,A=L.y-R.y,l.x+=C,l.y+=A}return l}},{key:"refreshMatrices",value:function(){var t=this.camera.getState(),r=this.getDimensions(),i=this.getGraphDimensions(),o=this.getStagePadding();this.matrix=Dt(t,r,i,o),this.invMatrix=Dt(t,r,i,o,!0),this.correctionRatio=Eo(this.matrix,t,r),this.graphToViewportRatio=this.getGraphToViewportRatio()}},{key:"processData",value:function(){var t;this.emit("beforeProcess"),(t=this.internals.attachmentManager)===null||t===void 0||t.clear();var r=O({},this.pickingState.idsByKind),i=this.processNodes();(this.pendingProcess==="full"||i)&&this.processEdges(),Gf(this.pickingState,this.internals),Nf(r,this.pickingState.idsByKind)||this.internals.hoverResolver.invalidate(),this.pendingProcess="none",this.emit("afterProcess")}},{key:"render",value:function(){var t=this;if(this.contextLost)return this;this.emit("beforeRender");var r=function(){return t.internals.hoverResolver.frameRendered(),t.emit("afterRender"),t};if(this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null),this.resize(),(this.pendingProcess!=="none"||this.needToRefreshState)&&(this.labelRenderer.labelsDirty=!0),this.pendingProcess!=="none"&&this.processData(),this.needToRefreshState&&this.refreshState(),this.needToRefreshState=!1,this.stateManager.clearDirtyTracking(),this.pendingProcess!=="none"&&this.processData(),this.clear(),this.resetWebGLTexture(),!this.internals.graph.order)return r();var i=this.mouseCaptor,o=this.camera.isAnimating()||i.isMoving||i.draggedEvents||i.currentWheelDirection;if(this.refreshMatrices(),this.frameId++,this.internals.settings.renderEdgeLabels&&!this.internals.edgeLabelProgram){var s=this.createEdgeLabelPrograms(),l=s.labelProgram,d=s.labelBackgroundProgram;this.internals.edgeLabelProgram=l,this.internals.edgeLabelBackgroundProgram=d}var c=this.internals.settings.DEBUG_logRenderStats?this.getDebugPrograms():null;c&&c.forEach(function(Z){return Z.resetDebugStats()}),this.internals.settings.DEBUG_gpuTimerQueries&&this.beginGpuTimerQuery(),this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity()),this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());var u=this.getRenderParams(),f=ke.edge.writesPickingThisFrame(this.internals)?u:O(O({},u),{},{pickingFrameBuffer:null});this.labelRenderer.resetFrame();var g=this.webGLContext,h=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),p=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(g.bindFramebuffer(g.FRAMEBUFFER,this.pickingFrameBuffer),g.viewport(0,0,h,p),g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT),g.bindFramebuffer(g.FRAMEBUFFER,null),g.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT),this.internals.nodeDataTexture.upload(),this.internals.edgeDataTexture.upload(),this.nodeProgram.uploadLayerTexture(),this.edgeProgram.uploadAttributeTexture(),this.emit("afterTexturesUpload"),this.internals.nodeDataTexture.bind(al),this.internals.edgeDataTexture.bind(rl),this.edgeFramePass.run(u,this.internals.edgeFrameTexture,this.internals.edgeDataTexture.getHighWaterMark(),this.edgeProgram.getAttributeTexture(),this.nodeProgram.getAttributeTexture()),this.internals.edgeFrameTexture.bind(tl),this.internals.settings.renderLabels){this.labelRenderer.computeDisplayedNodeLabels();var v=this.labelRenderer.buildFramePassPoints(),m=v.data,b=v.count;this.nodeFramePass.run(m,b,this.internals.nodeFrameTexture,u,this.nodeProgram.getAttributeTexture()),this.internals.nodeFrameTexture.bind(nl)}this.internals.settings.renderEdgeLabels&&this.labelRenderer.computeDisplayedEdgeLabels();var y=$(this.customLayerPrograms.values()),_;try{for(y.s();!(_=y.n()).done;){var x=_.value.program;x.preRender&&x.preRender(u)}}catch(Z){y.e(Z)}finally{y.f()}g.bindFramebuffer(g.FRAMEBUFFER,null),g.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);var E=!this.internals.settings.hideLabelsOnMove||!o,T=$(this.depthLayers),w;try{for(T.s();!(w=T.n()).done;){var S=w.value,C=$(this.customLayerPrograms.values()),A;try{for(C.s();!(A=C.n()).done;){var R=A.value;R.depth===S&&R.program.render(u)}}catch(Z){C.e(Z)}finally{C.f()}var L=this.depthRanges.edges[S];if(L&&(!this.internals.settings.hideEdgesOnMove||!o)){var k=$(L),F;try{for(k.s();!(F=k.n()).done;){var z=F.value,N=z.offset,I=z.count;I>0&&this.edgeProgram.render(f,N,I)}}catch(Z){k.e(Z)}finally{k.f()}}this.internals.settings.renderEdgeLabels&&E&&(this.labelRenderer.renderEdgeLabelBackgrounds(ke.edgeLabel.writesPickingThisFrame(this.internals)?u:O(O({},u),{},{pickingFrameBuffer:null}),S),this.labelRenderer.renderEdgeLabels(u,S)),this.labelRenderer.cacheAttachments(S),this.labelRenderer.renderBackdrops(O(O({},u),{},{pickingFrameBuffer:null}),S);var G=this.depthRanges.nodes[S];if(G){var M=$(G),q;try{for(M.s();!(q=M.n()).done;){var H=q.value,K=H.offset,V=H.count;V>0&&this.nodeProgram.render(u,K,V)}}catch(Z){M.e(Z)}finally{M.f()}}E&&(this.labelRenderer.renderAttachments(O(O({},u),{},{pickingFrameBuffer:null}),S),this.labelRenderer.renderLabelBackgrounds(ke.nodeLabel.writesPickingThisFrame(this.internals)?u:O(O({},u),{},{pickingFrameBuffer:null}),S),this.internals.settings.renderLabels&&this.labelRenderer.renderWebGLLabels(u,S))}}catch(Z){T.e(Z)}finally{T.f()}return this.labelRenderer.labelsDirty=!1,this.internals.settings.DEBUG_displayPickingLayer&&(g.bindFramebuffer(g.READ_FRAMEBUFFER,this.pickingFrameBuffer),g.bindFramebuffer(g.DRAW_FRAMEBUFFER,null),g.blitFramebuffer(0,0,h,p,0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio,g.COLOR_BUFFER_BIT,g.NEAREST)),this.internals.settings.DEBUG_gpuTimerQueries&&this.endGpuTimerQuery(),this.pollGpuTimerQueries(),c&&this.logRenderStats(c),r()}},{key:"getDebugPrograms",value:function(){return[this.nodeProgram,this.edgeProgram,this.internals.labelProgram,this.internals.edgeLabelProgram,this.internals.edgeLabelBackgroundProgram,this.internals.backdropProgram,this.internals.labelBackgroundProgram,this.internals.attachmentProgram].filter(function(t){return t!==null})}},{key:"logRenderStats",value:function(t){var r={},i=$(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;r[s.constructor.name]=O({},s.debugStats)}}catch(l){i.e(l)}finally{i.f()}console.log("[sigma] DEBUG_logRenderStats: frame #".concat(this.frameId)),console.table(r)}},{key:"getGpuTimerExtension",value:function(){return this.gpuTimerExt===void 0&&(this.gpuTimerExt=this.webGLContext.getExtension("EXT_disjoint_timer_query_webgl2"),this.gpuTimerExt||console.warn("Sigma: DEBUG_gpuTimerQueries is enabled, but this browser/driver doesn't support EXT_disjoint_timer_query_webgl2.")),this.gpuTimerExt}},{key:"beginGpuTimerQuery",value:function(){var t=this.getGpuTimerExtension();if(t){var r=this.webGLContext,i=r.createQuery();i&&(r.beginQuery(t.TIME_ELAPSED_EXT,i),this.activeGpuTimerQuery=i)}}},{key:"endGpuTimerQuery",value:function(){!this.gpuTimerExt||!this.activeGpuTimerQuery||(this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT),this.pendingGpuTimerQueries.push({query:this.activeGpuTimerQuery,frameId:this.frameId}),this.activeGpuTimerQuery=null)}},{key:"pollGpuTimerQueries",value:function(){if(this.pendingGpuTimerQueries.length!==0){var t=this.webGLContext,r=this.gpuTimerExt;if(!r){this.pendingGpuTimerQueries.forEach(function(u){var f=u.query;return t.deleteQuery(f)}),this.pendingGpuTimerQueries=[];return}var i=t.getParameter(r.GPU_DISJOINT_EXT),o=[],s=$(this.pendingGpuTimerQueries),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;if(!t.getQueryParameter(d.query,t.QUERY_RESULT_AVAILABLE)){o.push(d);continue}if(!i){var c=t.getQueryParameter(d.query,t.QUERY_RESULT);console.log("[sigma] DEBUG_gpuTimerQueries: frame #".concat(d.frameId," GPU time = ").concat((c/1e6).toFixed(2),"ms"))}t.deleteQuery(d.query)}}catch(u){s.e(u)}finally{s.f()}this.pendingGpuTimerQueries=o}}},{key:"postEvaluateNode",value:function(t,r,i){var o=t;o.x===void 0&&(o.x=r.x),o.y===void 0&&(o.y=r.y),t.highlighted=i.isHighlighted;for(var s=0,l=this.nodeVariableEntries.length;s<l;s++){var d,c,u=ae(this.nodeVariableEntries[s],2),f=u[0],g=u[1];o[f]=(d=(c=o[f])!==null&&c!==void 0?c:r[f])!==null&&d!==void 0?d:g.default}}},{key:"addNode",value:function(t){var r=this.internals.graph.getNodeAttributes(t),i=this.stateManager.getNodeState(t),o=this.internals.nodeDataCache[t]||{};if(Nr(this.stylesDeclaration.nodes,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateNode(o,r,i),this.nodeReducer){var s=this.nodeReducer(t,o,r,i,this.stateManager.graphState,this.internals.graph);o=O(O({},o),s)}if(typeof o.x!="number"||typeof o.y!="number")throw new Error('Sigma: could not find a valid position (x, y) for node "'.concat(t,'". ')+"Provide coordinates via node attributes, styles, or a nodeReducer.");this.internals.nodeShapeMap?(!o.shape||!(o.shape in this.internals.nodeShapeMap))&&(o.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(o.shape=this.nodeShapeSlug),this.internals.nodeDataCache[t]=o,this.nodeGraphCoords[t]={x:o.x,y:o.y},Ht(this.internals.nodesWithForcedLabels,t,Pt(o)),Ht(this.internals.nodesWithBackdrop,t,Or(o)),this.itemBuckets.nodes.set(t,o.depth)}},{key:"updateNode",value:function(t){this.addNode(t);var r=this.internals.nodeDataCache[t];this.normalizationFunction.applyTo(r)}},{key:"removeNode",value:function(t){this.itemBuckets.nodes.remove(t),delete this.internals.nodeDataCache[t],delete this.nodeGraphCoords[t],delete this.nodeProgramIndex[t],this.internals.dragManager.removeNode(t),this.stateManager.removeNode(t),this.internals.nodesWithForcedLabels.delete(t),this.internals.nodesWithBackdrop.delete(t)}},{key:"postEvaluateEdge",value:function(t,r){for(var i=t,o=0,s=this.edgeVariableEntries.length;o<s;o++){var l,d,c=ae(this.edgeVariableEntries[o],2),u=c[0],f=c[1];i[u]=(l=(d=i[u])!==null&&d!==void 0?d:r[u])!==null&&l!==void 0?l:f.default}}},{key:"applyEdgeSpread",value:function(t,r,i){var o;if(!(i.parallelCount<=1)){var s=this.internals.graph.source(t),l=this.internals.graph.target(t),d=s===l,c=d?r.selfLoopPath||r.path:r.parallelPath||r.path,u=c?this.edgePathsByName.get(c):void 0;if(u!=null&&u.spread){var f=(o=r.parallelSpread)!==null&&o!==void 0?o:.25,g=u.spread.compute(i.parallelIndex,i.parallelCount,f);!d&&this.internals.graph.isDirected(t)&&s>l&&(g=-g),r[u.spread.variable]=g}}}},{key:"addEdge",value:function(t){var r=this.internals.graph.getEdgeAttributes(t),i=this.stateManager.getEdgeState(t),o={};if(zr(this.stylesDeclaration.edges,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateEdge(o,r),this.edgeReducer){var s=this.edgeReducer(t,o,r,i,this.stateManager.graphState,this.internals.graph);o=O(O({},o),s)}this.applyEdgeSpread(t,o,i),this.internals.edgeDataCache[t]=o,Ht(this.internals.edgesWithForcedLabels,t,Pt(o)),this.itemBuckets.edges.set(t,o.depth)}},{key:"updateEdge",value:function(t){this.addEdge(t)}},{key:"removeEdge",value:function(t){this.itemBuckets.edges.remove(t),delete this.internals.edgeDataCache[t],delete this.edgeProgramIndex[t],delete this.edgeTextureIndexCache[t],this.internals.edgeDataTexture.free(t),this.stateManager.removeEdge(t),this.internals.edgesWithForcedLabels.delete(t)}},{key:"clearNodeIndices",value:function(){this.labelRenderer.resetLabelGrid(),this.autoRescaleFrozen||(this.nodeExtent={x:[0,1],y:[0,1]}),this.internals.nodeDataCache={},this.nodeGraphCoords={},this.edgeProgramIndex={},this.internals.nodesWithForcedLabels.clear(),this.internals.nodesWithBackdrop.clear(),this.prevNodeVisibilities={},this.itemBuckets.nodes.clearAll(),this.depthRanges.nodes={},this.nodeBaseDepth={}}},{key:"clearEdgeIndices",value:function(){this.internals.edgeDataCache={},this.edgeProgramIndex={},this.edgeTextureIndexCache={},this.internals.edgesWithForcedLabels.clear(),si(this.pickingState,"edge"),this.itemBuckets.edges.clearAll(),this.depthRanges.edges={},this.edgeBaseDepth={},this.edgeGroups.clear()}},{key:"clearIndices",value:function(){this.clearEdgeIndices(),this.clearNodeIndices()}},{key:"clearNodeState",value:function(){this.labelRenderer.resetFrame(),this.internals.nodesWithBackdrop.clear(),this.internals.dragManager.clear(),this.autoRescaleFrozen=!1,this.stateManager.clearNodes()}},{key:"clearEdgeState",value:function(){this.labelRenderer.clearEdgeLabels(),this.stateManager.clearEdges()}},{key:"clearState",value:function(){this.clearEdgeState(),this.clearNodeState(),this.stateManager.resetGraphState()}},{key:"addNodeToProgram",value:function(t,r){var i,o=this.internals.nodeDataCache[t];this.internals.nodeDataTexture.allocate(t),(i=this.internals.nodeDataTexture).updateNode.apply(i,[t,o.x,o.y,o.size,this.getNodeShapeId(o)].concat(X(Pa(o)),[o.color]));var s=this.internals.nodeDataTexture.getIndex(t);this.nodeProgram.process(Kt(this.pickingState,"node",t),r,o,s,t),this.nodeProgramIndex[t]=r}},{key:"addEdgeToProgram",value:function(t,r){var i,o,s=this.internals.edgeDataCache[t],l=this.internals.graph.source(t),d=this.internals.graph.target(t),c=this.internals.edgeDataTexture.allocate(t);this.edgeTextureIndexCache[t]=c;var u=l===d,f=!u&&((i=(o=this.stateManager.getEdgeState(t))===null||o===void 0?void 0:o.parallelCount)!==null&&i!==void 0?i:1)>1,g=this.edgeProgram.resolveEdgeIds(s,u,f),h=g.pathId,p=g.headId,v=g.tailId,m=g.headLengthRatio,b=g.tailLengthRatio;this.internals.edgeDataTexture.updateEdge(t,this.internals.nodeDataTexture.getIndex(l),this.internals.nodeDataTexture.getIndex(d),s.size,m,b,h,p,v),this.edgeProgram.process(Kt(this.pickingState,"edge",t),r,this.internals.nodeDataCache[l],this.internals.nodeDataCache[d],s,c),this.edgeProgramIndex[t]=r}},{key:"getRenderParams",value:function(){return{frameId:this.frameId,matrix:this.matrix,invMatrix:this.invMatrix,width:this.width,height:this.height,pixelRatio:this.internals.pixelRatio,zoomRatio:this.camera.ratio,cameraAngle:this.camera.angle,sizeRatio:1/this.scaleSize(),correctionRatio:this.correctionRatio,downSizingRatio:this.internals.settings.pickingDownSizingRatio,minEdgeThickness:this.internals.settings.minEdgeThickness,antiAliasingFeather:this.internals.settings.antiAliasingFeather,nodePickingPadding:this.internals.settings.nodePickingPadding,edgePickingPadding:this.internals.settings.edgePickingPadding,labelPickingPadding:this.internals.settings.labelPickingPadding,nodeDataTextureUnit:al,nodeDataTextureWidth:this.internals.nodeDataTexture.getTextureWidth(),nodeFrameTextureUnit:nl,nodeFrameTextureWidth:this.internals.nodeFrameTexture.getTextureWidth(),edgeDataTextureUnit:rl,edgeDataTextureWidth:this.internals.edgeDataTexture.getTextureWidth(),edgeFrameTextureUnit:tl,edgeFrameTextureWidth:this.internals.edgeFrameTexture.getTextureWidth(),pickingFrameBuffer:this.pickingFrameBuffer,labelPixelSnapping:this.internals.settings.labelPixelSnapping?1:0}}},{key:"getStagePadding",value:function(){var t=this.internals.settings,r=t.stagePadding,i=t.autoRescale;return i&&r||0}},{key:"getLayerElement",value:function(t){if(t==="mouse")return this.mouseLayer;var r=this.extraElements[t];if(!r)throw new Error('Sigma: layer "'.concat(t,'" does not exist'));return r}},{key:"initWebGLContext",value:function(){var t=this,r=this.createWebGLContext("stage");this.stageCanvas=this.extraElements.stage,this.webGLContext=r,this.stageCanvas.addEventListener("webglcontextlost",function(i){t.webGLContext&&(i.preventDefault(),t.contextLost=!0,t.renderFrame&&(cancelAnimationFrame(t.renderFrame),t.renderFrame=null),t.gpuTimerExt=void 0,t.activeGpuTimerQuery=null,t.pendingGpuTimerQueries=[],t.emit("webglContextLost"))}),this.stageCanvas.addEventListener("webglcontextrestored",function(){requestAnimationFrame(function(){t.webGLContext&&!t.webGLContext.isContextLost()&&t.restoreWebGLContext()})}),this.initPickingFramebuffer()}},{key:"initPickingFramebuffer",value:function(){var t=this.webGLContext,r=t.createFramebuffer();if(!r)throw new Error("Sigma: cannot create picking frame buffer");t.bindFramebuffer(t.FRAMEBUFFER,r);var i=t.createTexture();if(!i)throw new Error("Sigma: cannot create picking texture");t.bindTexture(t.TEXTURE_2D,i),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,i,0);var o=t.createRenderbuffer();if(!o)throw new Error("Sigma: cannot create picking depth buffer");if(t.bindRenderbuffer(t.RENDERBUFFER,o),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT16,1,1),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,o),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("Sigma: picking framebuffer is not complete");t.bindFramebuffer(t.FRAMEBUFFER,null),this.pickingFrameBuffer=r,this.pickingTexture=i,this.pickingDepthBuffer=o}},{key:"initPrograms",value:function(t,r){var i=this,o=this.webGLContext,s=Fs(o,this.pickingFrameBuffer,i,t?.nodes,r.antialiasNodes),l=s.nodeProgram,d=s.labelProgram,c=s.backdropProgram,u=s.labelBackgroundProgram,f=s.attachmentProgram,g=s.framePass,h=s.shapeSlug,p=s.shapeNameToIndex,v=s.shapeGlobalIds,m=s.variables;this.nodeProgram=l,this.nodeFramePass=g,this.nodeVariableEntries=Object.entries(m),h&&(this.nodeShapeSlug=h);var b=Is(o,this.pickingFrameBuffer,i,t?.edges,r.antialiasEdges,t?.nodes),y=b.edgeProgram,_=b.createLabelPrograms,x=b.framePass,E=b.variables,T=b.paths;return this.createEdgeLabelPrograms=_,this.edgeProgram=y,this.edgeFramePass=x,this.edgeVariableEntries=Object.entries(E),this.edgePathsByName=new Map(T.map(function(w){return[w.name,w]})),{labelProgram:d,edgeLabelProgram:null,edgeLabelBackgroundProgram:null,backdropProgram:c,labelBackgroundProgram:u,attachmentProgram:f,nodeShapeMap:p??null,nodeGlobalShapeIds:v??null}}},{key:"restoreWebGLContext",value:function(){var t,r,i,o,s,l=this.internals;this.initPickingFramebuffer(),(t=l.nodeDataTexture)===null||t===void 0||t.restore(),(r=l.nodeFrameTexture)===null||r===void 0||r.restore(),(i=l.edgeDataTexture)===null||i===void 0||i.restore(),(o=l.edgeFrameTexture)===null||o===void 0||o.restore(),(s=l.attachmentManager)===null||s===void 0||s.restore(),l.hoverResolver.reset(),Object.assign(l,this.initPrograms(l.primitives,l.settings));var d=$(this.customLayerPrograms.values()),c;try{for(d.s();!(c=d.n()).done;){var u=c.value;u.program.kill(),u.program=u.factory(this.webGLContext)}}catch(f){d.e(f)}finally{d.f()}this.contextLost=!1,this.emit("webglContextRestored"),this.refresh()}},{key:"createLayer",value:function(t,r){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.extraElements[t])throw new Error('Sigma: a layer named "'.concat(t,'" already exists'));var o=pn(r,{position:"absolute"},{class:"sigma-".concat(t)});return i.style&&Object.assign(o.style,i.style),this.extraElements[t]=o,"beforeLayer"in i&&i.beforeLayer?this.getLayerElement(i.beforeLayer).before(o):"afterLayer"in i&&i.afterLayer?this.getLayerElement(i.afterLayer).after(o):this.container.appendChild(o),o}},{key:"createCanvas",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.createLayer(t,"canvas",r)}},{key:"createWebGLContext",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=this.createCanvas(t,r);r.hidden&&i.remove();var o=i.getContext("webgl2",O({preserveDrawingBuffer:!1,antialias:!1,depth:!0},r));if(!o)throw new Error("Sigma: WebGL 2 is not supported by your browser. Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");return o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o}},{key:"killLayer",value:function(t){if(t==="stage"||t==="mouse")throw new Error('Sigma: cannot kill built-in layer "'.concat(t,'"'));var r=this.extraElements[t];if(!r)throw new Error("Sigma: cannot kill layer ".concat(t,", which does not exist"));return r.remove(),delete this.extraElements[t],this}},{key:"getWebGLContext",value:function(){if(!this.webGLContext)throw new Error("Sigma: WebGL context is not available");return this.webGLContext}},{key:"getNodeDataTexture",value:function(){if(!this.internals.nodeDataTexture)throw new Error("Sigma: node data texture is not available");return this.internals.nodeDataTexture}},{key:"getNormalizationFunction",value:function(){return this.normalizationFunction}},{key:"addCustomLayerProgram",value:function(t,r,i){var o;if(!this.depthLayers.includes(r))throw new Error('Sigma: cannot add custom layer program at depth "'.concat(r,'", ')+"it must be declared in primitives.depthLayers. Current layers: ".concat(this.depthLayers.join(", ")));(o=this.customLayerPrograms.get(t))===null||o===void 0||o.program.kill();var s=i(this.webGLContext);return this.customLayerPrograms.set(t,{depth:r,factory:i,program:s}),s.cacheData&&s.cacheData(),this.scheduleRender(),this}},{key:"removeCustomLayerProgram",value:function(t){var r=this.customLayerPrograms.get(t);return r&&(r.program.kill(),this.customLayerPrograms.delete(t),this.scheduleRender()),this}},{key:"getCamera",value:function(){return this.camera}},{key:"setCamera",value:function(t){return this.camera.cancelAnimation(),this.unbindCameraHandlers(),this.camera=t,this.bindCameraHandlers(),this.scheduleRender(),this}},{key:"getContainer",value:function(){return this.container}},{key:"getGraph",value:function(){return this.internals.graph}},{key:"setGraph",value:function(t){return t===this.internals.graph?this:(this.stateManager.pruneNodes(function(r){return t.hasNode(r)}),this.stateManager.pruneEdges(function(r){return t.hasEdge(r)}),this.unbindGraphHandlers(),this.checkEdgesEventsFrame!==null&&(cancelAnimationFrame(this.checkEdgesEventsFrame),this.checkEdgesEventsFrame=null),this.internals.graph=t,this.autoRescaleFrozen=!1,this.bindGraphHandlers(),this.refresh(),this)}},{key:"getMouseCaptor",value:function(){return this.mouseCaptor}},{key:"getTouchCaptor",value:function(){return this.touchCaptor}},{key:"getDimensions",value:function(){return{width:this.width,height:this.height}}},{key:"getGraphDimensions",value:function(){var t=this.customBBox||this.nodeExtent;return{width:t.x[1]-t.x[0]||1,height:t.y[1]-t.y[0]||1}}},{key:"getNodeDisplayData",value:function(t){var r=this.internals.nodeDataCache[t];return r?Object.assign({},r):void 0}},{key:"getEdgeDisplayData",value:function(t){var r=this.internals.edgeDataCache[t];return r?Object.assign({},r):void 0}},{key:"getNodeState",value:function(t){return this.stateManager.getNodeState(t)}},{key:"getEdgeState",value:function(t){return this.stateManager.getEdgeState(t)}},{key:"getGraphState",value:function(){return this.stateManager.getGraphState()}},{key:"setNodeState",value:function(t,r){return this.stateManager.setNodeState(t,r),this}},{key:"setEdgeState",value:function(t,r){return this.stateManager.setEdgeState(t,r),this}},{key:"setGraphState",value:function(t){return this.stateManager.setGraphState(t),this}},{key:"_setPanning",value:function(t){this.stateManager.setGraphState({isPanning:t})}},{key:"_setZooming",value:function(t){this.stateManager.setGraphState({isZooming:t})}},{key:"_hasNodeDrag",value:function(){var t=this.internals.dragManager;return!!(t.pendingNode||t.session)}},{key:"_showGestureHint",value:function(t){var r=this.internals.settings;r.gestureTarget==="shared"&&(this.gestureHint=this.gestureHint||new Qf(this.container),this.gestureHint.show(t,r))}},{key:"setNodesState",value:function(t,r){return this.stateManager.setNodesState(t,r),this}},{key:"setEdgesState",value:function(t,r){return this.stateManager.setEdgesState(t,r),this}},{key:"updateContainerCursor",value:function(){var t=this.stateManager.hovered,r=this.resolvedStageStyle.cursor||"";this.container.style.cursor=t&&zf(this.internals,t)||r}},{key:"refreshStageStyle",value:function(){this.resolvedStageStyle=Mr(this.stylesDeclaration.stage,this.stateManager.graphState),this.resolvedStageStyle.background!==void 0&&(this.container.style.backgroundColor=this.resolvedStageStyle.background),this.updateContainerCursor()}},{key:"getNodeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedNodeLabels)}},{key:"getEdgeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedEdgeLabels)}},{key:"getSettings",value:function(){return O({},this.internals.settings)}},{key:"getSetting",value:function(t){return this.internals.settings[t]}},{key:"getStyles",value:function(){return O({},this.stylesDeclaration)}},{key:"getPrimitives",value:function(){return O({},this.internals.primitives)}},{key:"setSetting",value:function(t,r){return this.internals.settings[t]=r,Ga(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"updateSetting",value:function(t,r){return this.setSetting(t,r(this.internals.settings[t])),this}},{key:"setSettings",value:function(t){return this.internals.settings=O(O({},this.internals.settings),t),Ga(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"resize",value:function(t){var r=this.width,i=this.height;if(this.width=this.container.offsetWidth,this.height=this.container.offsetHeight,this.internals.pixelRatio=Wn(),this.width===0)if(this.internals.settings.allowInvalidContainer)this.width=1;else throw new Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(this.height===0)if(this.internals.settings.allowInvalidContainer)this.height=1;else throw new Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(!t&&r===this.width&&i===this.height)return this;this.labelRenderer.labelsDirty=!0;for(var o=0,s=[this.mouseLayer].concat(X(Object.values(this.extraElements)));o<s.length;o++){var l=s[o];l.style.width=this.width+"px",l.style.height=this.height+"px"}return this.webGLContext&&(this.stageCanvas.setAttribute("width",this.width*this.internals.pixelRatio+"px"),this.stageCanvas.setAttribute("height",this.height*this.internals.pixelRatio+"px"),this.webGLContext.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio)),this.emit("resize"),this}},{key:"clear",value:function(){return this.emit("beforeClear"),this.webGLContext.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER,null),this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT),this.emit("afterClear"),this}},{key:"scheduleStateRefresh",value:function(){this.needToRefreshState=!0,this.scheduleRender()}},{key:"refreshState",value:function(){var t=this,r;this.stateManager.flushGraphStateFlags();var i=this.stateManager.graphStateChanged&&this.internals.nodeStyleAnalysis.dependency==="graph-state",o=this.stateManager.graphStateChanged&&this.edgeStyleAnalysis.dependency==="graph-state",s=!1;if(i)this.internals.graph.forEachNode(function(h){t.refreshNodeState(h)&&(s=!0)});else if(this.internals.nodeStyleAnalysis.dependency!=="static"){var l=$(this.stateManager.dirtyNodes),d;try{for(l.s();!(d=l.n()).done;){var c=d.value;this.refreshNodeState(c)&&(s=!0)}}catch(h){l.e(h)}finally{l.f()}}if(o)this.internals.graph.forEachEdge(function(h){t.refreshEdgeState(h)&&(s=!0)});else if(this.edgeStyleAnalysis.dependency!=="static"){var u=$(this.stateManager.dirtyEdges),f;try{for(u.s();!(f=u.n()).done;){var g=f.value;this.refreshEdgeState(g)&&(s=!0)}}catch(h){u.e(h)}finally{u.f()}}this.stateManager.graphStateChanged&&(r=this.stylesDeclaration)!==null&&r!==void 0&&r.stage&&this.refreshStageStyle(),this.stateManager.clearDirtyTracking(),s&&(this.pendingProcess="full")}},{key:"refreshNodeState",value:function(t){var r=this.internals.nodeDataCache[t];if(!r||this.nodeReducer){var i,o,s,l,d=(i=this.internals.nodeDataCache[t])===null||i===void 0?void 0:i.depth,c=(o=this.internals.nodeDataCache[t])===null||o===void 0?void 0:o.zIndex,u=(s=this.internals.nodeDataCache[t])===null||s===void 0?void 0:s.labelAttachment;this.updateNode(t);var f=this.internals.nodeDataCache[t];this.internals.attachmentManager&&f.labelAttachment!==u&&this.internals.attachmentManager.invalidateNode(t);var g;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&f.shape&&f.shape in this.internals.nodeShapeMap?g=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[f.shape]]:g=Vn(f.shape||"circle"),(l=this.internals.nodeDataTexture).updateNode.apply(l,[t,f.x,f.y,f.size,g].concat(X(Pa(f)),[f.color])),d&&f.depth!==d&&this.updateNodeDepthRanges(t,d,f.depth);var h=this.nodeProgramIndex[t];return h!==void 0&&(this.addNodeToProgram(t,h),this.nodeProgram.invalidateBuffers()),c!==void 0&&f.zIndex!==c}var p=this.internals.graph.getNodeAttributes(t),v=this.stateManager.getNodeState(t),m=r.size,b=r.shape,y=r.depth,_=r.zIndex,x=r.labelAttachment,E=r.rotationAlignment,T=r.labelRotationAlignment,w=r.color;Nr(this.stylesDeclaration.nodes,p,v,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateNode(r,p,v);var S=this.nodeGraphCoords[t],C=r.x!==S.x||r.y!==S.y;if(C&&(S.x=r.x,S.y=r.y),this.normalizationFunction.applyTo(r),this.internals.nodeShapeMap?(!r.shape||!(r.shape in this.internals.nodeShapeMap))&&(r.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(r.shape=this.nodeShapeSlug),this.internals.attachmentManager&&r.labelAttachment!==x&&this.internals.attachmentManager.invalidateNode(t),Ht(this.internals.nodesWithForcedLabels,t,Pt(r)),Ht(this.internals.nodesWithBackdrop,t,Or(r)),C||r.size!==m||r.shape!==b||r.rotationAlignment!==E||r.labelRotationAlignment!==T||r.color!==w){var A,R;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&r.shape&&r.shape in this.internals.nodeShapeMap?R=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[r.shape]]:R=Vn(r.shape||"circle"),(A=this.internals.nodeDataTexture).updateNode.apply(A,[t,r.x,r.y,r.size,R].concat(X(Pa(r)),[r.color]))}this.itemBuckets.nodes.set(t,r.depth),r.depth!==y&&this.updateNodeDepthRanges(t,y,r.depth);var L=this.nodeProgramIndex[t];return L!==void 0&&(this.addNodeToProgram(t,L),this.nodeProgram.invalidateBuffers()),r.zIndex!==_}},{key:"refreshEdgeState",value:function(t){var r=this.internals.edgeDataCache[t];if(!r||this.edgeReducer){var i=r?.depth,o=r?.zIndex;this.updateEdge(t);var s=this.internals.edgeDataCache[t];i&&s.depth!==i&&this.updateEdgeDepthRanges(t,i,s.depth);var l=this.edgeProgramIndex[t];return l!==void 0&&(this.addEdgeToProgram(t,l),this.edgeProgram.invalidateBuffers()),o!==void 0&&s.zIndex!==o}var d=this.internals.graph.getEdgeAttributes(t),c=this.stateManager.getEdgeState(t),u=r.depth,f=r.zIndex,g=r.size,h=r.path,p=r.selfLoopPath,v=r.parallelPath,m=r.head,b=r.tail;zr(this.stylesDeclaration.edges,d,c,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateEdge(r,d),this.applyEdgeSpread(t,r,c),Ht(this.internals.edgesWithForcedLabels,t,Pt(r)),this.itemBuckets.edges.set(t,r.depth),r.depth!==u&&this.updateEdgeDepthRanges(t,u,r.depth);var y=this.edgeProgramIndex[t];if(y!==void 0){var _=r.size!==g||r.path!==h||r.selfLoopPath!==p||r.parallelPath!==v||r.head!==m||r.tail!==b;if(_)this.addEdgeToProgram(t,y),this.edgeProgram.invalidateBuffers();else{var x=this.internals.graph.source(t),E=this.internals.graph.target(t),T=this.internals.nodeDataCache[x],w=this.internals.nodeDataCache[E],S=this.edgeTextureIndexCache[t];this.edgeProgram.process(Kt(this.pickingState,"edge",t),y,T,w,r,S),this.edgeProgram.invalidateBuffers()}}return r.zIndex!==f}},{key:"refresh",value:function(t){var r=this,i=t?.skipIndexation!==void 0?t?.skipIndexation:!1,o=t?.schedule!==void 0?t.schedule:!1,s=!t||!t.partialGraph;if(s)this.clearEdgeIndices(),this.clearNodeIndices(),this.internals.graph.forEachNode(function(T){return r.addNode(T)}),this.edgeGroups.rebuild(),this.internals.graph.forEachEdge(function(T){return r.addEdge(T)}),this.pendingProcess="full";else{for(var l,d,c=((l=t.partialGraph)===null||l===void 0?void 0:l.nodes)||[],u=0,f=c?.length||0;u<f;u++){var g,h,p=""+c[u],v=(g=this.internals.nodeDataCache[p])===null||g===void 0?void 0:g.labelAttachment;if(this.updateNode(p),this.internals.attachmentManager&&((h=this.internals.nodeDataCache[p])!==null&&h!==void 0&&h.labelAttachment||v)&&this.internals.attachmentManager.invalidateNode(p),i){var m=this.nodeProgramIndex[p];if(m===void 0)throw new Error('Sigma: node "'.concat(p,`" can't be repaint`));this.addNodeToProgram(p,m)}}i&&c.length>0&&(this.nodeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0);for(var b=(t==null||(d=t.partialGraph)===null||d===void 0?void 0:d.edges)||[],y=0,_=b.length;y<_;y++){var x=""+b[y];if(this.updateEdge(x),i){var E=this.edgeProgramIndex[x];if(E===void 0)throw new Error('Sigma: edge "'.concat(x,`" can't be repaint`));this.addEdgeToProgram(x,E)}}i&&b.length>0&&(this.edgeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0),!i&&this.pendingProcess!=="full"&&(this.pendingProcess=b.length>0?"full":"nodes")}return o?this.scheduleRender():this.render(),this}},{key:"scheduleRender",value:function(){var t=this;return this.renderFrame||(this.renderFrame=requestAnimationFrame(function(){t.render()})),this}},{key:"scheduleRefresh",value:function(t){return this.refresh(O(O({},t),{},{schedule:!0}))}},{key:"getViewportZoomedState",value:function(t,r){var i=this.camera.getState(),o=i.ratio,s=i.angle,l=i.x,d=i.y,c=this.internals.settings,u=c.minCameraRatio,f=c.maxCameraRatio;typeof f=="number"&&(r=Math.min(r,f)),typeof u=="number"&&(r=Math.max(r,u));var g=r/o,h={x:this.width/2,y:this.height/2},p=this.viewportToFramedGraph(t),v=this.viewportToFramedGraph(h);return{angle:s,x:(p.x-v.x)*(1-g)+l,y:(p.y-v.y)*(1-g)+d,ratio:r}}},{key:"viewRectangle",value:function(){var t=this.viewportToFramedGraph({x:0,y:0}),r=this.viewportToFramedGraph({x:this.width,y:0}),i=this.viewportToFramedGraph({x:0,y:this.height});return{x1:t.x,y1:t.y,x2:r.x,y2:r.y,height:r.y-i.y}}},{key:"framedGraphToViewport",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?Dt(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding()):this.matrix),s=cn(o,t);return{x:(1+s.x)*this.width/2,y:(1-s.y)*this.height/2}}},{key:"viewportToFramedGraph",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?Dt(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding(),!0):this.invMatrix),s=cn(o,{x:t.x/this.width*2-1,y:1-t.y/this.height*2});return isNaN(s.x)&&(s.x=0),isNaN(s.y)&&(s.y=0),s}},{key:"viewportToGraph",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.normalizationFunction.inverse(this.viewportToFramedGraph(t,r))}},{key:"graphToViewport",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.framedGraphToViewport(this.normalizationFunction(t),r)}},{key:"graphToFramedGraph",value:function(t){return this.normalizationFunction(t)}},{key:"framedGraphToGraph",value:function(t){return this.normalizationFunction.inverse(t)}},{key:"getGraphToViewportRatio",value:function(){var t={x:0,y:0},r={x:1,y:1},i=Math.sqrt(Math.pow(t.x-r.x,2)+Math.pow(t.y-r.y,2)),o=this.graphToViewport(t),s=this.graphToViewport(r),l=Math.sqrt(Math.pow(o.x-s.x,2)+Math.pow(o.y-s.y,2));return l/i}},{key:"computeNodeExtent",value:function(){var t=this.nodeGraphCoords,r=Object.keys(t);if(!r.length)return{x:[0,1],y:[0,1]};for(var i=1/0,o=-1/0,s=1/0,l=-1/0,d=0,c=r.length;d<c;d++){var u=t[r[d]],f=u.x,g=u.y;f<i&&(i=f),f>o&&(o=f),g<s&&(s=g),g>l&&(l=g)}return{x:[i,o],y:[s,l]}}},{key:"getBBox",value:function(){return this.nodeExtent}},{key:"getCustomBBox",value:function(){return this.customBBox}},{key:"setCustomBBox",value:function(t){return this.customBBox=t,this.scheduleRender(),this}},{key:"kill",value:function(){var t,r,i,o,s;this.emit("kill"),this.removeAllListeners(),this.camera.cancelAnimation(),this.unbindCameraHandlers(),window.removeEventListener("resize",this.activeListeners.handleResize),this.mouseCaptor.kill(),this.touchCaptor.kill(),this.internals.hoverResolver.kill(),this.unbindGraphHandlers(),this.clearIndices(),this.clearState(),this.internals.nodeDataCache={},this.internals.edgeDataCache={},this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null);for(var l=this.container;l.firstChild;)l.removeChild(l.firstChild);this.nodeProgram.kill(),this.nodeFramePass.kill(),this.edgeProgram.kill(),this.edgeFramePass.kill(),this.internals.labelProgram.kill(),(t=this.internals.edgeLabelProgram)===null||t===void 0||t.kill(),(r=this.internals.edgeLabelBackgroundProgram)===null||r===void 0||r.kill(),this.internals.backdropProgram.kill(),this.internals.labelBackgroundProgram.kill(),(i=this.internals.attachmentProgram)===null||i===void 0||i.kill(),(o=this.internals.attachmentManager)===null||o===void 0||o.kill(),this.internals.attachmentProgram=null,this.internals.attachmentManager=null;var d=$(this.customLayerPrograms.values()),c;try{for(d.s();!(c=d.n()).done;){var u=c.value.program;u.kill()}}catch(h){d.e(h)}finally{d.f()}if(this.customLayerPrograms.clear(),this.sdfAtlas&&(this.sdfAtlas=null),this.internals.nodeDataTexture&&(this.internals.nodeDataTexture.kill(),this.internals.nodeDataTexture=null),this.internals.nodeFrameTexture&&(this.internals.nodeFrameTexture.kill(),this.internals.nodeFrameTexture=null),this.internals.edgeDataTexture&&(this.internals.edgeDataTexture.kill(),this.internals.edgeDataTexture=null),this.internals.edgeFrameTexture&&(this.internals.edgeFrameTexture.kill(),this.internals.edgeFrameTexture=null),this.webGLContext){var f;(f=this.webGLContext.getExtension("WEBGL_lose_context"))===null||f===void 0||f.loseContext(),this.webGLContext=null}(s=this.gestureHint)===null||s===void 0||s.kill(),this.gestureHint=null,this.mouseLayer.remove();for(var g in this.extraElements)this.extraElements[g].remove();this.extraElements={}}},{key:"scaleSize",value:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.camera.ratio;return t/this.internals.settings.zoomToSizeRatioFunction(r)*(this.getSetting("itemSizesReference")==="positions"?r*this.graphToViewportRatio:1)}},{key:"getStageCanvas",value:function(){return this.stageCanvas}},{key:"getMouseLayer",value:function(){return this.mouseLayer}}])})(Ca),dl=og;var rv=yt(an());function cl(a,n){return typeof a=="number"?a:(te(a)==="object"&&a!==null&&"attribute"in a,n)}function hl(a){var n=a??{},e=n.cornerRadius,t=n.rotation,r=cl(e,0),i=cl(t,0),o=`
`.concat(Ha,`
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
`);return{name:"square",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}function ul(a,n){return typeof a=="number"?a:(te(a)==="object"&&a!==null&&"attribute"in a,n)}function fl(a){var n=a??{},e=n.cornerRadius,t=n.rotation,r=ul(e,0),i=ul(t,0),o=`
`.concat(Ha,`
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
`);return{name:"diamond",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}var sg={lead:"#2a62d4",own:"#0e9a7c",deal:"#c98a0b",partner:"#a3449a",legal:"#d2402f"},pl={PERSON:"#b07a2a",BANK:"#0b6b55",ORGANIZATION:"#2a4c8f",BOND_ISSUE:"#7d8aa0",REGULATOR:"#9b2f22",GOVERNMENT_AGENCY:"#9b2f22"},ta=[{kind:"bridge",label:"C\u1EA7u n\u1ED1i",help:"M\u1ED9t quan h\u1EC7 n\u1ED1i hai c\u1EE5m kh\xE1c nhau m\xE0 hai b\xEAn kh\xF4ng c\xF3 \u0111\u1ED1i t\xE1c chung: b\u1ECF n\xF3 \u0111i th\xEC hai b\xEAn c\xE1ch nhau r\u1EA5t xa."},{kind:"interlock",label:"Ng\u01B0\u1EDDi k\u1EBFt n\u1ED1i",help:"M\u1ED9t ng\u01B0\u1EDDi gi\u1EEF gh\u1EBF \u1EDF c\xE1c t\u1ED5 ch\u1EE9c thu\u1ED9c nh\u1EEFng c\u1EE5m v\u1ED1n kh\xF4ng li\xEAn h\u1EC7 v\u1EDBi nhau."},{kind:"multiplex",label:"Nhi\u1EC1u m\u1EB7t",help:"Hai t\u1ED5 ch\u1EE9c g\u1EAFn v\u1EDBi nhau theo nhi\u1EC1u c\xE1ch c\xF9ng l\xFAc: s\u1EDF h\u1EEFu, t\xEDn d\u1EE5ng, h\u1EE3p t\xE1c."}],ci=[{key:"companies",label:"Doanh nghi\u1EC7p",help:"X\u1EBFp theo PageRank: m\u1EE9c \u0111\u01B0\u1EE3c c\xE1c th\u1EF1c th\u1EC3 quan tr\u1ECDng kh\xE1c tr\u1ECF t\u1EDBi (s\u1EDF h\u1EEFu, l\xE3nh \u0111\u1EA1o, c\xF4ng ty con)."},{key:"people",label:"Doanh nh\xE2n",help:"X\u1EBFp theo s\u1ED1 quan h\u1EC7. C\xE1 nh\xE2n ch\u1EE7 y\u1EBFu c\xF3 quan h\u1EC7 \u0111i ra (gi\u1EEF ch\u1EE9c, s\u1EDF h\u1EEFu) n\xEAn PageRank kh\xF4ng ph\u1EA3n \xE1nh \u0111\xFAng m\u1EE9c k\u1EBFt n\u1ED1i."},{key:"authorities",label:"C\u01A1 quan",help:"X\u1EBFp theo PageRank. C\u01A1 quan qu\u1EA3n l\xFD \u0111\u1EE9ng cao v\xEC m\u1ED9t c\u01A1 quan x\u1EED ph\u1EA1t ho\u1EB7c kh\u1EDFi t\u1ED1 r\u1EA5t nhi\u1EC1u c\xF4ng ty."}];function lg(a){return`<ol class="aside-list" style="counter-reset:none">${a.map((n,e)=>`<li><span><span class="muted num" style="display:inline-block;width:22px">${e+1}</span>
    <a href="${re(n.node_id)}" data-id="${P(n.node_id)}">${P(ne(n.name,40))}</a>${n.ticker?` <span class="ticker">${P(n.ticker)}</span>`:""}</span>
    <span class="muted small num">${B(n.degree)} quan h\u1EC7</span></li>`).join("")}</ol>`}function dg(a){if(!a)return"";let n=a.small_world,e=a.k_core,t=(c,u,f)=>`<div class="nm-tile"><div class="nm-label">${c}</div><div class="nm-value num">${u}</div><div class="nm-text">${f}</div></div>`,r=[t("Quy m\xF4",`${B(a.nodes)} <small>th\u1EF1c th\u1EC3</small>`,`${B(a.edges)} quan h\u1EC7 \xB7 ${B(a.components)} th\xE0nh ph\u1EA7n li\xEAn th\xF4ng, l\u1EDBn nh\u1EA5t ${B(a.largest)} th\u1EF1c th\u1EC3 (${we(100*a.largest/a.nodes,0)}%)`)];n&&r.push(t("Kho\u1EA3ng c\xE1ch trung b\xECnh",`${we(n.mean_path,1)} <small>b\u01B0\u1EDBc</small>`,`M\u1EA1ng ng\u1EABu nhi\xEAn c\xF9ng k\xEDch th\u01B0\u1EDBc c\u1EA7n ${we(n.random_mean_path,1)} b\u01B0\u1EDBc \xB7 ${we(100*n.within_6,0)}% c\u1EB7p th\u1EF1c th\u1EC3 n\u1ED1i \u0111\u01B0\u1EE3c trong \u2264 6 b\u01B0\u1EDBc`),t("Th\u1EBF gi\u1EDBi nh\u1ECF",`S \u2248 ${we(n.s,0)}`,`T\u1EF7 l\u1EC7 tam gi\xE1c g\u1EA5p ${we(n.clustering_ratio,0)} l\u1EA7n m\u1EA1ng ng\u1EABu nhi\xEAn, \u0111\u01B0\u1EDDng \u0111i ng\u1EAFn h\u01A1n; S &gt; 1 n\xEAn m\u1EA1ng c\xF3 t\xEDnh th\u1EBF gi\u1EDBi nh\u1ECF (Humphries &amp; Gurney, 2008)`)),r.push(t("H\u1EA1t nh\xE2n (k-core)",`k = ${B(e.max_core)}`,`L\xF5i s\xE2u nh\u1EA5t g\u1ED3m ${B(e.counts[String(e.max_core)])} th\u1EF1c th\u1EC3, m\u1ED7i b\xEAn n\u1ED1i v\u1EDBi \xEDt nh\u1EA5t ${B(e.max_core)} b\xEAn kh\xE1c trong l\xF5i`));let i=n?Object.entries(n.hops).map(([c,u])=>[Number(c),u]).filter(([c])=>c<=14):[],o=Math.max(...i.map(([,c])=>c),.01),s=i.length?`<div class="nm-hops" role="img" aria-label="T\u1EF7 l\u1EC7 c\u1EB7p th\u1EF1c th\u1EC3 theo s\u1ED1 b\u01B0\u1EDBc ng\u1EAFn nh\u1EA5t">
    ${i.map(([c,u])=>`<div class="nm-col${c<=6?" in6":""}" title="${c} b\u01B0\u1EDBc: ${we(100*u,1)}% c\u1EB7p"><div class="nm-bar" style="height:${u/o*100}%"></div><span>${c}</span></div>`).join("")}
  </div><p class="small muted" style="margin-top:6px">T\u1EF7 l\u1EC7 c\u1EB7p th\u1EF1c th\u1EC3 theo s\u1ED1 b\u01B0\u1EDBc ng\u1EAFn nh\u1EA5t (t\xF4 \u0111\u1EADm: trong 6 b\u01B0\u1EDBc). T\xEDnh tr\xEAn th\xE0nh ph\u1EA7n li\xEAn th\xF4ng l\u1EDBn nh\u1EA5t, l\u1EA5y m\u1EABu ${B(n.sources)} \u0111i\u1EC3m xu\u1EA5t ph\xE1t. M\u1EA1ng ng\u1EABu nhi\xEAn: trung b\xECnh ${B(n.trials)} l\u1EA7n t\u1EA1o cho kho\u1EA3ng c\xE1ch, ${B(n.clustering_trials||n.trials)} l\u1EA7n cho t\u1EF7 l\u1EC7 tam gi\xE1c.</p>`:"",l=e.members.map(c=>`<a class="chip" href="${re(c.node_id)}" data-id="${P(c.node_id)}">${P(ne(c.name,34))}</a>`).join(""),d=Object.entries(e.counts).map(([c,u])=>`k = ${c}: ${B(u)}`).join(" \xB7 ");return`<section class="section" style="padding-top:8px"><div class="section-head"><div><h2>Ch\u1EC9 s\u1ED1 m\u1EA1ng</h2>
      <p>\u0110\u1ED3 th\u1ECB \u0111\u01B0\u1EE3c so v\u1EDBi m\u1EA1ng ng\u1EABu nhi\xEAn c\xF3 c\xF9ng s\u1ED1 th\u1EF1c th\u1EC3 v\xE0 s\u1ED1 quan h\u1EC7 \u0111\u1EC3 ki\u1EC3m tra t\xEDnh th\u1EBF gi\u1EDBi nh\u1ECF; k-core t\xECm ph\u1EA7n l\xF5i k\u1EBFt n\u1ED1i d\xE0y nh\u1EA5t.</p></div></div>
    <div class="card nm-grid">${r.join("")}</div>
    <div class="two-col wide-left" style="margin-top:18px">
      <div><h3 class="nm-h3">Hai th\u1EF1c th\u1EC3 c\xE1ch nhau bao nhi\xEAu b\u01B0\u1EDBc?</h3>${s}</div>
      <div><h3 class="nm-h3">H\u1EA1t nh\xE2n c\u1EE7a m\u1EA1ng (k = ${B(e.max_core)})</h3>
        <div class="nm-core">${l}</div>
        <p class="small muted" style="margin-top:8px">S\u1ED1 th\u1EF1c th\u1EC3 theo l\xF5i: ${d}.</p></div>
    </div></section>`}function cg(a){let n=(i,o)=>`<a href="${re(i)}" data-id="${P(i)}">${P(o)}</a>`,e=a.kind==="interlock"?n(a.person.node_id,a.person.name):a.nodes.slice(0,4).map(i=>n(i.node_id,ne(i.name,34))).join(a.kind==="cycle"?" \u2192 ":" \xB7 "),t=a.edges.slice(0,3).map(i=>{let o=i.evidence,s=o?aa(o.source_url):"";return`<li><div>${Ie(i,{html:!0,link:n})}</div>${o?`<blockquote class="quote fam-${ee(i.predicate)}"><p>${P(ne(o.evidence_text,260))}</p>
      <footer><span>${P(Ge(o.publisher))}</span>${s?`<span>${P(ye(s))}</span>`:""}
      <a href="${P(o.source_url)}" target="_blank" rel="noopener">\u0110\u1ECDc b\xE0i g\u1ED1c \u2197</a></footer></blockquote>`:""}</li>`}).join(""),r=a.pair||[a.nodes[0]?.node_id,a.nodes.at(-1)?.node_id];return`<article class="card special-card fade-in"><div class="s-title">${e}</div>
    <ul class="s-reasons">${(a.reasons||[]).slice(0,2).map(i=>`<li>${P(i)}</li>`).join("")}</ul>
    <ol class="steps">${t}</ol>${a.edges.length>3?`<p class="small muted">\u2026 v\xE0 ${a.edges.length-3} quan h\u1EC7 kh\xE1c.</p>`:""}
    ${r[0]&&r[1]?`<a class="btn" style="margin-top:10px" href="#/quan-he?a=${encodeURIComponent(r[0])}&b=${encodeURIComponent(r[1])}&auth=1">Xem m\u1ECDi \u0111\u01B0\u1EDDng gi\u1EEFa hai b\xEAn \u2192</a>`:""}
  </article>`}function gl(a){let n=a.members.filter(t=>!Le(t.entity_type)).slice(0,2).map(t=>t.ticker||ne(t.name,22)),e=a.members.find(t=>Le(t.entity_type));return e&&a.members.indexOf(e)===0?`Quanh ${ne(e.name,30)}`:n.length?`Nh\xF3m ${n.join(" \xB7 ")}`:`C\u1EE5m ${a.community}`}function ug(a){let n=Math.max(...a.map(t=>t.n));return`<div class="bars">${[...a].sort((t,r)=>_t.indexOf(ee(t.predicate))-_t.indexOf(ee(r.predicate))||r.n-t.n).map((t,r)=>`<div class="bar-row fam-${ee(t.predicate)}" title="${P(it[ee(t.predicate)].label)}">
    <span>${P(Me[t.predicate]?.role||t.predicate)}</span>
    <div class="track"><div class="fill" style="width:${t.n/n*100}%;animation-delay:${r*40}ms"></div></div><span class="val num">${B(t.n)}</span></div>`).join("")}</div>`}function hg(a){let n=a>>>0||1;return()=>(n=n*1664525+1013904223>>>0)/4294967296}function fg(a){let n=new ce({type:"directed",multi:!1}),e=[...a.nodes].sort((o,s)=>s.incident_edges-o.incident_edges||o.id.localeCompare(s.id)),t=hg(e.length*7919+17),r=new Set(e.slice(0,14).map(o=>o.id));e.forEach((o,s)=>{let l=t()*Math.PI*2,d=10+Math.sqrt(s)*6;n.addNode(o.id,{x:Math.cos(l)*d,y:Math.sin(l)*d,name:o.name,entityType:o.type,label:ne(o.name,30),showLabel:r.has(o.id),color:pl[o.type]||"#6b7686",shape:o.type==="PERSON"?"circle":Le(o.type)?"diamond":"square",baseSize:3+Math.min(12,Math.sqrt(o.incident_edges)*1.6),size:.1})});for(let o of a.edges)!n.hasNode(o.source)||!n.hasNode(o.target)||o.source===o.target||n.hasEdge(o.source,o.target)||n.addEdgeWithKey(o.uid,o.source,o.target,{predicate:o.predicate,color:sg[ee(o.predicate)],size:1,hidden:!0});let i={...ui.default.inferSettings(n),barnesHutOptimize:n.order>200,gravity:1.2,scalingRatio:6,slowDown:3};return ui.default.assign(n,{iterations:260,settings:i}),{graph:n,hub:e[0]?.id}}var hi=class{constructor(n,e){this.container=n,this.status=e,this.renderer=null,this.hovered=null}kill(){cancelAnimationFrame(this.frame),this.renderer?.kill(),this.renderer=null}show(n){this.kill();let{graph:e,hub:t}=fg(n);this.graph=e;let r=new dl(e,this.container,{primitives:{nodes:{shapes:[$n(),hl(),fl()],layers:[On()]}},customNodeState:{isActive:!1},customEdgeState:{isActive:!1},customGraphState:{focusing:!1},styles:{nodes:[Ct.nodes,{color:{attribute:"color"},size:{attribute:"size"},shape:{attribute:"shape"},label:{attribute:"label"},labelColor:"#14243b",labelFont:"Be Vietnam Pro",labelSize:12,backdropColor:"rgba(255,255,255,0.92)",backdropCornerRadius:5,backdropBorderColor:"#bfd2e4",backdropBorderWidth:1},{when:(i,o)=>!i.showLabel&&!o.isHovered&&!o.isActive,then:{labelVisibility:"hidden"}},{when:(i,o,s)=>s.focusing&&!o.isActive,then:{opacity:.15,labelVisibility:"hidden"}},{whenState:"isActive",then:{depth:"topNodes"}}],edges:[Ct.edges,{color:{attribute:"color"},size:{attribute:"size"},opacity:.55},{when:(i,o,s)=>s.focusing&&!o.isActive,then:{opacity:.05}},{whenState:"isActive",then:{opacity:1,size:2,depth:"topEdges"}}]},settings:{renderLabels:!0,itemSizesReference:"screen",labelDensity:.6,labelRenderedSizeThreshold:6,enableEdgeEvents:!1,minCameraRatio:.05,maxCameraRatio:4,stagePadding:40}});this.renderer=r,r.on("enterNode",({node:i,event:o})=>{this.focus(i),this.tip(i,o),Re(i)}),r.on("leaveNode",()=>{this.focus(null),St()}),r.on("clickNode",({node:i})=>{St(),location.hash=re(i)}),this.reveal(t)}tip(n,e){let t=this.graph.getNodeAttributes(n),r={};this.graph.forEachEdge(n,(o,s)=>{let l=ee(s.predicate);r[l]=(r[l]||0)+1});let i=this.container.getBoundingClientRect();ra(`<b>${P(t.name)}</b><div class="tip-sub">${P(Ue[t.entityType]||"")} \xB7 ${this.graph.degree(n)} quan h\u1EC7 trong c\u1EE5m</div>
      <ul>${Object.entries(r).map(([o,s])=>`<li>${P(it[o].label)}: ${s}</li>`).join("")}</ul><div class="tip-sub">B\u1EA5m \u0111\u1EC3 m\u1EDF h\u1ED3 s\u01A1</div>`,i.left+(e?.x??0),i.top+(e?.y??0))}focus(n){let e=this.renderer,t=this.graph;if(!e)return;let r=new Set(n?[n,...t.neighbors(n)]:[]);t.forEachNode(i=>e.setNodeState(i,{isActive:r.has(i)})),t.forEachEdge((i,o,s,l)=>e.setEdgeState(i,{isActive:!!(n&&(s===n||l===n))})),e.setGraphState({focusing:!!n}),e.refresh({skipIndexation:!0})}reveal(n){let e=this.graph,t=new Map;if(n){t.set(n,0);let u=[n];for(;u.length;){let f=u.shift();for(let g of e.neighbors(f))t.has(g)||(t.set(g,t.get(f)+1),u.push(g))}}let r=Math.max(1,...t.values());e.forEachNode(u=>{t.has(u)||t.set(u,r+1)});let i=()=>{e.forEachNode((u,f)=>e.setNodeAttribute(u,"size",f.baseSize)),e.forEachEdge(u=>e.setEdgeAttribute(u,"hidden",!1))};if(He()){i(),this.status.textContent=`${e.order} th\u1EF1c th\u1EC3 \xB7 ${e.size} quan h\u1EC7`;return}let o=170,s=320,l=(r+1)*o+s+200,d=performance.now(),c=u=>{let f=u-d;e.forEachNode((g,h)=>{let p=Math.min(1,Math.max(0,(f-t.get(g)*o)/s)),v=1-Math.pow(1-p,3),m=Math.max(.1,h.baseSize*v);m!==h.size&&e.setNodeAttribute(g,"size",m)}),e.forEachEdge((g,h,p,v)=>{let m=f>Math.max(t.get(p),t.get(v))*o+s*.6;h.hidden===m&&e.setEdgeAttribute(g,"hidden",!m)}),f<l?this.frame=requestAnimationFrame(c):(i(),this.status.textContent=`${e.order} th\u1EF1c th\u1EC3 \xB7 ${e.size} quan h\u1EC7 \xB7 k\xE9o \u0111\u1EC3 di chuy\u1EC3n, cu\u1ED9n \u0111\u1EC3 ph\xF3ng to`)};this.status.textContent="\u0110ang d\u1EF1ng\u2026",this.frame=requestAnimationFrame(c)}};async function gg(a,n){let e=ue(`<div class="page-network"><div class="container">
    <div class="page-head"><div class="eyebrow">To\xE0n c\u1EA3nh m\u1EA1ng</div><h1>M\u1EA1ng doanh nghi\u1EC7p nh\xECn t\u1EEB tr\xEAn cao</h1>
      <p>C\xE1c lo\u1EA1i quan h\u1EC7, nh\u1EEFng th\u1EF1c th\u1EC3 k\u1EBFt n\u1ED1i nhi\u1EC1u nh\u1EA5t, v\xE0 c\xE1c nh\xF3m m\xE0 \u0111\u1ED3 th\u1ECB t\xE1ch ra. Ch\u1ECDn m\u1ED9t nh\xF3m \u0111\u1EC3 xem b\xEAn trong.</p></div>
    <div id="net-body"><div class="card" style="padding:18px"><div class="skel block"></div></div></div>
  </div></div>`);a.append(e),Et();let t;try{t=await Ee.network()}catch(h){return qe(),U("#net-body",e).replaceWith(en(h.message,()=>location.reload())),{}}if(qe(),!e.isConnected)return{};let r=U("#net-body",e),i={};for(let h of t.predicates)i[ee(h.predicate)]=(i[ee(h.predicate)]||0)+h.n;let o=t.rankings||{companies:t.hubs.slice(0,10)};r.innerHTML=`${dg(t.metrics)}<section class="section" style="padding-top:8px"><div class="two-col wide-left">
      <div><div class="section-head"><div><h2>C\xE1c lo\u1EA1i quan h\u1EC7</h2><p>S\u1ED1 quan h\u1EC7 theo t\u1EEBng lo\u1EA1i, nh\xF3m theo m\xE0u.</p></div></div>${ug(t.predicates)}</div>
      <div><div class="section-head"><div><h2>X\u1EBFp h\u1EA1ng \u1EA3nh h\u01B0\u1EDFng</h2><p id="rank-help"></p></div></div>
        <div class="tabs" role="tablist" id="rank-tabs">${ci.filter(h=>o[h.key]).map((h,p)=>`<button class="tab" role="tab" data-key="${h.key}" aria-selected="${p===0}">${P(h.label)}</button>`).join("")}</div>
        <div id="rank-list"></div></div>
    </div></section>
    <section class="section"><div class="section-head"><div><h2>C\xE1c nh\xF3m trong m\u1EA1ng</h2>
      <p>Thu\u1EADt to\xE1n ph\xE1t hi\u1EC7n c\u1ED9ng \u0111\u1ED3ng chia m\u1EA1ng th\xE0nh nh\u1EEFng nh\xF3m quan h\u1EC7 d\xE0y \u0111\u1EB7c v\u1EDBi nhau h\u01A1n v\u1EDBi b\xEAn ngo\xE0i, th\u01B0\u1EDDng l\xE0 m\u1ED9t t\u1EADp \u0111o\xE0n c\xF9ng
        c\xF4ng ty con, l\xE3nh \u0111\u1EA1o v\xE0 c\u1ED5 \u0111\xF4ng c\u1EE7a n\xF3.</p></div></div>
      <div class="community-grid" id="communities">${t.communities.map((h,p)=>`<button class="card community-card fade-in" style="animation-delay:${p*30}ms" data-c="${h.community}" aria-pressed="false">
        <div class="c-title">${P(gl(h))}</div>
        <div class="c-meta num">${B(h.nodes)} th\u1EF1c th\u1EC3 \xB7 ${B(h.edges)} quan h\u1EC7 trong nh\xF3m</div>
        <div class="c-members">${h.members.slice(0,4).map(v=>P(ne(v.name,28))).join(" \xB7 ")}</div>
        <div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap">${h.top_predicates.map(v=>`<span class="badge plain" style="background:var(--paper);color:var(--ink-2)">
          <span class="dot fam fam-${ee(v.predicate)}" style="width:7px;height:7px"></span>${P(Me[v.predicate]?.role||v.predicate)}</span>`).join("")}</div></button>`).join("")}</div>
      <div class="card net-view" id="net-view" style="margin-top:18px">
        <div class="net-toolbar"><div class="net-caption" id="net-caption">Ch\u1ECDn m\u1ED9t nh\xF3m \u1EDF tr\xEAn</div>
          <div class="net-caption" style="display:flex;gap:12px;font-size:12.5px">${["ORGANIZATION","BANK","PERSON","GOVERNMENT_AGENCY"].map(h=>`<span><span class="dot" style="background:${pl[h]};margin-right:5px;border-radius:${h==="PERSON"?"50%":"2px"}"></span>${P(Ue[h])}</span>`).join("")}</div></div>
        <div class="sigma-container" id="sigma"></div><div class="net-status" id="net-status"></div></div>
    </section>
    <section class="section" id="special"><div class="section-head"><div><h2>Quan h\u1EC7 \u0111\xE1ng ch\xFA \xFD</h2>
      <p>Nh\u1EEFng li\xEAn k\u1EBFt kh\xE1c th\u01B0\u1EDDng m\xE0 c\u1EA5u tr\xFAc m\u1EA1ng l\xE0m l\u1ED9 ra, thay v\xEC quan h\u1EC7 hi\u1EC3n nhi\xEAn trong c\xF9ng m\u1ED9t t\u1EADp \u0111o\xE0n. Ch\u1EC9 d\xF9ng
        quan h\u1EC7 \u0111\u01B0\u1EE3c x\xE1c nh\u1EADn ch\xE9o ho\u1EB7c tr\xEDch b\u1EB1ng lu\u1EADt; c\u1EA1nh kh\xE1c th\u01B0\u1EDDng c\u0169ng l\xE0 lo\u1EA1i d\u1EC5 tr\xEDch sai nh\u1EA5t, n\xEAn h\xE3y \u0111\u1ECDc c\xE2u tr\xEDch d\u1EABn.</p></div></div>
      <div class="tabs" role="tablist" id="special-tabs">${ta.map((h,p)=>`<button class="tab" role="tab" data-kind="${h.kind}" aria-selected="${p===0}">${P(h.label)}</button>`).join("")}</div>
      <p class="small muted" id="special-help" style="margin:-6px 0 14px"></p>
      <div class="special-grid" id="special-list"></div>
    </section>`,e.addEventListener("mouseover",h=>{let p=h.target.closest("a[data-id]");p&&Re(p.dataset.id)});function s(h){let p=ci.find(v=>v.key===h)||ci[0];le("#rank-tabs .tab",e).forEach(v=>v.setAttribute("aria-selected",String(v.dataset.key===p.key))),U("#rank-help",e).textContent=p.help,U("#rank-list",e).innerHTML=lg(o[p.key]||[])}le("#rank-tabs .tab",e).forEach(h=>h.addEventListener("click",()=>s(h.dataset.key))),s("companies");let l=new hi(U("#sigma",e),U("#net-status",e)),d=0;async function c(h,{scroll:p=!0}={}){let v=t.communities.find(b=>b.community===h);le(".community-card",e).forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.c)===h))),U("#net-caption",e).innerHTML=v?`<b>${P(gl(v))}</b> \xB7 ${B(v.nodes)} th\u1EF1c th\u1EC3${v.nodes>260?", hi\u1EC7n 260 th\u1EF1c th\u1EC3 k\u1EBFt n\u1ED1i nhi\u1EC1u nh\u1EA5t":""}`:"",p&&U("#net-view",e).scrollIntoView({behavior:"smooth",block:"center"});let m=++d;U("#net-status",e).textContent="\u0110ang t\u1EA3i\u2026";try{let b=await Ee.community(h,260);if(m!==d||!e.isConnected)return;l.show(b)}catch(b){U("#net-status",e).textContent=b.message}}le(".community-card",e).forEach(h=>h.addEventListener("click",()=>{let p=Number(h.dataset.c);history.replaceState(null,"",`#/mang?c=${p}`),c(p)}));let u=0;async function f(h){let p=ta.find(b=>b.kind===h)||ta[0];le("#special-tabs .tab",e).forEach(b=>b.setAttribute("aria-selected",String(b.dataset.kind===p.kind))),U("#special-help",e).textContent=p.help;let v=U("#special-list",e);v.innerHTML='<div class="card" style="height:180px"><div class="skel block"></div></div>'.repeat(2);let m=++u;try{let b=await We(`/api/special?kind=${p.kind}&include_llm=false`);if(m!==u||!e.isConnected)return;le("#special-tabs .tab",e).forEach(y=>{let _=b.counts?.[y.dataset.kind];y.textContent=`${ta.find(x=>x.kind===y.dataset.kind).label}${_!=null?` \xB7 ${_}`:""}`}),v.innerHTML=b.items.length?b.items.slice(0,8).map(cg).join(""):'<p class="muted">Kh\xF4ng c\xF3 k\u1EBFt qu\u1EA3.</p>'}catch(b){v.innerHTML=`<p class="muted">Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c: ${P(b.message)}</p>`}}le("#special-tabs .tab",e).forEach(h=>h.addEventListener("click",()=>f(h.dataset.kind))),f(ta.some(h=>h.kind===n.special)?n.special:"bridge"),n.special&&setTimeout(()=>U("#special",e).scrollIntoView({behavior:"smooth"}),300);let g=n.c!=null?Number(n.c):(t.communities.find(h=>!Le(h.members[0]?.entity_type))||t.communities[0])?.community;return g!=null&&c(g,{scroll:n.c!=null&&!n.special}),{unmount(){l.kill(),St()},update(h){return h.c!=null&&c(Number(h.c)),!0}}}var gi={};Dn(gi,{mount:()=>Sg});var yl="vckg.chats.v1",Ja="vckg.chats.current",pg=25,vg='<svg viewBox="0 0 32 32"><path d="M8 22 14 10l5 8 5-6"/></svg>',mg=[{title:"L\xE3nh \u0111\u1EA1o",fam:"lead",items:["Ai l\xE0 ch\u1EE7 t\u1ECBch Vingroup?","Ph\u1EA1m Nh\u1EADt V\u01B0\u1EE3ng \u0111ang gi\u1EEF nh\u1EEFng ch\u1EE9c v\u1EE5 g\xEC?","T\u1ED5ng gi\xE1m \u0111\u1ED1c c\u1EE7a c\xF4ng ty m\u1EB9 c\u1EE7a Vinhomes l\xE0 ai?"]},{title:"S\u1EDF h\u1EEFu v\u1ED1n",fam:"own",items:["Masan s\u1EDF h\u1EEFu c\u1ED5 ph\u1EA7n \u1EDF nh\u1EEFng c\xF4ng ty n\xE0o?","Ai l\xE0 c\u1ED5 \u0111\xF4ng l\u1EDBn c\u1EE7a H\xF2a Ph\xE1t?","C\xF4ng ty con c\u1EE7a FPT g\u1ED3m nh\u1EEFng \u0111\xE2u?"]},{title:"Ph\xE1p l\xFD",fam:"legal",items:["Nh\u1EEFng c\xF4ng ty ch\u1EE9ng kho\xE1n n\xE0o b\u1ECB \u1EE6y ban Ch\u1EE9ng kho\xE1n x\u1EED ph\u1EA1t?","Tr\u01B0\u01A1ng M\u1EF9 Lan b\u1ECB kh\u1EDFi t\u1ED1 v\xEC li\xEAn quan t\u1EDBi \u0111\xE2u?"]},{title:"Quan h\u1EC7 hai b\xEAn",fam:"partner",items:["Vingroup v\xE0 ACB c\xF3 li\xEAn quan g\xEC kh\xF4ng?","So s\xE1nh ban l\xE3nh \u0111\u1EA1o c\u1EE7a ACB v\xE0 MB"]}];function bg(){try{return JSON.parse(localStorage.getItem(yl)||"[]")}catch{return[]}}function vl(a){let n=a.slice(0,pg);for(;;)try{localStorage.setItem(yl,JSON.stringify(n));return}catch{if(n.length<=1)return;n=n.slice(0,-1)}}function yg(a){return{kind:a.kind,entities:a.entities,suggestions:a.suggestions,clarify:a.clarify,refusal:a.refusal,model_used:a.model_used,cached:a.cached,elapsed_ms:a.elapsed_ms,graph:a.graph,sources:(a.sources||[]).map(n=>({...n,evidence:(n.evidence||[]).slice(0,2)}))}}function xg(a){let n=new Map,e=(t,r)=>{t&&r&&r.length>2&&!n.has(r)&&n.set(r,t)};for(let t of a.entities||[])e(t.node_id,t.name);for(let t of a.sources||[])e(t.subject_id,t.subject),e(t.object_id,t.object);for(let t of a.clarify||[])e(t.node_id,t.name);return n}function ml(a,n,e){let t=P(a);if(n.size){let r=[...n.keys()].sort((o,s)=>s.length-o.length).map(o=>P(o).replace(/[.*+?^${}()|[\]\\]/g,"\\$&")),i=new RegExp(`(?<![\\p{L}\\d])(${r.join("|")})(?![\\p{L}\\d])`,"gu");t=t.replace(i,o=>{let s=o.replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'"),l=n.get(s);return!l||e.has(l)?o:(e.add(l),`<a class="ent" href="${re(l)}" data-id="${P(l)}">${o}</a>`)})}return t=t.replace(/\[(\d+(?:\s*[,;]\s*\d+)*)\]/g,(r,i)=>i.split(/\s*[,;]\s*/).map(o=>`<button class="cite" data-n="${o}" aria-label="Ngu\u1ED3n ${o}">${o}</button>`).join("")),t=t.replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"),t}function _g(a,n){let e=xg(n),t=new Set,r=/Trả lời số thứ tự/.test(a)||(n.clarify||[]).length>0,i=a.split(`
`),o=[],s=[],l=null,d=null,c=()=>{s.length&&o.push(`<p>${s.map(g=>ml(g,e,t)).join("<br>")}</p>`),s=[]},u=()=>{l&&o.push(`<${l.tag}>${l.items.map(g=>`<li>${ml(g,e,t)}</li>`).join("")}</${l.tag}>`),l=null},f=()=>{d&&o.push(`<div class="options">${d.map(g=>`<button data-send="${g.n}" data-label="${P(g.label)}"><b>${g.n}.</b> ${P(g.label)}</button>`).join("")}</div>`),d=null};for(let g of i){let h=g.trimEnd(),p=/^\s*[-•*]\s+(.*)$/.exec(h),v=/^\s*(\d+)[.)]\s+(.*)$/.exec(h);if(!h.trim()){c(),u(),f();continue}if(v&&r){c(),u(),(d||=[]).push({n:v[1],label:v[2]});continue}if(/^Trả lời số thứ tự/.test(h.trim())&&d){f(),o.push(`<p class="small muted">${P(h.trim().replace("Tr\u1EA3 l\u1EDDi s\u1ED1 th\u1EE9 t\u1EF1","B\u1EA5m m\u1ED9t l\u1EF1a ch\u1ECDn ho\u1EB7c tr\u1EA3 l\u1EDDi s\u1ED1 th\u1EE9 t\u1EF1"))}</p>`);continue}if(p||v){c(),f();let m=p?"ul":"ol";(!l||l.tag!==m)&&(u(),l={tag:m,items:[]}),l.items.push(p?p[1]:v[2]);continue}u(),f(),s.push(h)}return c(),u(),f(),o.join("")}function bl(a){return P(a).split(/\n{2,}/).map(n=>`<p>${n.replace(/\n/g,"<br>")}</p>`).join("")}function Tg(a,n){let e=a.graph;if(!e||!e.nodes?.length)return null;let t=340,r=230,i=34,o=e.nodes.map(_=>_.x),s=e.nodes.map(_=>_.y),[l,d,c,u]=[Math.min(...o),Math.max(...o),Math.min(...s),Math.max(...s)],f=_=>d===l?t/2:i+(_-l)/(d-l)*(t-2*i),g=_=>u===c?r/2:i*.7+(_-c)/(u-c)*(r-1.4*i),h=new Map(e.nodes.map(_=>[_.node_id,[f(_.x),g(_.y)]])),p=new Map((a.sources||[]).map(_=>[_.edge_uid,_.number])),v=new Set(e.nodes.filter(_=>_.focus).map(_=>_.node_id));[...e.nodes].sort((_,x)=>x.degree-_.degree).slice(0,7).forEach(_=>v.add(_.node_id));let m=e.edges.filter(_=>h.has(_.subject_id)&&h.has(_.object_id)).map((_,x)=>{let[E,T]=h.get(_.subject_id),[w,S]=h.get(_.object_id),C=(E+w)/2+(S-T)*.12,A=(T+S)/2-(w-E)*.12;return`<path class="m-edge fam-${ee(_.predicate)}" data-uid="${P(_.edge_uid)}" data-n="${p.get(_.edge_uid)||""}" style="--i:${x}"
      d="M${E.toFixed(1)},${T.toFixed(1)} Q${C.toFixed(1)},${A.toFixed(1)} ${w.toFixed(1)},${S.toFixed(1)}"><title>${P(Me[_.predicate]?.role||_.predicate)}</title></path>`}).join(""),b=e.nodes.map(_=>{let[x,E]=h.get(_.node_id),T=_.focus?7:3.5+Math.min(3,Math.log2(1+(_.degree||1))/2),w=x>t*.72;return`<g class="m-node ${_.focus?"focus":""}" data-id="${P(_.node_id)}" transform="translate(${x.toFixed(1)},${E.toFixed(1)})"><g>
      <circle r="${T.toFixed(1)}"/>${v.has(_.node_id)?`<text x="${w?-T-4:T+4}" y="3.5" text-anchor="${w?"end":"start"}">${P(ne(_.name,20))}</text>`:""}
      <title>${P(_.name)}</title></g></g>`}).join(""),y=ue(`<div class="mini-graph"><svg viewBox="0 0 ${t} ${r}" role="img" aria-label="S\u01A1 \u0111\u1ED3 c\xE1c quan h\u1EC7 \u0111\u01B0\u1EE3c d\u1EABn trong c\xE2u tr\u1EA3 l\u1EDDi">${m}${b}</svg></div>`);return y.play=()=>{He()||(le(".m-edge",y).forEach((_,x)=>{let E=_.getTotalLength?.()||120;_.style.strokeDasharray=`${E} ${E}`,_.style.strokeDashoffset=`${E}`;let T=_.animate([{strokeDashoffset:E},{strokeDashoffset:0}],{duration:420,delay:200+x*35,fill:"forwards",easing:"ease-out"});T.onfinish=()=>{_.style.strokeDasharray="",_.style.strokeDashoffset="",T.cancel()}}),le(".m-node",y).forEach((_,x)=>{_.firstElementChild.animate([{transform:"scale(.2)",opacity:0},{transform:"scale(1)",opacity:1}],{duration:300,delay:(_.classList.contains("focus")?0:160)+x*18,fill:"backwards",easing:"cubic-bezier(.3,1.4,.5,1)"})}))},y.addEventListener("click",_=>{let x=_.target.closest(".m-node");x&&n(x.dataset.id)}),y}function Eg(a){let n={predicate:a.predicate,subject_id:a.subject_id,object_id:a.object_id,subject_name:a.subject,object_name:a.object,factual_status:a.factual_status,superseded_by:a.superseded_by},e=(i,o)=>`<a href="${re(i)}" data-id="${P(i)}">${P(o)}</a>`,t=(a.evidence||[])[0],r=t?aa(t.source_url):"";return`<div class="source-card fam-${ee(a.predicate)}" data-n="${a.number}" data-uid="${P(a.edge_uid)}">
    <div class="s-head"><span class="cite" aria-hidden="true">${a.number}</span><div>${Ie(n,{html:!0,link:e})}
      <div class="small muted" style="margin-top:2px">${P(ht(n))} \xB7 ${B(a.article_count)} b\xE0i</div></div></div>
    ${t?`<blockquote class="quote fam-${ee(a.predicate)}"><p>${P(ne(t.evidence_text,320))}</p><footer><span>${P(Ge(t.publisher))}</span>
      ${r?`<span>${P(ye(r))}</span>`:""}<a href="${P(t.source_url)}" target="_blank" rel="noopener">\u0110\u1ECDc b\xE0i g\u1ED1c \u2197</a></footer></blockquote>`:""}
  </div>`}async function Sg(a,n){let e=ue(`<div class="assistant">
    <aside class="conv-list" aria-label="H\u1ED9i tho\u1EA1i">
      <button class="btn primary new" id="new-chat">+ H\u1ED9i tho\u1EA1i m\u1EDBi</button>
      <h3>G\u1EA7n \u0111\xE2y</h3><div class="conv-items" id="conv-items"></div>
    </aside>
    <section class="chat-col">
      <div class="chat-scroll" id="chat-scroll"><div class="chat-inner" id="chat"></div></div>
      <form class="composer" id="composer"><div class="chat-inner">
        <textarea id="input" rows="1" placeholder="H\u1ECFi v\u1EC1 l\xE3nh \u0111\u1EA1o, s\u1EDF h\u1EEFu, giao d\u1ECBch, ph\xE1p l\xFD c\u1EE7a doanh nghi\u1EC7p\u2026" aria-label="C\xE2u h\u1ECFi"></textarea>
        <button class="send" id="send" type="submit" aria-label="G\u1EEDi">${Se.send}</button></div>
        <div class="hint">Tr\u1EA3 l\u1EDDi d\u1EF1a tr\xEAn \u0111\u1ED3 th\u1ECB d\u1EF1ng t\u1EEB b\xE1o ch\xED, k\xE8m ngu\u1ED3n. C\xF3 th\u1EC3 thi\u1EBFu ho\u1EB7c nh\u1EA7m; h\xE3y \u0111\u1ECDc c\xE2u tr\xEDch d\u1EABn g\u1ED1c.</div>
      </form>
    </section>
    <aside class="evidence-col" aria-label="Ngu\u1ED3n">
      <div class="col-head"><h3>Ngu\u1ED3n c\u1EE7a c\xE2u tr\u1EA3 l\u1EDDi</h3><p id="ev-sub">C\xE1c quan h\u1EC7 trong \u0111\u1ED3 th\u1ECB m\xE0 c\xE2u tr\u1EA3 l\u1EDDi d\u1EF1a v\xE0o.</p></div>
      <div class="evidence-scroll" id="ev-scroll"></div>
    </aside>
  </div>`);a.append(e);let t=U("#chat",e),r=U("#chat-scroll",e),i=U("#input",e),o=U("#send",e),s=U("#ev-scroll",e),l=bg(),d=null,c=null,u=null;function f(){let A=U("#conv-items",e);A.innerHTML=l.length?l.map(R=>`<div class="conv-item" role="button" tabindex="0" data-id="${P(R.id)}" aria-current="${d?.id===R.id}">
      <span title="${P(R.title)}">${P(R.title)}</span><button class="del" data-del="${P(R.id)}" aria-label="X\xF3a h\u1ED9i tho\u1EA1i">\xD7</button></div>`).join(""):'<p class="small muted" style="padding:4px 10px">Ch\u01B0a c\xF3 h\u1ED9i tho\u1EA1i.</p>'}U("#conv-items",e).addEventListener("click",A=>{let R=A.target.closest("[data-del]");if(R){let k=R.dataset.del;l=l.filter(F=>F.id!==k),vl(l),fetch(`/api/chat/${encodeURIComponent(k)}`,{method:"DELETE"}).catch(()=>{}),d?.id===k?p():f();return}let L=A.target.closest(".conv-item");L&&v(L.dataset.id)}),U("#new-chat",e).addEventListener("click",()=>p());function g(){d?.id&&(d.updated=Date.now(),l=[d,...l.filter(A=>A.id!==d.id)],vl(l),localStorage.setItem(Ja,d.id),f())}function h(){t.innerHTML=`<div class="welcome fade-in"><h1>Tr\u1EE3 l\xFD tra c\u1EE9u doanh nghi\u1EC7p</h1>
      <p>H\u1ECFi b\u1EB1ng ti\u1EBFng Vi\u1EC7t v\u1EC1 ai l\xE3nh \u0111\u1EA1o, ai s\u1EDF h\u1EEFu, c\xF4ng ty n\xE0o b\u1ECB x\u1EED ph\u1EA1t, hai b\xEAn li\xEAn quan ra sao. M\u1ED7i c\xE2u tr\u1EA3 l\u1EDDi
        \u0111\xE1nh s\u1ED1 ngu\u1ED3n; b\u1EA5m s\u1ED1 \u0111\u1EC3 xem c\xE2u tr\xEDch d\u1EABn trong b\xE0i b\xE1o.</p>
      <div class="example-grid">${mg.map(A=>`<div class="card example-group"><h3><span class="dot fam fam-${A.fam}"></span>${P(A.title)}</h3>
        ${A.items.map(R=>`<button data-ask="${P(R)}">${P(R)}</button>`).join("")}</div>`).join("")}</div>
      <p class="small muted" style="margin-top:16px">Tr\u1EE3 l\xFD kh\xF4ng \u0111\u01B0a l\u1EDDi khuy\xEAn \u0111\u1EA7u t\u01B0 v\xE0 kh\xF4ng k\u1EBFt lu\u1EADn ai c\xF3 t\u1ED9i: b\u1ECB kh\u1EDFi t\u1ED1 hay b\u1ECB x\u1EED ph\u1EA1t kh\xF4ng \u0111\u1ED3ng ngh\u0129a v\u1EDBi b\u1ECB k\u1EBFt t\u1ED9i.</p></div>`,s.innerHTML='<p class="small muted" style="padding-top:12px">Ngu\u1ED3n s\u1EBD hi\u1EC7n \u1EDF \u0111\xE2y khi c\xF3 c\xE2u tr\u1EA3 l\u1EDDi.</p>'}function p(){c?.abort(),d=null,u=null,localStorage.removeItem(Ja),h(),f(),i.focus()}async function v(A){c?.abort();let R=l.find(k=>k.id===A);if(!R)try{let k=await We(`/api/chat/${encodeURIComponent(A)}`,{cacheable:!1});R={id:A,title:k.find(F=>F.role==="user")?.text?.slice(0,60)||"H\u1ED9i tho\u1EA1i",updated:Date.now(),messages:k.map(F=>({role:F.role==="user"?"user":"bot",text:F.text,data:{entities:F.entities,clarify:F.clarify}}))}}catch{p();return}d=R,localStorage.setItem(Ja,A),t.replaceChildren();let L=null;for(let k of d.messages)k.role==="user"?m(k.text,!1):L=_(k.text,k.data||{},!1);L&&x(L),f(),r.scrollTop=r.scrollHeight}function m(A,R=!0){U(".welcome",t)?.remove();let L=ue('<div class="msg user"><div class="bubble"></div></div>');return U(".bubble",L).textContent=A,R||(L.style.animation="none"),t.append(L),L}function b(){let A=ue(`<div class="msg bot"><div class="avatar">${vg}</div><div class="body"><div class="text"><div class="typing"><i></i><i></i><i></i></div></div>
      <div class="meta"></div></div></div>`);return t.append(A),A}function y(A,R,L){A.data=L,U(".text",A).innerHTML=_g(R,L);let k=[];if(L.sources?.length&&k.push(`${L.sources.length} ngu\u1ED3n`),L.model_used===!1&&L.kind&&!L.refusal&&k.push("tr\u1EA3 l\u1EDDi theo m\u1EABu"),L.cached&&k.push("tr\u1EA3 l\u1EDDi \u0111\xE3 l\u01B0u"),U(".meta",A).innerHTML=k.map(F=>`<span>${P(F)}</span>`).join("<span>\xB7</span>")+(L.sources?.length?'<button class="cite" data-show="1" style="width:auto;padding:0 8px">Xem ngu\u1ED3n</button>':""),U(".followups",A)?.remove(),L.suggestions?.length){let F=ue(`<div class="followups">${L.suggestions.slice(0,4).map(z=>`<button class="chip" data-ask="${P(z)}">${P(z)}</button>`).join("")}</div>`);U(".body",A).append(F)}}function _(A,R,L=!0){let k=b();return L||(k.style.animation="none"),y(k,A,R),k}function x(A){if(!A?.data)return;u?.classList.remove("selected"),u=A,le(".msg.bot",t).length>1&&A.classList.add("selected");let R=A.data;s.replaceChildren();let L=R.sources||[];U("#ev-sub",e).textContent=L.length?`${L.length} quan h\u1EC7 \u0111\u01B0\u1EE3c d\u1EABn. R\xEA chu\u1ED9t l\xEAn s\u1ED1 trong c\xE2u tr\u1EA3 l\u1EDDi \u0111\u1EC3 t\xF4 s\xE1ng.`:"C\xE2u tr\u1EA3 l\u1EDDi n\xE0y kh\xF4ng d\u1EABn quan h\u1EC7 n\xE0o trong \u0111\u1ED3 th\u1ECB.";let k=Tg(R,z=>{location.hash=re(z)});k&&(s.append(k),k.play()),L.length&&s.append(ue(`<div>${L.map(Eg).join("")}</div>`)),L.some(z=>ee(z.predicate)==="legal")&&s.append(ue('<div class="note" style="margin-top:12px">B\u1ECB kh\u1EDFi t\u1ED1, truy t\u1ED1 hay x\u1EED ph\u1EA1t h\xE0nh ch\xEDnh kh\xF4ng \u0111\u1ED3ng ngh\u0129a v\u1EDBi b\u1ECB k\u1EBFt t\u1ED9i.</div>'));let F=[...new Set(L.map(z=>ee(z.predicate)))];F.length&&s.prepend(ue(`<div class="legend" style="margin:12px 0 4px">${F.map(z=>`<span class="small" style="display:inline-flex;align-items:center;gap:5px;margin-right:10px">
      <span class="dot fam fam-${z}"></span>${P(it[z].label)}</span>`).join("")}</div>`))}function E(A,R){le(".source-card",s).forEach(k=>k.classList.toggle("on",R&&k.dataset.n===String(A)));let L=U(".mini-graph",s);L&&(L.classList.toggle("dim",R),le(".m-edge",L).forEach(k=>k.classList.toggle("on",R&&k.dataset.n===String(A)))),le(".cite",t).forEach(k=>k.classList.toggle("on",R&&k.dataset.n===String(A)&&k.closest(".msg")===u))}t.addEventListener("click",A=>{let R=A.target.closest("[data-ask]");if(R){w(R.dataset.ask);return}let L=A.target.closest("[data-send]");if(L){w(L.dataset.send,`${L.dataset.send}. ${L.dataset.label}`);return}let k=A.target.closest(".msg.bot"),F=A.target.closest(".cite");k&&k!==u&&x(k),F?.dataset.n&&(U(`.source-card[data-n="${F.dataset.n}"]`,s)?.scrollIntoView({behavior:"smooth",block:"center"}),E(F.dataset.n,!0),setTimeout(()=>E(F.dataset.n,!1),1600))}),t.addEventListener("mouseover",A=>{let R=A.target.closest(".cite[data-n]");R&&R.closest(".msg")===u&&E(R.dataset.n,!0);let L=A.target.closest("a[data-id]");L&&Re(L.dataset.id)}),t.addEventListener("mouseout",A=>{A.target.closest(".cite[data-n]")&&E(null,!1)}),s.addEventListener("mouseover",A=>{let R=A.target.closest(".source-card");if(R){let L=U(".mini-graph",s);L&&(L.classList.add("dim"),le(".m-edge",L).forEach(k=>k.classList.toggle("on",k.dataset.uid===R.dataset.uid)))}}),s.addEventListener("mouseleave",()=>E(null,!1));function T(A){c=A,o.innerHTML=A?Se.stop:Se.send,o.setAttribute("aria-label",A?"D\u1EEBng":"G\u1EEDi"),o.disabled=!A&&!i.value.trim()}async function w(A,R=null){if(A=A.trim(),!A||c)return;i.value="",S(),m(R||A);let L=b(),k=()=>r.scrollHeight-r.scrollTop-r.clientHeight<140;r.scrollTop=r.scrollHeight;let F=new AbortController;T(F);let z="",N=null,I=U(".text",L);try{await bi({message:A,session_id:d?.id||void 0},(q,H)=>{if(q==="meta")H.entities?.length&&(U(".meta",L).textContent=`\u0110ang tra: ${H.entities.map(K=>K.name).slice(0,3).join(", ")}\u2026`);else if(q==="delta"){let K=k();z+=H.text,I.innerHTML=bl(z),I.classList.add("caret-blink"),K&&(r.scrollTop=r.scrollHeight)}else if(q==="final")N=H;else if(q==="error")throw new Error(H.message||"C\xF3 l\u1ED7i khi t\u1EA1o c\xE2u tr\u1EA3 l\u1EDDi.")},F.signal)}catch(q){I.classList.remove("caret-blink"),q.name==="AbortError"?I.innerHTML=z?bl(z)+'<p class="small muted">(\u0110\xE3 d\u1EEBng.)</p>':'<p class="small muted">\u0110\xE3 d\u1EEBng.</p>':I.innerHTML=`<p>Kh\xF4ng nh\u1EADn \u0111\u01B0\u1EE3c c\xE2u tr\u1EA3 l\u1EDDi: ${P(q.message)}. Th\u1EED g\u1EEDi l\u1EA1i.</p>`,U(".meta",L).textContent="",T(null);return}if(I.classList.remove("caret-blink"),T(null),!N){I.innerHTML="<p>Kh\xF4ng nh\u1EADn \u0111\u01B0\u1EE3c c\xE2u tr\u1EA3 l\u1EDDi. Th\u1EED g\u1EEDi l\u1EA1i.</p>";return}let G=yg(N),M=k();y(L,N.answer,G),d||(d={id:N.session_id,title:(R||A).slice(0,60),updated:Date.now(),messages:[]}),d.id=N.session_id,d.messages.push({role:"user",text:R||A},{role:"bot",text:N.answer,data:G}),g(),x(L),M&&r.scrollTo({top:r.scrollHeight,behavior:"smooth"})}function S(){i.style.height="auto",i.style.height=`${Math.min(180,i.scrollHeight)}px`,c||(o.disabled=!i.value.trim())}i.addEventListener("input",S),i.addEventListener("keydown",A=>{A.key==="Enter"&&!A.shiftKey&&!A.isComposing&&(A.preventDefault(),w(i.value))}),U("#composer",e).addEventListener("submit",A=>{A.preventDefault(),c?c.abort():w(i.value)}),f();let C=n.s||(n.q?null:localStorage.getItem(Ja));return C?await v(C):h(),S(),n.q?(history.replaceState(null,"","#/tro-ly"),d&&p(),w(n.q)):i.focus(),Tt("Tr\u1EE3 l\xFD"),{update(A){return A.q?(history.replaceState(null,"","#/tro-ly"),p(),w(A.q)):A.s&&v(A.s),!0},unmount(){c?.abort()}}}var xl=[{name:"home",match:/^\/?$/,page:sr,nav:"home"},{name:"entity",match:/^\/e\/(.+)$/,page:ur,nav:null},{name:"relation",match:/^\/quan-he$/,page:fr,nav:"relation",title:"Tra quan h\u1EC7"},{name:"network",match:/^\/mang$/,page:fi,nav:"network",title:"To\xE0n c\u1EA3nh m\u1EA1ng"},{name:"assistant",match:/^\/tro-ly$/,page:gi,nav:"assistant",title:"Tr\u1EE3 l\xFD"}],Nt=null;function wg(){let a=location.hash.replace(/^#/,"")||"/",[n,e=""]=a.split("?"),t=Object.fromEntries(new URLSearchParams(e));for(let r of xl){let i=n.match(r.match);if(i)return i[1]&&(t.id=decodeURIComponent(i[1])),{route:r,params:t,key:a}}return{route:xl[0],params:t,key:a}}async function _l(){let{route:a,params:n}=wg();if(St(),document.querySelectorAll("[data-nav]").forEach(i=>{i.dataset.nav===a.nav?i.setAttribute("aria-current","page"):i.removeAttribute("aria-current")}),document.body.classList.toggle("assistant-mode",a.name==="assistant"),Nt&&Nt.route===a&&Nt.instance?.update&&await Nt.instance.update(n)!==!1)return;Nt?.instance?.unmount?.();let e=document.getElementById("main");e.replaceChildren(),window.scrollTo({top:0,behavior:"instant"}),Tt(a.title),Nt={route:a,instance:null};let t=Nt,r=await a.page.mount(e,n);Nt===t?t.instance=r:r?.unmount?.()}function Ag(){let a=new URLSearchParams(location.search),n=a.get("view");if(!n&&!a.get("node"))return;let e="#/";n==="relation"&&a.get("a")?e=`#/quan-he?a=${encodeURIComponent(a.get("a"))}${a.get("b")?`&b=${encodeURIComponent(a.get("b"))}`:""}`:n==="ask"&&a.get("q")?e=`#/tro-ly?q=${encodeURIComponent(a.get("q"))}`:n==="special"?e=`#/mang?special=${encodeURIComponent(a.get("kind")||"bridge")}`:a.get("node")?e=`#/e/${encodeURIComponent(a.get("node"))}`:["overview","global","community"].includes(n)&&(e="#/mang"),history.replaceState(null,"",`/${e}`)}function Rg(){Ag(),Ei();let a=$t({shortcut:!0});document.getElementById("header-search").append(a),_i(a),window.addEventListener("hashchange",_l),_l()}Rg();})();
/*! Bundled license information:

sigma/dist/edge-data-texture-e4fbbc22.esm.js:
  (*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE *)
*/
