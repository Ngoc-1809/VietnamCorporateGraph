(()=>{var wl=Object.create;var er=Object.defineProperty;var Rl=Object.getOwnPropertyDescriptor;var Dl=Object.getOwnPropertyNames;var Ll=Object.getPrototypeOf,Cl=Object.prototype.hasOwnProperty;var zt=(a,n)=>()=>(n||a((n={exports:{}}).exports,n),n.exports),Rn=(a,n)=>{for(var e in n)er(a,e,{get:n[e],enumerable:!0})},kl=(a,n,e,t)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of Dl(n))!Cl.call(a,r)&&r!==e&&er(a,r,{get:()=>n[r],enumerable:!(t=Rl(n,r))||t.enumerable});return a};var mt=(a,n,e)=>(e=a!=null?wl(Ll(a)):{},kl(n||!a||!a.__esModule?er(e,"default",{value:a,enumerable:!0}):e,a));var nn=zt((Hg,gr)=>{"use strict";var tn=typeof Reflect=="object"?Reflect:null,Ii=tn&&typeof tn.apply=="function"?tn.apply:function(n,e,t){return Function.prototype.apply.call(n,e,t)},sa;tn&&typeof tn.ownKeys=="function"?sa=tn.ownKeys:Object.getOwnPropertySymbols?sa=function(n){return Object.getOwnPropertyNames(n).concat(Object.getOwnPropertySymbols(n))}:sa=function(n){return Object.getOwnPropertyNames(n)};function cd(a){console&&console.warn&&console.warn(a)}var Ni=Number.isNaN||function(n){return n!==n};function oe(){oe.init.call(this)}gr.exports=oe;gr.exports.once=gd;oe.EventEmitter=oe;oe.prototype._events=void 0;oe.prototype._eventsCount=0;oe.prototype._maxListeners=void 0;var Gi=10;function la(a){if(typeof a!="function")throw new TypeError('The "listener" argument must be of type Function. Received type '+typeof a)}Object.defineProperty(oe,"defaultMaxListeners",{enumerable:!0,get:function(){return Gi},set:function(a){if(typeof a!="number"||a<0||Ni(a))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+a+".");Gi=a}});oe.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0};oe.prototype.setMaxListeners=function(n){if(typeof n!="number"||n<0||Ni(n))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+n+".");return this._maxListeners=n,this};function zi(a){return a._maxListeners===void 0?oe.defaultMaxListeners:a._maxListeners}oe.prototype.getMaxListeners=function(){return zi(this)};oe.prototype.emit=function(n){for(var e=[],t=1;t<arguments.length;t++)e.push(arguments[t]);var r=n==="error",i=this._events;if(i!==void 0)r=r&&i.error===void 0;else if(!r)return!1;if(r){var o;if(e.length>0&&(o=e[0]),o instanceof Error)throw o;var s=new Error("Unhandled error."+(o?" ("+o.message+")":""));throw s.context=o,s}var l=i[n];if(l===void 0)return!1;if(typeof l=="function")Ii(l,this,e);else for(var d=l.length,c=Wi(l,d),t=0;t<d;++t)Ii(c[t],this,e);return!0};function Mi(a,n,e,t){var r,i,o;if(la(e),i=a._events,i===void 0?(i=a._events=Object.create(null),a._eventsCount=0):(i.newListener!==void 0&&(a.emit("newListener",n,e.listener?e.listener:e),i=a._events),o=i[n]),o===void 0)o=i[n]=e,++a._eventsCount;else if(typeof o=="function"?o=i[n]=t?[e,o]:[o,e]:t?o.unshift(e):o.push(e),r=zi(a),r>0&&o.length>r&&!o.warned){o.warned=!0;var s=new Error("Possible EventEmitter memory leak detected. "+o.length+" "+String(n)+" listeners added. Use emitter.setMaxListeners() to increase limit");s.name="MaxListenersExceededWarning",s.emitter=a,s.type=n,s.count=o.length,cd(s)}return a}oe.prototype.addListener=function(n,e){return Mi(this,n,e,!1)};oe.prototype.on=oe.prototype.addListener;oe.prototype.prependListener=function(n,e){return Mi(this,n,e,!0)};function ud(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function Oi(a,n,e){var t={fired:!1,wrapFn:void 0,target:a,type:n,listener:e},r=ud.bind(t);return r.listener=e,t.wrapFn=r,r}oe.prototype.once=function(n,e){return la(e),this.on(n,Oi(this,n,e)),this};oe.prototype.prependOnceListener=function(n,e){return la(e),this.prependListener(n,Oi(this,n,e)),this};oe.prototype.removeListener=function(n,e){var t,r,i,o,s;if(la(e),r=this._events,r===void 0)return this;if(t=r[n],t===void 0)return this;if(t===e||t.listener===e)--this._eventsCount===0?this._events=Object.create(null):(delete r[n],r.removeListener&&this.emit("removeListener",n,t.listener||e));else if(typeof t!="function"){for(i=-1,o=t.length-1;o>=0;o--)if(t[o]===e||t[o].listener===e){s=t[o].listener,i=o;break}if(i<0)return this;i===0?t.shift():hd(t,i),t.length===1&&(r[n]=t[0]),r.removeListener!==void 0&&this.emit("removeListener",n,s||e)}return this};oe.prototype.off=oe.prototype.removeListener;oe.prototype.removeAllListeners=function(n){var e,t,r;if(t=this._events,t===void 0)return this;if(t.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):t[n]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete t[n]),this;if(arguments.length===0){var i=Object.keys(t),o;for(r=0;r<i.length;++r)o=i[r],o!=="removeListener"&&this.removeAllListeners(o);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(e=t[n],typeof e=="function")this.removeListener(n,e);else if(e!==void 0)for(r=e.length-1;r>=0;r--)this.removeListener(n,e[r]);return this};function Bi(a,n,e){var t=a._events;if(t===void 0)return[];var r=t[n];return r===void 0?[]:typeof r=="function"?e?[r.listener||r]:[r]:e?fd(r):Wi(r,r.length)}oe.prototype.listeners=function(n){return Bi(this,n,!0)};oe.prototype.rawListeners=function(n){return Bi(this,n,!1)};oe.listenerCount=function(a,n){return typeof a.listenerCount=="function"?a.listenerCount(n):$i.call(a,n)};oe.prototype.listenerCount=$i;function $i(a){var n=this._events;if(n!==void 0){var e=n[a];if(typeof e=="function")return 1;if(e!==void 0)return e.length}return 0}oe.prototype.eventNames=function(){return this._eventsCount>0?sa(this._events):[]};function Wi(a,n){for(var e=new Array(n),t=0;t<n;++t)e[t]=a[t];return e}function hd(a,n){for(;n+1<a.length;n++)a[n]=a[n+1];a.pop()}function fd(a){for(var n=new Array(a.length),e=0;e<n.length;++e)n[e]=a[e].listener||a[e];return n}function gd(a,n){return new Promise(function(e,t){function r(o){a.removeListener(n,i),t(o)}function i(){typeof a.removeListener=="function"&&a.removeListener("error",r),e([].slice.call(arguments))}Ui(a,n,i,{once:!0}),n!=="error"&&pd(a,r,{once:!0})})}function pd(a,n,e){typeof a.on=="function"&&Ui(a,"error",n,e)}function Ui(a,n,e,t){if(typeof a.on=="function")t.once?a.once(n,e):a.on(n,e);else if(typeof a.addEventListener=="function")a.addEventListener(n,function r(i){t.once&&a.removeEventListener(n,r),e(i)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof a)}});var va=zt((jg,ao)=>{ao.exports=function(n){return n!==null&&typeof n=="object"&&typeof n.addUndirectedEdgeWithKey=="function"&&typeof n.dropNode=="function"&&typeof n.multi=="boolean"}});var io=zt(ma=>{function _c(a){return typeof a!="number"||isNaN(a)?1:a}function Tc(a,n){var e={},t=function(o){return typeof o>"u"?n:o};typeof n=="function"&&(t=n);var r=function(o){return t(o[a])},i=function(){return t(void 0)};return typeof a=="string"?(e.fromAttributes=r,e.fromGraph=function(o,s){return r(o.getNodeAttributes(s))},e.fromEntry=function(o,s){return r(s)}):typeof a=="function"?(e.fromAttributes=function(){throw new Error("graphology-utils/getters/createNodeValueGetter: irrelevant usage.")},e.fromGraph=function(o,s){return t(a(s,o.getNodeAttributes(s)))},e.fromEntry=function(o,s){return t(a(o,s))}):(e.fromAttributes=i,e.fromGraph=i,e.fromEntry=i),e}function ro(a,n){var e={},t=function(o){return typeof o>"u"?n:o};typeof n=="function"&&(t=n);var r=function(o){return t(o[a])},i=function(){return t(void 0)};return typeof a=="string"?(e.fromAttributes=r,e.fromGraph=function(o,s){return r(o.getEdgeAttributes(s))},e.fromEntry=function(o,s){return r(s)},e.fromPartialEntry=e.fromEntry,e.fromMinimalEntry=e.fromEntry):typeof a=="function"?(e.fromAttributes=function(){throw new Error("graphology-utils/getters/createEdgeValueGetter: irrelevant usage.")},e.fromGraph=function(o,s){var l=o.extremities(s);return t(a(s,o.getEdgeAttributes(s),l[0],l[1],o.getNodeAttributes(l[0]),o.getNodeAttributes(l[1]),o.isUndirected(s)))},e.fromEntry=function(o,s,l,d,c,h,u){return t(a(o,s,l,d,c,h,u))},e.fromPartialEntry=function(o,s,l,d){return t(a(o,s,l,d))},e.fromMinimalEntry=function(o,s){return t(a(o,s))}):(e.fromAttributes=i,e.fromGraph=i,e.fromEntry=i,e.fromMinimalEntry=i),e}ma.createNodeValueGetter=Tc;ma.createEdgeValueGetter=ro;ma.createEdgeWeightGetter=function(a){return ro(a,_c)}});var uo=zt((Xg,co)=>{var be=0,ue=1,ae=2,re=3,ft=4,gt=5,ie=6,oo=7,ba=8,so=9,Ec=0,Sc=1,Ac=2,_e=0,je=1,ke=2,Bt=3,St=4,ge=5,Fe=6,it=7,ot=8,lo=3,tt=10,wc=3,Re=9,xr=10;co.exports=function(n,e,t){var r,i,o,s,l,d,c,h,u,f,g=e.length,m=t.length,p=n.adjustSizes,v=n.barnesHutTheta*n.barnesHutTheta,b,x,_,y,E,T,A,S=[];for(o=0;o<g;o+=tt)e[o+ft]=e[o+ae],e[o+gt]=e[o+re],e[o+ae]=0,e[o+re]=0;if(n.outboundAttractionDistribution){for(b=0,o=0;o<g;o+=tt)b+=e[o+ie];b/=g/tt}if(n.barnesHutOptimize){var k=1/0,w=-1/0,R=1/0,C=-1/0,L,P,z;for(o=0;o<g;o+=tt)k=Math.min(k,e[o+be]),w=Math.max(w,e[o+be]),R=Math.min(R,e[o+ue]),C=Math.max(C,e[o+ue]);var N=w-k,F=C-R;for(N>F?(R-=(N-F)/2,C=R+N):(k-=(F-N)/2,w=k+F),S[0+_e]=-1,S[0+je]=(k+w)/2,S[0+ke]=(R+C)/2,S[0+Bt]=Math.max(w-k,C-R),S[0+St]=-1,S[0+ge]=-1,S[0+Fe]=0,S[0+it]=0,S[0+ot]=0,r=1,o=0;o<g;o+=tt)for(i=0,z=lo;;)if(S[i+ge]>=0){e[o+be]<S[i+je]?e[o+ue]<S[i+ke]?L=S[i+ge]:L=S[i+ge]+Re:e[o+ue]<S[i+ke]?L=S[i+ge]+Re*2:L=S[i+ge]+Re*3,S[i+it]=(S[i+it]*S[i+Fe]+e[o+be]*e[o+ie])/(S[i+Fe]+e[o+ie]),S[i+ot]=(S[i+ot]*S[i+Fe]+e[o+ue]*e[o+ie])/(S[i+Fe]+e[o+ie]),S[i+Fe]+=e[o+ie],i=L;continue}else if(S[i+_e]<0){S[i+_e]=o;break}else{if(S[i+ge]=r*Re,h=S[i+Bt]/2,u=S[i+ge],S[u+_e]=-1,S[u+je]=S[i+je]-h,S[u+ke]=S[i+ke]-h,S[u+Bt]=h,S[u+St]=u+Re,S[u+ge]=-1,S[u+Fe]=0,S[u+it]=0,S[u+ot]=0,u+=Re,S[u+_e]=-1,S[u+je]=S[i+je]-h,S[u+ke]=S[i+ke]+h,S[u+Bt]=h,S[u+St]=u+Re,S[u+ge]=-1,S[u+Fe]=0,S[u+it]=0,S[u+ot]=0,u+=Re,S[u+_e]=-1,S[u+je]=S[i+je]+h,S[u+ke]=S[i+ke]-h,S[u+Bt]=h,S[u+St]=u+Re,S[u+ge]=-1,S[u+Fe]=0,S[u+it]=0,S[u+ot]=0,u+=Re,S[u+_e]=-1,S[u+je]=S[i+je]+h,S[u+ke]=S[i+ke]+h,S[u+Bt]=h,S[u+St]=S[i+St],S[u+ge]=-1,S[u+Fe]=0,S[u+it]=0,S[u+ot]=0,r+=4,e[S[i+_e]+be]<S[i+je]?e[S[i+_e]+ue]<S[i+ke]?L=S[i+ge]:L=S[i+ge]+Re:e[S[i+_e]+ue]<S[i+ke]?L=S[i+ge]+Re*2:L=S[i+ge]+Re*3,S[i+Fe]=e[S[i+_e]+ie],S[i+it]=e[S[i+_e]+be],S[i+ot]=e[S[i+_e]+ue],S[L+_e]=S[i+_e],S[i+_e]=-1,e[o+be]<S[i+je]?e[o+ue]<S[i+ke]?P=S[i+ge]:P=S[i+ge]+Re:e[o+ue]<S[i+ke]?P=S[i+ge]+Re*2:P=S[i+ge]+Re*3,L===P)if(z--){i=L;continue}else{z=lo;break}S[P+_e]=o;break}}if(n.barnesHutOptimize)for(x=n.scalingRatio,o=0;o<g;o+=tt)for(i=0;;)if(S[i+ge]>=0)if(T=Math.pow(e[o+be]-S[i+it],2)+Math.pow(e[o+ue]-S[i+ot],2),f=S[i+Bt],4*f*f/T<v){if(_=e[o+be]-S[i+it],y=e[o+ue]-S[i+ot],p===!0?T>0?(A=x*e[o+ie]*S[i+Fe]/T,e[o+ae]+=_*A,e[o+re]+=y*A):T<0&&(A=-x*e[o+ie]*S[i+Fe]/Math.sqrt(T),e[o+ae]+=_*A,e[o+re]+=y*A):T>0&&(A=x*e[o+ie]*S[i+Fe]/T,e[o+ae]+=_*A,e[o+re]+=y*A),i=S[i+St],i<0)break;continue}else{i=S[i+ge];continue}else{if(d=S[i+_e],d>=0&&d!==o&&(_=e[o+be]-e[d+be],y=e[o+ue]-e[d+ue],T=_*_+y*y,p===!0?T>0?(A=x*e[o+ie]*e[d+ie]/T,e[o+ae]+=_*A,e[o+re]+=y*A):T<0&&(A=-x*e[o+ie]*e[d+ie]/Math.sqrt(T),e[o+ae]+=_*A,e[o+re]+=y*A):T>0&&(A=x*e[o+ie]*e[d+ie]/T,e[o+ae]+=_*A,e[o+re]+=y*A)),i=S[i+St],i<0)break;continue}else for(x=n.scalingRatio,s=0;s<g;s+=tt)for(l=0;l<s;l+=tt)_=e[s+be]-e[l+be],y=e[s+ue]-e[l+ue],p===!0?(T=Math.sqrt(_*_+y*y)-e[s+ba]-e[l+ba],T>0?(A=x*e[s+ie]*e[l+ie]/T/T,e[s+ae]+=_*A,e[s+re]+=y*A,e[l+ae]-=_*A,e[l+re]-=y*A):T<0&&(A=100*x*e[s+ie]*e[l+ie],e[s+ae]+=_*A,e[s+re]+=y*A,e[l+ae]-=_*A,e[l+re]-=y*A)):(T=Math.sqrt(_*_+y*y),T>0&&(A=x*e[s+ie]*e[l+ie]/T/T,e[s+ae]+=_*A,e[s+re]+=y*A,e[l+ae]-=_*A,e[l+re]-=y*A));for(u=n.gravity/n.scalingRatio,x=n.scalingRatio,o=0;o<g;o+=tt)A=0,_=e[o+be],y=e[o+ue],T=Math.sqrt(Math.pow(_,2)+Math.pow(y,2)),n.strongGravityMode?T>0&&(A=x*e[o+ie]*u):T>0&&(A=x*e[o+ie]*u/T),e[o+ae]-=_*A,e[o+re]-=y*A;for(x=1*(n.outboundAttractionDistribution?b:1),c=0;c<m;c+=wc)s=t[c+Ec],l=t[c+Sc],h=t[c+Ac],E=Math.pow(h,n.edgeWeightInfluence),_=e[s+be]-e[l+be],y=e[s+ue]-e[l+ue],p===!0?(T=Math.sqrt(_*_+y*y)-e[s+ba]-e[l+ba],n.linLogMode?n.outboundAttractionDistribution?T>0&&(A=-x*E*Math.log(1+T)/T/e[s+ie]):T>0&&(A=-x*E*Math.log(1+T)/T):n.outboundAttractionDistribution?T>0&&(A=-x*E/e[s+ie]):T>0&&(A=-x*E)):(T=Math.sqrt(Math.pow(_,2)+Math.pow(y,2)),n.linLogMode?n.outboundAttractionDistribution?T>0&&(A=-x*E*Math.log(1+T)/T/e[s+ie]):T>0&&(A=-x*E*Math.log(1+T)/T):n.outboundAttractionDistribution?(T=1,A=-x*E/e[s+ie]):(T=1,A=-x*E)),T>0&&(e[s+ae]+=_*A,e[s+re]+=y*A,e[l+ae]-=_*A,e[l+re]-=y*A);var I,M,H,U,Y,j;if(p===!0)for(o=0;o<g;o+=tt)e[o+so]!==1&&(I=Math.sqrt(Math.pow(e[o+ae],2)+Math.pow(e[o+re],2)),I>xr&&(e[o+ae]=e[o+ae]*xr/I,e[o+re]=e[o+re]*xr/I),M=e[o+ie]*Math.sqrt((e[o+ft]-e[o+ae])*(e[o+ft]-e[o+ae])+(e[o+gt]-e[o+re])*(e[o+gt]-e[o+re])),H=Math.sqrt((e[o+ft]+e[o+ae])*(e[o+ft]+e[o+ae])+(e[o+gt]+e[o+re])*(e[o+gt]+e[o+re]))/2,U=.1*Math.log(1+H)/(1+Math.sqrt(M)),Y=e[o+be]+e[o+ae]*(U/n.slowDown),e[o+be]=Y,j=e[o+ue]+e[o+re]*(U/n.slowDown),e[o+ue]=j);else for(o=0;o<g;o+=tt)e[o+so]!==1&&(M=e[o+ie]*Math.sqrt((e[o+ft]-e[o+ae])*(e[o+ft]-e[o+ae])+(e[o+gt]-e[o+re])*(e[o+gt]-e[o+re])),H=Math.sqrt((e[o+ft]+e[o+ae])*(e[o+ft]+e[o+ae])+(e[o+gt]+e[o+re])*(e[o+gt]+e[o+re]))/2,U=e[o+oo]*Math.log(1+H)/(1+Math.sqrt(M)),e[o+oo]=Math.min(1,Math.sqrt(U*(Math.pow(e[o+ae],2)+Math.pow(e[o+re],2))/(1+Math.sqrt(M)))),Y=e[o+be]+e[o+ae]*(U/n.slowDown),e[o+be]=Y,j=e[o+ue]+e[o+re]*(U/n.slowDown),e[o+ue]=j);return{}}});var fo=zt(At=>{var Gn=10,ho=3;At.assign=function(a){a=a||{};var n=Array.prototype.slice.call(arguments).slice(1),e,t,r;for(e=0,r=n.length;e<r;e++)if(n[e])for(t in n[e])a[t]=n[e][t];return a};At.validateSettings=function(a){return"linLogMode"in a&&typeof a.linLogMode!="boolean"?{message:"the `linLogMode` setting should be a boolean."}:"outboundAttractionDistribution"in a&&typeof a.outboundAttractionDistribution!="boolean"?{message:"the `outboundAttractionDistribution` setting should be a boolean."}:"adjustSizes"in a&&typeof a.adjustSizes!="boolean"?{message:"the `adjustSizes` setting should be a boolean."}:"edgeWeightInfluence"in a&&typeof a.edgeWeightInfluence!="number"?{message:"the `edgeWeightInfluence` setting should be a number."}:"scalingRatio"in a&&!(typeof a.scalingRatio=="number"&&a.scalingRatio>=0)?{message:"the `scalingRatio` setting should be a number >= 0."}:"strongGravityMode"in a&&typeof a.strongGravityMode!="boolean"?{message:"the `strongGravityMode` setting should be a boolean."}:"gravity"in a&&!(typeof a.gravity=="number"&&a.gravity>=0)?{message:"the `gravity` setting should be a number >= 0."}:"slowDown"in a&&!(typeof a.slowDown=="number"||a.slowDown>=0)?{message:"the `slowDown` setting should be a number >= 0."}:"barnesHutOptimize"in a&&typeof a.barnesHutOptimize!="boolean"?{message:"the `barnesHutOptimize` setting should be a boolean."}:"barnesHutTheta"in a&&!(typeof a.barnesHutTheta=="number"&&a.barnesHutTheta>=0)?{message:"the `barnesHutTheta` setting should be a number >= 0."}:null};At.graphToByteArrays=function(a,n){var e=a.order,t=a.size,r={},i,o=new Float32Array(e*Gn),s=new Float32Array(t*ho);return i=0,a.forEachNode(function(l,d){r[l]=i,o[i]=d.x,o[i+1]=d.y,o[i+2]=0,o[i+3]=0,o[i+4]=0,o[i+5]=0,o[i+6]=1,o[i+7]=1,o[i+8]=d.size||1,o[i+9]=d.fixed?1:0,i+=Gn}),i=0,a.forEachEdge(function(l,d,c,h,u,f,g){var m=r[c],p=r[h],v=n(l,d,c,h,u,f,g);o[m+6]+=v,o[p+6]+=v,s[i]=m,s[i+1]=p,s[i+2]=v,i+=ho}),{nodes:o,edges:s}};At.assignLayoutChanges=function(a,n,e){var t=0;a.updateEachNodeAttributes(function(r,i){return i.x=n[t],i.y=n[t+1],t+=Gn,e?e(r,i):i})};At.readGraphPositions=function(a,n){var e=0;a.forEachNode(function(t,r){n[e]=r.x,n[e+1]=r.y,e+=Gn})};At.collectLayoutChanges=function(a,n,e){for(var t=a.nodes(),r={},i=0,o=0,s=n.length;i<s;i+=Gn){if(e){var l=Object.assign({},a.getNodeAttributes(t[o]));l.x=n[i],l.y=n[i+1],l=e(t[o],l),r[t[o]]={x:l.x,y:l.y}}else r[t[o]]={x:n[i],y:n[i+1]};o++}return r};At.createWorker=function(n){var e=window.URL||window.webkitURL,t=n.toString(),r=e.createObjectURL(new Blob(["("+t+").call(this);"],{type:"text/javascript"})),i=new Worker(r);return e.revokeObjectURL(r),i}});var po=zt((Kg,go)=>{go.exports={linLogMode:!1,outboundAttractionDistribution:!1,adjustSizes:!1,edgeWeightInfluence:1,scalingRatio:1,strongGravityMode:!1,gravity:1,slowDown:1,barnesHutOptimize:!1,barnesHutTheta:.5}});var bo=zt((Zg,mo)=>{var Rc=va(),Dc=io().createEdgeWeightGetter,Lc=uo(),Nn=fo(),Cc=po();function vo(a,n,e){if(!Rc(n))throw new Error("graphology-layout-forceatlas2: the given graph is not a valid graphology instance.");typeof e=="number"&&(e={iterations:e});var t=e.iterations;if(typeof t!="number")throw new Error("graphology-layout-forceatlas2: invalid number of iterations.");if(t<=0)throw new Error("graphology-layout-forceatlas2: you should provide a positive number of iterations.");var r=Dc("getEdgeWeight"in e?e.getEdgeWeight:"weight").fromEntry,i=typeof e.outputReducer=="function"?e.outputReducer:null,o=Nn.assign({},Cc,e.settings),s=Nn.validateSettings(o);if(s)throw new Error("graphology-layout-forceatlas2: "+s.message);var l=Nn.graphToByteArrays(n,r),d;for(d=0;d<t;d++)Lc(o,l.nodes,l.edges);if(a){Nn.assignLayoutChanges(n,l.nodes,i);return}return Nn.collectLayoutChanges(n,l.nodes)}function kc(a){var n=typeof a=="number"?a:a.order;return{barnesHutOptimize:n>2e3,strongGravityMode:!0,gravity:.05,scalingRatio:10,slowDown:1+Math.log(n)}}var _r=vo.bind(null,!1);_r.assign=vo.bind(null,!0);_r.inferSettings=kc;mo.exports=_r});var bt=new Map,ta=new Map,Pl=60;async function Me(a,{cacheable:n=!0,signal:e}={}){if(n&&bt.has(a))return bt.get(a);if(n&&ta.has(a))return ta.get(a);let t=fetch(a,{signal:e,headers:{Accept:"application/json"}}).then(async r=>{if(!r.ok){let i=`${r.status}`;try{i=(await r.json()).detail||i}catch{}throw new Error(i)}return r.json()});n&&ta.set(a,t);try{let r=await t;return n&&(bt.set(a,r),bt.size>Pl&&bt.delete(bt.keys().next().value)),r}finally{ta.delete(a)}}var pi=a=>bt.get(a),Te={home:()=>Me("/api/site/home"),search:(a,n=8)=>Me(`/api/site/search?q=${encodeURIComponent(a)}&limit=${n}`),entityUrl:a=>`/api/site/entity/${encodeURIComponent(a)}`,entity:a=>Me(`/api/site/entity/${encodeURIComponent(a)}`),network:()=>Me("/api/site/network"),relation:(a,n,{excludeAuthorities:e=!0,currentOnly:t=!1}={})=>Me(`/api/relation?start_id=${encodeURIComponent(a)}&target_id=${encodeURIComponent(n)}&k=4&max_hops=5&exclude_authorities=${e}&current_only=${t}`),community:(a,n=260)=>Me(`/api/graph/subgraph?scope=community&community_id=${a}&max_nodes=${n}&max_edges=${n*3}`),edges:a=>Me(`/api/site/edges?${a.map(n=>`uids=${encodeURIComponent(n)}`).join("&")}`),edge:a=>Me(`/api/graph/edge/${encodeURIComponent(a)}?limit=6`)},Dn=new Map;function we(a){!a||bt.has(Te.entityUrl(a))||Dn.has(a)||Dn.set(a,setTimeout(()=>{Dn.delete(a),Te.entity(a).catch(()=>{})},120))}function vi(a){clearTimeout(Dn.get(a)),Dn.delete(a)}async function mi(a,n,e){let t=await fetch("/api/chat/stream",{method:"POST",headers:{"Content-Type":"application/json; charset=utf-8"},body:JSON.stringify(a),signal:e});if(!t.ok||!t.body)throw new Error(`HTTP ${t.status}`);let r=t.body.getReader(),i=new TextDecoder,o="";for(;;){let{value:s,done:l}=await r.read();if(l)break;o+=i.decode(s,{stream:!0});let d;for(;(d=o.indexOf(`

`))>=0;){let c=o.slice(0,d);o=o.slice(d+2);let h=(c.match(/^event: (.*)$/m)||[])[1]||"message",u=(c.match(/^data: (.*)$/m)||[])[1];u&&n(h,JSON.parse(u))}}}var rt={lead:{label:"L\xE3nh \u0111\u1EA1o",color:"var(--lead)"},own:{label:"S\u1EDF h\u1EEFu v\u1ED1n",color:"var(--own)"},deal:{label:"Giao d\u1ECBch",color:"var(--deal)"},partner:{label:"H\u1EE3p t\xE1c",color:"var(--partner)"},legal:{label:"Ph\xE1p l\xFD",color:"var(--legal)"}},yt=["lead","own","deal","partner","legal"],Ie={CHAIR_OF:{family:"lead",role:"Ch\u1EE7 t\u1ECBch",verb:"l\xE0 ch\u1EE7 t\u1ECBch",past:"t\u1EEBng l\xE0 ch\u1EE7 t\u1ECBch"},CEO_OF:{family:"lead",role:"T\u1ED5ng gi\xE1m \u0111\u1ED1c",verb:"l\xE0 t\u1ED5ng gi\xE1m \u0111\u1ED1c",past:"t\u1EEBng l\xE0 t\u1ED5ng gi\xE1m \u0111\u1ED1c"},BOARD_MEMBER_OF:{family:"lead",role:"Th\xE0nh vi\xEAn H\u0110QT",verb:"l\xE0 th\xE0nh vi\xEAn H\u0110QT",past:"t\u1EEBng l\xE0 th\xE0nh vi\xEAn H\u0110QT"},FOUNDED:{family:"lead",role:"S\xE1ng l\u1EADp",verb:"s\xE1ng l\u1EADp",past:"s\xE1ng l\u1EADp"},OWNS_SHARES_IN:{family:"own",role:"C\u1ED5 \u0111\xF4ng",verb:"s\u1EDF h\u1EEFu c\u1ED5 ph\u1EA7n t\u1EA1i",past:"t\u1EEBng s\u1EDF h\u1EEFu c\u1ED5 ph\u1EA7n t\u1EA1i"},SUBSIDIARY_OF:{family:"own",role:"C\xF4ng ty con",verb:"l\xE0 c\xF4ng ty con c\u1EE7a",past:"t\u1EEBng l\xE0 c\xF4ng ty con c\u1EE7a"},ACQUIRED:{family:"deal",role:"Mua l\u1EA1i",verb:"mua l\u1EA1i",past:"\u0111\xE3 mua l\u1EA1i"},LENDS_TO:{family:"deal",role:"Cho vay",verb:"cho vay",past:"t\u1EEBng cho vay"},ISSUED_BOND:{family:"deal",role:"Ph\xE1t h\xE0nh tr\xE1i phi\u1EBFu",verb:"ph\xE1t h\xE0nh",past:"\u0111\xE3 ph\xE1t h\xE0nh"},JOINT_VENTURE_WITH:{family:"partner",role:"Li\xEAn doanh",verb:"li\xEAn doanh v\u1EDBi",past:"t\u1EEBng li\xEAn doanh v\u1EDBi"},PARTNERS_WITH:{family:"partner",role:"H\u1EE3p t\xE1c",verb:"h\u1EE3p t\xE1c v\u1EDBi",past:"t\u1EEBng h\u1EE3p t\xE1c v\u1EDBi"},SANCTIONED_BY:{family:"legal",role:"X\u1EED ph\u1EA1t",verb:"b\u1ECB x\u1EED ph\u1EA1t b\u1EDFi",past:"t\u1EEBng b\u1ECB x\u1EED ph\u1EA1t b\u1EDFi"},PROSECUTED_BY:{family:"legal",role:"Kh\u1EDFi t\u1ED1 / truy t\u1ED1",verb:"b\u1ECB kh\u1EDFi t\u1ED1/truy t\u1ED1 b\u1EDFi",past:"t\u1EEBng b\u1ECB kh\u1EDFi t\u1ED1/truy t\u1ED1 b\u1EDFi"}},Oe={ORGANIZATION:"Doanh nghi\u1EC7p",BANK:"Ng\xE2n h\xE0ng",PERSON:"C\xE1 nh\xE2n",REGULATOR:"C\u01A1 quan qu\u1EA3n l\xFD",GOVERNMENT_AGENCY:"C\u01A1 quan nh\xE0 n\u01B0\u1EDBc",BOND_ISSUE:"\u0110\u1EE3t tr\xE1i phi\u1EBFu"},Le=a=>a==="REGULATOR"||a==="GOVERNMENT_AGENCY",xt=a=>a==="PERSON",te=a=>(Ie[a]||{}).family||"partner",Fl=new Set(["HISTORICAL","ENDED"]);function Ce(a){return a.successor||a.superseded_by||Fl.has(a.factual_status)?"past":a.factual_status==="PLANNED"?"planned":a.factual_status==="ALLEGED"?"alleged":a.factual_status==="UNKNOWN"?"unknown":"current"}var bi={current:"Hi\u1EC7n h\xE0nh",past:"\u0110\xE3 k\u1EBFt th\xFAc",planned:"D\u1EF1 ki\u1EBFn",alleged:"B\u1ECB c\xE1o bu\u1ED9c",unknown:"Ch\u01B0a r\xF5"};function ct(a){let n=Ce(a);return n==="current"&&te(a.predicate)==="lead"?"\u0110\u01B0\u01A1ng nhi\u1EC7m":n==="past"&&te(a.predicate)==="lead"?"\u0110\xE3 th\xF4i":a.predicate==="ISSUED_BOND"?n==="planned"?"K\u1EBF ho\u1EA1ch ph\xE1t h\xE0nh":"\u0110\xE3 ph\xE1t h\xE0nh":bi[n]}function Qe(a,{html:n=!1,link:e=null}={}){let t=Ie[a.predicate]||{verb:a.predicate,past:a.predicate},r=Ce(a),i=(s,l)=>n&&e?e(s,l):n?G(l):l,o=r==="past"?t.past:r==="planned"?`d\u1EF1 ki\u1EBFn ${t.verb.replace(/^là /,"l\xE0 ")}`:t.verb;return`${i(a.subject_id,a.subject_name)} ${o} ${i(a.object_id,a.object_name)}`}function Zt(a){let n=a.center_is==="subject";switch(a.predicate){case"CHAIR_OF":return n?"Ch\u1EE7 t\u1ECBch t\u1EA1i":"Ch\u1EE7 t\u1ECBch";case"CEO_OF":return n?"T\u1ED5ng gi\xE1m \u0111\u1ED1c t\u1EA1i":"T\u1ED5ng gi\xE1m \u0111\u1ED1c";case"BOARD_MEMBER_OF":return n?"Th\xE0nh vi\xEAn H\u0110QT t\u1EA1i":"Th\xE0nh vi\xEAn H\u0110QT";case"FOUNDED":return n?"\u0110\xE3 s\xE1ng l\u1EADp":"Ng\u01B0\u1EDDi s\xE1ng l\u1EADp";case"OWNS_SHARES_IN":return n?"N\u1EAFm c\u1ED5 ph\u1EA7n":"C\u1ED5 \u0111\xF4ng";case"SUBSIDIARY_OF":return n?"C\xF4ng ty m\u1EB9":"C\xF4ng ty con";case"ACQUIRED":return n?"\u0110\xE3 mua l\u1EA1i":"B\xEAn mua l\u1EA1i";case"LENDS_TO":return n?"B\xEAn vay":"B\xEAn cho vay";case"ISSUED_BOND":return n?"Tr\xE1i phi\u1EBFu ph\xE1t h\xE0nh":"T\u1ED5 ch\u1EE9c ph\xE1t h\xE0nh";case"JOINT_VENTURE_WITH":return"Li\xEAn doanh";case"PARTNERS_WITH":return"\u0110\u1ED1i t\xE1c";case"SANCTIONED_BY":return n?"C\u01A1 quan x\u1EED ph\u1EA1t":"\u0110\xE3 x\u1EED ph\u1EA1t";case"PROSECUTED_BY":return n?"C\u01A1 quan kh\u1EDFi t\u1ED1":"\u0110\xE3 kh\u1EDFi t\u1ED1/truy t\u1ED1";default:return a.predicate}}function Se(a){if(!a)return"";let[n,e,t]=a.split("-");return t?`${t}/${e}/${n}`:`${e}/${n}`}var Z=a=>a==null?"\u2013":Number(a).toLocaleString("vi-VN"),Ln=(a,n=2)=>a==null?"\u2013":Number(a).toLocaleString("vi-VN",{maximumFractionDigits:n});function Cn(a){return!a||a.amount==null?"\u2013":a.currency==="USD"?a.amount>=1e3?`${Ln(a.amount/1e3)} t\u1EF7 USD`:`${Ln(a.amount)} tri\u1EC7u USD`:a.amount>=1?`${Ln(a.amount,1)} t\u1EF7 \u0111\u1ED3ng`:`${Ln(a.amount*1e3)} tri\u1EC7u \u0111\u1ED3ng`}function tr(a){return!a||!a.term_months?"\u2013":a.term_months%12===0?`${a.term_months/12} n\u0103m`:`${a.term_months} th\xE1ng`}var nr=a=>a&&a.rate!=null?`${Ln(a.rate)}%/n\u0103m`:"\u2013",Be=a=>({"cafef.vn":"CafeF","vietstock.vn":"Vietstock","baodautu.vn":"B\xE1o \u0110\u1EA7u t\u01B0"})[a]||a||"";function G(a){return String(a??"").replace(/[&<>"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n])}var ce=a=>`#/e/${encodeURIComponent(a)}`;function ve(a,n){return a=String(a||""),a.length>n?a.slice(0,n-1).trimEnd()+"\u2026":a}var Ee={search:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="9" r="6"/><path d="m14 14 4 4"/></svg>',org:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 17V6l7-3 7 3v11"/><path d="M7 17v-4h6v4M7 8h1M12 8h1"/></svg>',bank:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 7 10 3l8 4H2Z"/><path d="M4 8v6M8 8v6M12 8v6M16 8v6M2 17h16"/></svg>',person:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="7" r="3.2"/><path d="M3.5 17c1.2-3.3 3.7-5 6.5-5s5.3 1.7 6.5 5" stroke-linecap="round"/></svg>',authority:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M10 2.5 16.5 5v4.5c0 4-2.8 6.9-6.5 8-3.7-1.1-6.5-4-6.5-8V5L10 2.5Z"/></svg>',bond:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="14" height="12" rx="2"/><path d="M6 8h8M6 11h5" stroke-linecap="round"/></svg>',swap:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h11l-3-3M16 13H5l3 3"/></svg>',send:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h13M11 4.5 16.5 10 11 15.5"/></svg>',chat:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3.5 4.5h13v9H9l-4 3v-3H3.5z"/></svg>',link:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8.5 11.5 11.5 8.5M7 9.5 5.5 11a2.5 2.5 0 0 0 3.5 3.5l1.5-1.5M13 10.5 14.5 9A2.5 2.5 0 0 0 11 5.5L9.5 7"/></svg>',stop:'<svg viewBox="0 0 20 20" fill="currentColor"><rect x="5" y="5" width="10" height="10" rx="2"/></svg>'};function Je(a,n=""){let e=a==="PERSON"?Ee.person:a==="BANK"?Ee.bank:Le(a)?Ee.authority:a==="BOND_ISSUE"?Ee.bond:Ee.org;return`<span class="type-icon type-${G(a)} ${n}" aria-hidden="true">${e}</span>`}var $e=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;function na(a){let n=/-188(\d{2})(\d{2})(\d{2})\d+\.chn/.exec(a||"");if(n)return`20${n[1]}-${n[2]}-${n[3]}`;let e=/vietstock\.vn\/(20\d{2})\/(\d{2})\//.exec(a||"");return e?`${e[1]}-${e[2]}`:""}var W=(a,n=document)=>n.querySelector(a),de=(a,n=document)=>[...n.querySelectorAll(a)];function le(a){let n=document.createElement("template");return n.innerHTML=a.trim(),n.content.firstElementChild}function _t(a){document.title=a?`${a} \xB7 VCKG`:"VCKG \xB7 B\u1EA3n \u0111\u1ED3 doanh nghi\u1EC7p Vi\u1EC7t Nam"}var yi=()=>document.getElementById("route-progress");function Tt(){let a=yi();a.className="route-progress",a.offsetWidth,a.classList.add("on")}function We(){let a=yi();a.classList.remove("on"),a.classList.add("done")}function aa(a,n,e){let t=document.getElementById("tooltip");t.innerHTML=a,t.hidden=!1;let r=t.offsetWidth,i=t.offsetHeight,o=Math.min(window.innerWidth-r-12,n+14),s=e+i+24>window.innerHeight?e-i-12:e+16;t.style.left=`${Math.max(8,o)}px`,t.style.top=`${Math.max(8,s)}px`}function Et(){document.getElementById("tooltip").hidden=!0}function ar(a){let n=a.headline;return n?Qe(n):Oe[a.entity_type]||""}function Mt({placeholder:a="T\xECm doanh nghi\u1EC7p, ng\u01B0\u1EDDi, m\xE3 CK\u2026",big:n=!1,onPick:e,autofocus:t=!1,shortcut:r=!1}={}){let i=le(`<div class="search ${n?"big":""}" role="combobox" aria-haspopup="listbox" aria-expanded="false">
    <span class="search-icon">${Ee.search}</span>
    <input type="search" placeholder="${G(a)}" autocomplete="off" spellcheck="false" aria-autocomplete="list">
    ${r?"<kbd>/</kbd>":""}
  </div>`),o=W("input",i),s=null,l=[],d=-1,c=null,h=0,u=e||(v=>{location.hash=`#/e/${encodeURIComponent(v.node_id)}`});function f(){s?.remove(),s=null,d=-1,i.setAttribute("aria-expanded","false")}function g(){f(),s=le('<div class="suggest" role="listbox"></div>'),l.length||s.append(le(`<div class="suggest-empty">Kh\xF4ng t\xECm th\u1EA5y \u201C${G(o.value)}\u201D. Th\u1EED t\xEAn kh\xE1c ho\u1EB7c m\xE3 c\u1ED5 phi\u1EBFu.</div>`)),l.forEach((v,b)=>{let x=le(`<div class="suggest-item" role="option" id="sg-${b}" aria-selected="false">
        ${Je(v.entity_type)}
        <div style="min-width:0"><div class="name">${G(v.name)}</div><div class="sub">${G(ar(v))}</div></div>
        ${v.ticker?`<span class="ticker">${G(v.ticker)}</span>`:""}
      </div>`);x.addEventListener("mousedown",_=>{_.preventDefault(),p(b)}),x.addEventListener("mouseenter",()=>{we(v.node_id)}),s.append(x)}),i.append(s),i.setAttribute("aria-expanded","true")}function m(v){!s||!l.length||(d=(v+l.length)%l.length,[...s.children].forEach((b,x)=>b.setAttribute("aria-selected",String(x===d))),o.setAttribute("aria-activedescendant",`sg-${d}`),s.children[d]?.scrollIntoView({block:"nearest"}),we(l[d].node_id))}function p(v){let b=l[v];b&&(f(),o.value="",o.blur(),u(b))}return o.addEventListener("input",()=>{clearTimeout(c);let v=o.value.trim();if(!v){f();return}c=setTimeout(async()=>{let b=++h;try{let x=await Te.search(v,8);if(b!==h||o.value.trim()!==v)return;l=x,g(),l.length&&m(0)}catch{}},110)}),o.addEventListener("keydown",v=>{v.key==="ArrowDown"?(v.preventDefault(),m(d+1)):v.key==="ArrowUp"?(v.preventDefault(),m(d-1)):v.key==="Enter"?(v.preventDefault(),p(d<0?0:d)):v.key==="Escape"&&(f(),o.blur())}),o.addEventListener("blur",()=>setTimeout(f,120)),t&&requestAnimationFrame(()=>o.focus()),i.focusInput=()=>o.focus(),i}function xi(a){document.addEventListener("keydown",n=>{n.key==="/"&&!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||"")&&(n.preventDefault(),a.focusInput())})}function Qt(a,n){let e=le(`<div class="container"><div class="empty-state"><h3>Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c d\u1EEF li\u1EC7u</h3><p>${G(a)}</p>
    <p style="margin-top:14px"><button class="btn">Th\u1EED l\u1EA1i</button></p></div></div>`);return W("button",e).addEventListener("click",n),e}var Ue=150,_i="14, 84, 156";function Ti(){let a=document.createElement("canvas");a.className="backdrop",a.setAttribute("aria-hidden","true"),document.body.prepend(a);let n=a.getContext("2d"),e=0,t=0,r=[],i=0,o=0;function s(){let f=Math.min(window.devicePixelRatio||1,2);e=window.innerWidth,t=window.innerHeight,a.width=Math.round(e*f),a.height=Math.round(t*f),n.setTransform(f,0,0,f,0,0);let g=Math.max(36,Math.min(110,Math.round(e*t/15e3))),m=r.filter(p=>p.x<e&&p.y<t).slice(0,g);for(;m.length<g;){let p=Math.random()<.4,v=(p?.22:.12)*(.5+Math.random()),b=Math.random()*Math.PI*2;m.push({x:Math.random()*e,y:Math.random()*t,vx:Math.cos(b)*v,vy:Math.sin(b)*v,r:p?2+Math.random()*1.2:1.1+Math.random()*.7,a:p?.42:.26,phase:Math.random()*6.3})}r=m}function l(f){n.clearRect(0,0,e,t);for(let g=0;g<r.length;g++){let m=r[g];for(let p=g+1;p<r.length;p++){let v=r[p],b=m.x-v.x,x=m.y-v.y;if(Math.abs(b)>Ue||Math.abs(x)>Ue)continue;let _=Math.hypot(b,x);_>=Ue||(n.strokeStyle=`rgba(${_i}, ${(1-_/Ue)*.16*Math.min(m.a,v.a)/.26})`,n.lineWidth=m.r>1.9&&v.r>1.9?1:.7,n.beginPath(),n.moveTo(m.x,m.y),n.lineTo(v.x,v.y),n.stroke())}}for(let g of r){let m=.8+.2*Math.sin(f/1400+g.phase);n.fillStyle=`rgba(${_i}, ${g.a*m})`,n.beginPath(),n.arc(g.x,g.y,g.r,0,Math.PI*2),n.fill()}}function d(f){i=requestAnimationFrame(d);let g=Math.min(48,f-(o||f));if(o=f,!(g<1)){for(let m of r)m.x+=m.vx*g/16,m.y+=m.vy*g/16,m.x<-Ue/2?m.x=e+Ue/2:m.x>e+Ue/2&&(m.x=-Ue/2),m.y<-Ue/2?m.y=t+Ue/2:m.y>t+Ue/2&&(m.y=-Ue/2);l(f)}}function c(){!i&&!$e()&&(o=0,i=requestAnimationFrame(d))}function h(){cancelAnimationFrame(i),i=0}let u=0;window.addEventListener("resize",()=>{clearTimeout(u),u=setTimeout(()=>{s(),l(performance.now())},120)}),document.addEventListener("visibilitychange",()=>document.hidden?h():c()),s(),l(0),c()}var sr={};Rn(sr,{mount:()=>wi});var Il="http://www.w3.org/2000/svg",ra=["top","left","bottom","right"],Gl={top:0,left:1,bottom:2,right:3},Ei={left:0,top:1,bottom:2,right:3},Nl={current:3,planned:1,alleged:1,unknown:1,past:0};function me(a,n={},e=null){let t=document.createElementNS(Il,a);for(let[r,i]of Object.entries(n))i!=null&&t.setAttribute(r,i);return e&&e.append(t),t}var Ot=a=>a.predicate==="ISSUED_BOND"&&a.center_is==="subject",Ai=a=>`bonds:${a}`;function zl(a){return new Set(a.map(n=>{let e=n.bond||{};return e.code||[e.amount,e.currency,e.term_months,e.rate,n.factual_status,(e.issue_date||n.first_date||"").slice(0,4)].join("|")})).size}function ir(a,n){let e=te(a.predicate);if(e==="lead")return"left";let t=a.predicate,r=a.center_is;return e==="own"||t==="ACQUIRED"?t==="OWNS_SHARES_IN"&&r==="object"||t==="SUBSIDIARY_OF"&&r==="subject"||t==="ACQUIRED"&&r==="object"?"top":"bottom":e==="legal"&&Le(n)?"bottom":"right"}function rr(a){return Nl[Ce(a)]*1e3+(a.article_count||0)*12+Math.min(200,a.other_degree||0)}function or(a){let n=xt(a),e=Le(a);return{top:"C\u1ED5 \u0111\xF4ng & c\xF4ng ty m\u1EB9",left:n?"Ch\u1EE9c v\u1EE5":"Ban l\xE3nh \u0111\u1EA1o",bottom:e?"\u0110\xE3 x\u1EED ph\u1EA1t / kh\u1EDFi t\u1ED1":n?"S\u1EDF h\u1EEFu & \u0111\u1EA7u t\u01B0":"C\xF4ng ty con & \u0111\u1EA7u t\u01B0",right:e?"\u0110\u1ED1i t\xE1c & giao d\u1ECBch":"\u0110\u1ED1i t\xE1c \xB7 giao d\u1ECBch \xB7 ph\xE1p l\xFD"}}function Ml(a,{expanded:n={},cap:e=8,width:t=1e3,height:r=640}={}){let i=a.node,o=new Map,s=a.relations.filter(g=>Ot(g)),l=s.length>1;for(let g of a.relations){let m=l&&Ot(g)?Ai(i.node_id):g.other_id,p=o.get(m);p||(p=m===g.other_id?{id:g.other_id,name:g.other_name,type:g.other_type,degree:g.other_degree,ticker:g.other_ticker,rels:[],side:null,score:0}:{id:m,name:`${zl(s)} l\xF4 tr\xE1i phi\u1EBFu`,type:"BOND_ISSUE",degree:s.length,rels:[],side:null,score:0,group:!0},o.set(m,p)),p.rels.push(g);let v=ir(g,i.entity_type);(p.side==null||Ei[v]<Ei[p.side])&&(p.side=v),p.score=Math.max(p.score,rr(g))}for(let g of o.values())g.rels.sort((m,p)=>rr(p)-rr(m)),g.primary=g.rels.find(m=>ir(m,i.entity_type)===g.side)||g.rels[0],g.family=te(g.primary.predicate),g.families=[...new Set(g.rels.map(m=>te(m.predicate)))],g.status=Ce(g.primary);let d=t/2,c=r/2,h=Object.fromEntries(ra.map(g=>[g,[]]));for(let g of o.values())h[g.side].push(g);let u=[],f={};for(let g of ra){let m=h[g].sort((b,x)=>x.score-b.score),p=n[g]?g==="top"||g==="bottom"?22:13:e,v=m.slice(0,m.length>p?p-1:p);f[g]=m.length-v.length,f[g]>0&&v.push({id:`more:${g}`,more:!0,side:g,count:f[g],name:`+${f[g]}`}),Ol(v,g,{width:t,height:r,cx:d,cy:c}),u.push(...v)}return{center:{id:i.node_id,x:d,y:c,name:i.name,type:i.entity_type,ticker:i.ticker},nodes:u,counts:Object.fromEntries(ra.map(g=>[g,h[g].length])),width:t,height:r}}function Ol(a,n,{width:e,height:t}){let r=a.length;if(r)if(n==="top"||n==="bottom"){let i=r>11?2:1,o=Math.ceil(r/i),s=e*.13,l=e*.87;a.forEach((d,c)=>{let h=i===2?c%2:0,u=i===2?Math.floor(c/2):c,f=o>1?(l-s)/(o-1):0;d.x=o>1?s+u*f+(i===2&&h?f/2:0):e/2,d.x=Math.min(l,d.x),d.spacing=i===2?f:f||200;let g=n==="top"?i===2?112:96:t-(i===2?112:96);d.y=g+(n==="top"?-1:1)*h*52;let m=n==="top"?"above":"below",p=n==="top"?"below":"above";d.labelPos=i===2&&h===0?p:m})}else{let i=n==="left"?e*.2:e*.8,o=t*.3,s=t*.7,l=r>1?Math.min(46,(s-o)/(r-1)):0,d=t/2-l*(r-1)/2;a.forEach((c,h)=>{c.x=i,c.y=d+h*l,c.labelPos=n,c.spacing=l,c.room=(n==="left"?i:e-i)-26})}}function Bl(a,n){let{x:e,y:t}=a,r=112,i=34,o,s,l,d;if(n.side==="top"||n.side==="bottom"){let c=n.side==="top"?-1:1;o=e+Math.max(-r+16,Math.min(r-16,(n.x-e)*.3)),s=t+c*i;let h=Math.abs(n.y-s)*.55;l=[o,s+c*h],d=[n.x,n.y-c*h]}else{let c=n.side==="left"?-1:1;o=e+c*r,s=t+Math.max(-i+10,Math.min(i-10,(n.y-t)*.25));let h=Math.abs(n.x-o)*.5;l=[o+c*h,s],d=[n.x-c*h,n.y]}return`M${o.toFixed(1)},${s.toFixed(1)} C${l[0].toFixed(1)},${l[1].toFixed(1)} ${d[0].toFixed(1)},${d[1].toFixed(1)} ${n.x.toFixed(1)},${n.y.toFixed(1)}`}function $l(a){return a.more?13:6+Math.min(5,Math.log2((a.degree||1)+1))}function Wl(a,n,e){return n.more?me("circle",{r:e,class:"shape"},a):xt(n.type)?me("circle",{r:e,class:"shape"},a):Le(n.type)?me("path",{d:`M0,${-e-1} L${e+1},0 L0,${e+1} L${-e-1},0Z`,class:"shape"},a):me("rect",{x:-e,y:-e,width:2*e,height:2*e,rx:3,class:"shape"},a)}function Ul(a,n,e){let t=n.labelPos==="left"||n.labelPos==="right"?Math.min(22,Math.floor((n.room||170)/7.4)):Math.max(7,Math.floor((n.spacing||120)/7.8)),r=n.more?`+${n.count} kh\xE1c`:ve(n.name,t),i=0,o=0,s="middle";switch(n.labelPos){case"left":i=-e-8,o=4,s="end";break;case"right":i=e+8,o=4,s="start";break;case"above":o=-e-8;break;default:o=e+15}n.more&&(i=0,o=4,s="middle");let l=me("text",{x:i,y:o,"text-anchor":s,class:"label"},a);if(l.textContent=n.more?`+${n.count}`:r,!n.more&&(n.labelPos==="left"||n.labelPos==="right")&&(n.spacing||99)>=30){let d=me("text",{x:i,y:o+13,"text-anchor":s,class:"sub"},a);d.textContent=ve(Zt(n.primary)+(n.status==="past"?" \xB7 \u0111\xE3 th\xF4i":""),26)}return l}function Si(a,n,e){let t=String(a||"").split(/\s+/),r=[],i="";for(let o of t)i&&(i+" "+o).length>n?(r.push(i),i=o):i=i?`${i} ${o}`:o;return i&&r.push(i),r.length<=e?r:[...r.slice(0,e-1),ve(r.slice(e-1).join(" "),n)]}var Jt=class{constructor(n,{onOpen:e,onSelect:t,cap:r=8,showSideLabels:i=!0,width:o=1e3,height:s=640}={}){this.container=n,this.onOpen=e,this.onSelect=t,this.cap=r,this.height=s,this.width=o,this.showSideLabels=i,this.expanded={},this.positions=new Map,this.root=me("svg",{viewBox:`0 0 ${o} ${s}`,role:"img"}),n.append(this.root),this.layer=null,this.selected=null,this.focusFam=null}render(n,{reset:e=!0}={}){e&&this.data?.node?.node_id!==n.node.node_id&&(this.expanded={}),this.data=n;let t=Ml(n,{expanded:this.expanded,cap:this.cap,width:this.width,height:this.height});this.lay=t,this.root.setAttribute("aria-label",`S\u01A1 \u0111\u1ED3 quan h\u1EC7 c\u1EE7a ${n.node.name}: ${n.relations.length} quan h\u1EC7`);let r=!$e(),i=this.positions,o=this.layer,s=r&&o&&i.size>0,l=me("g",{class:"dg-layer"}),d=me("g",{class:"dg-edges"},l),c=me("g",{class:"dg-nodes"},l);this.showSideLabels&&this.drawSideLabels(l,t,n.node.entity_type),this.root.append(l),this.layer=l,this.nodeEls=new Map,this.edgeEls=new Map;let h=[],u=new Set;t.nodes.forEach((T,A)=>{if(T.more)return;let S=T.family,k=me("path",{d:Bl(t.center,T),class:`dg-edge fam-${S} ${T.status==="past"?"past":""} ${["planned","alleged","unknown"].includes(T.status)?"planned":""}`},d),w=me("path",{d:k.getAttribute("d"),class:"dg-hit"},d);if(w.addEventListener("click",()=>this.select(T.id)),w.addEventListener("mouseenter",R=>this.hover(T,R)),w.addEventListener("mousemove",R=>this.moveTip(T,R)),w.addEventListener("mouseleave",()=>this.unhover()),this.edgeEls.set(T.id,k),r){let R=k.getTotalLength(),C=(s?420:160)+Gl[T.side]*110+A%14*32;k.style.strokeDasharray=`${R} ${R}`,k.style.strokeDashoffset=`${R}`;let L=k.animate([{strokeDashoffset:R},{strokeDashoffset:0}],{duration:460,delay:C,easing:"cubic-bezier(.3,.6,.2,1)",fill:"forwards"});L.onfinish=()=>{k.style.strokeDasharray="",k.style.strokeDashoffset="",L.cancel()},T.revealAt=C+300,h.push(L)}});for(let T of t.nodes){let A=me("g",{class:`dg-node fam-${T.family||"lead"} ${T.more?"more":""}`},c);A.style.transform=`translate(${T.x}px, ${T.y}px)`;let S=me("g",{},A);S.style.transformOrigin="0px 0px";let k=$l(T);Wl(S,T,k);let w=Ul(S,T,k);if(!T.more)for(let C of S.querySelectorAll("text"))this.fit(C,T.x);if(A.setAttribute("tabindex","0"),A.setAttribute("role","button"),A.setAttribute("aria-label",T.more?`Hi\u1EC7n th\xEAm ${T.count} th\u1EF1c th\u1EC3`:`${T.name}: ${T.rels.map(C=>Zt(C)).join(", ")}`),A.addEventListener("click",()=>T.more?this.expand(T.side):this.select(T.id,!0)),A.addEventListener("dblclick",()=>!T.more&&this.onOpen?.(T.id)),A.addEventListener("keydown",C=>{C.key==="Enter"&&(T.more?this.expand(T.side):this.onOpen?.(T.id)),C.key===" "&&(C.preventDefault(),T.more||this.select(T.id))}),T.more||(A.addEventListener("mouseenter",C=>{this.hover(T,C),we(T.id)}),A.addEventListener("mousemove",C=>this.moveTip(T,C)),A.addEventListener("mouseleave",()=>{this.unhover(),vi(T.id)})),this.nodeEls.set(T.id,A),!r)continue;let R=i.get(T.id);if(s&&R)u.add(T.id),h.push(A.animate([{transform:`translate(${R.x}px, ${R.y}px)`},{transform:`translate(${T.x}px, ${T.y}px)`}],{duration:560,easing:"cubic-bezier(.4,0,.2,1)"})),w.animate([{opacity:0},{opacity:1}],{duration:260,delay:420,fill:"backwards"});else{let C=T.revealAt??(s?760:520);h.push(S.animate([{transform:"scale(.2)",opacity:0},{transform:"scale(1)",opacity:1}],{duration:280,delay:C,easing:"cubic-bezier(.3,1.4,.5,1)",fill:"backwards"})),w.animate([{opacity:0},{opacity:1}],{duration:240,delay:C+140,fill:"backwards"})}}let f=t.center,g=me("g",{class:"dg-center"},c);g.style.transform=`translate(${f.x}px, ${f.y}px)`;let m=me("g",{},g);m.style.transformOrigin="0px 0px",me("rect",{x:-112,y:-34,width:224,height:68,rx:12},m);let p=Si(f.name,24,2).length>1?9:0,v=Si(f.name,24,2),b=(f.ticker?-2:5)-(v.length-1)*9;v.forEach((T,A)=>{let S=me("text",{x:0,y:b+A*18,"text-anchor":"middle"},m);S.textContent=T});let x=me("text",{x:0,y:17+p,"text-anchor":"middle",class:"sub"},m);if(x.textContent=f.ticker?`M\xE3 CK ${f.ticker} \xB7 ${Oe[f.type]||""}`:"",r){let T=i.get(f.id);s&&T?(h.push(g.animate([{transform:`translate(${T.x}px, ${T.y}px)`},{transform:`translate(${f.x}px, ${f.y}px)`}],{duration:560,easing:"cubic-bezier(.4,0,.2,1)"})),m.animate([{transform:"scale(.35)",opacity:.4},{transform:"scale(1)",opacity:1}],{duration:560,easing:"cubic-bezier(.4,0,.2,1)"})):m.animate([{transform:"scale(.86)",opacity:0},{transform:"scale(1)",opacity:1}],{duration:320,easing:"cubic-bezier(.3,1.3,.5,1)",fill:"backwards"})}if(o)if(r){for(let T of o.querySelectorAll(".dg-node, .dg-center"))T.dataset.id&&(u.has(T.dataset.id)||T.dataset.id===f.id)&&(T.style.opacity="0");o.style.pointerEvents="none",o.animate([{opacity:1},{opacity:0}],{duration:240,easing:"ease-out",fill:"forwards"}).onfinish=()=>o.remove()}else o.remove();for(let[T,A]of this.nodeEls)A.dataset.id=T;g.dataset.id=f.id,this.positions=new Map([[f.id,{x:f.x,y:f.y}],...t.nodes.filter(T=>!T.more).map(T=>[T.id,{x:T.x,y:T.y}])]);let _=[f.y-50,f.y+50,...t.nodes.map(T=>T.y)],y=t.counts.top?0:Math.max(0,Math.min(..._)-60),E=t.counts.bottom?this.height:Math.min(this.height,Math.max(..._)+60);return this.frameTo(y,E-y,s),this.focusFam&&this.focusFamily(this.focusFam),this.selected&&this.nodeEls.has(this.selected)?this.markSelected(this.selected):this.selected=null,t}frameTo(n,e,t){cancelAnimationFrame(this.frameAnim);let r=this.box||{y:n,h:e};this.box={y:n,h:e};let i=(l,d)=>this.root.setAttribute("viewBox",`0 ${l.toFixed(1)} ${this.width} ${d.toFixed(1)}`);if(!t||r.y===n&&r.h===e){i(n,e);return}let o=performance.now(),s=l=>{let d=Math.min(1,(l-o)/520),c=d<.5?2*d*d:1-Math.pow(-2*d+2,2)/2;i(r.y+(n-r.y)*c,r.h+(e-r.h)*c),d<1&&(this.frameAnim=requestAnimationFrame(s))};this.frameAnim=requestAnimationFrame(s)}fit(n,e){let t=this.showSideLabels?30:6,r=()=>{let o=n.getBBox();return e+o.x>=t&&e+o.x+o.width<=this.width-t},i=n.textContent;if(!(!i||r()))for(;i.length>4&&!r();)i=i.replace(/…$/,"").slice(0,-1).trimEnd()+"\u2026",n.textContent=i}drawSideLabels(n,e,t){let r=or(t),i=this.width,o=e.center.y,s={top:[i/2,22,0],bottom:[i/2,this.height-10,0],left:[14,o,-90],right:[i-14,o,90]};for(let l of ra){if(!e.counts[l])continue;let[d,c,h]=s[l],u=me("text",{x:d,y:c,"text-anchor":"middle",class:"dg-side-label",transform:h?`rotate(${h} ${d} ${c})`:null},n);u.textContent=`${r[l]} \xB7 ${e.counts[l]}`}}expand(n){this.expanded={...this.expanded,[n]:!0},this.render(this.data,{reset:!1})}hover(n,e){this.layer.classList.add("focusing"),this.nodeEls.get(n.id)?.classList.add("on","hot"),this.edgeEls.get(n.id)?.classList.add("on"),this.moveTip(n,e)}moveTip(n,e){let t=n.rels.slice(0,5).map(o=>`<li>${G(Zt(o))} <span style="opacity:.7">\xB7 ${G(ct(o))}</span></li>`).join(""),r=n.rels.length>5?`<li>\u2026 v\xE0 ${n.rels.length-5} quan h\u1EC7 kh\xE1c</li>`:"",i=n.rels.reduce((o,s)=>o+(s.article_count||0),0);aa(`<b>${G(n.name)}</b>${n.ticker?` <span style="opacity:.7">\xB7 ${G(n.ticker)}</span>`:""}
      <ul>${t}${r}</ul><div class="tip-sub">${i} b\xE0i b\xE1o \xB7 b\u1EA5m \u0111\u1EC3 xem b\u1EB1ng ch\u1EE9ng, b\u1EA5m \u0111\xFAp \u0111\u1EC3 m\u1EDF h\u1ED3 s\u01A1</div>`,e.clientX,e.clientY)}unhover(){if(Et(),!!this.layer){for(let n of this.layer.querySelectorAll(".on, .hot"))n.classList.remove("on","hot");this.focusFam?this.focusFamily(this.focusFam):this.layer.classList.remove("focusing"),this.selected&&this.markSelected(this.selected)}}focusFamily(n){if(this.focusFam=n,!!this.layer){for(let e of this.layer.querySelectorAll(".on"))e.classList.remove("on");if(!n){this.layer.classList.remove("focusing");return}this.layer.classList.add("focusing");for(let e of this.lay.nodes)e.more||!e.families.includes(n)||(this.nodeEls.get(e.id)?.classList.add("on"),this.edgeEls.get(e.id)?.classList.add("on"))}}select(n,e=!1){this.markSelected(n);let t=this.lay.nodes.find(r=>r.id===n);t&&this.onSelect?.(t,{fromNode:e})}markSelected(n){this.selected=n;for(let e of this.root.querySelectorAll(".dg-edge.selected"))e.classList.remove("selected");this.edgeEls?.get(n)?.classList.add("selected")}reveal(n){if(this.lay.nodes.find(o=>o.id===n)){this.markSelected(n);return}let t=this.data.relations.find(o=>o.other_id===n);if(!t)return;let r=Ot(t)&&this.lay.nodes.find(o=>o.id===Ai(this.data.node.node_id));if(r){this.markSelected(r.id);return}let i=ir(t,this.data.node.entity_type);this.expanded={...this.expanded,[i]:!0},this.render(this.data,{reset:!1}),this.markSelected(n)}};var ia=a=>`<svg class="fact-icon" viewBox="0 0 24 24" aria-hidden="true">${a}</svg>`,oa={org:ia('<path d="M4 21V5l8-3 8 3v16"/><path d="M9 21v-5h6v5M8 8h2M14 8h2M8 12h2M14 12h2"/>'),person:ia('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),link:ia('<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="8" r="2.5"/><circle cx="10" cy="18" r="2.5"/><path d="M8.3 7l7.3.7M7 8.3l2.2 7.4M16.6 10l-5 6"/>'),paper:ia('<path d="M5 3h11l3 3v15H5z"/><path d="M8 9h8M8 13h8M8 17h5"/>')};function Hl(a){if($e()||!("IntersectionObserver"in window))return;let n=[...a.querySelectorAll(".facts .num[data-count]")],e=new IntersectionObserver(r=>{if(!r.some(s=>s.isIntersecting))return;e.disconnect();let i=performance.now(),o=s=>{let l=Math.min(1,(s-i)/1100),d=1-(1-l)**3;for(let c of n)c.textContent=Z(Math.round(Number(c.dataset.count)*d));l<1&&a.isConnected&&requestAnimationFrame(o)};requestAnimationFrame(o)},{threshold:.4}),t=a.querySelector(".facts");t&&e.observe(t)}var ql=["org:vingroup","org:masan","org:a-chau","org:fpt","org:quan-doi","org:hoa-phat"];function jl(a){let n=a.map(e=>`<a class="tape-item" href="${ce(e.link_id)}" title="${G(Be(e.publisher))}">
      <span class="tape-tag fam-${te(e.predicate)}">${G(e.category)}</span><time>${G(Se(e.date))}</time>
      <span>${G(e.headline)}</span></a>`).join("");return n?`<div class="tape" aria-label="Tin doanh nghi\u1EC7p m\u1EDBi">
    <div class="tape-label"><span class="live"></span>TIN DOANH NGHI\u1EC6P</div>
    <div class="tape-track">${n}<span aria-hidden="true" style="display:contents">${n}</span></div></div>`:""}function Vl(a){return`<a class="card entity-card fade-in" href="${ce(a.node_id)}" data-id="${G(a.node_id)}">
    <div class="top">${Je(a.entity_type)}<div class="name">${G(a.name)}</div></div>
    <div class="headline">${G(ar(a))}</div>
    <div class="foot"><span>${a.ticker?`<span class="ticker">${G(a.ticker)}</span>`:G(Oe[a.entity_type]||"")}</span>
      <span>${Z(a.degree)} quan h\u1EC7</span></div></a>`}function Xl(){return le(`<div>
    <div class="tape"></div>
    <div class="container"><div class="hero"><div><div class="skel title"></div><div class="skel line" style="width:80%"></div>
      <div class="skel line" style="width:60%"></div><div class="skel" style="height:54px;margin-top:24px;border-radius:12px"></div></div>
      <div class="card" style="height:420px"><div class="skel block" style="height:100%"></div></div></div></div></div>`)}async function wi(a){let n=le('<div class="page-home"></div>');a.append(n);let e=Xl();n.append(e),Tt();let t;try{t=await Te.home()}catch(y){return We(),e.replaceWith(Qt(y.message,()=>{n.remove(),wi(a)})),{}}if(We(),!n.isConnected)return{};let r=t.totals,i=t.groups,o=Object.fromEntries(i.map(y=>[y.key,y.items])),s=[...(o.corporates||[]).slice(0,3),...(o.banks||[]).slice(0,2)].filter(y=>y.ticker).slice(0,5),l=(r.first_date||"").slice(0,4),d=(r.last_date||"").slice(0,4);n.innerHTML=`
    ${jl(t.events)}
    <div class="container">
      <section class="hero">
        <div class="fade-in">
          <div class="eyebrow">Tra c\u1EE9u quan h\u1EC7 doanh nghi\u1EC7p</div>
          <h1 style="margin-top:8px">Ai \u0111i\u1EC1u h\xE0nh, ai s\u1EDF h\u1EEFu,<br><em>ai giao d\u1ECBch v\u1EDBi ai.</em></h1>
          <p class="lede">B\u1EA3n \u0111\u1ED3 l\xE3nh \u0111\u1EA1o, s\u1EDF h\u1EEFu v\u1ED1n, giao d\u1ECBch v\xE0 ph\xE1p l\xFD c\u1EE7a doanh nghi\u1EC7p Vi\u1EC7t Nam, d\u1EF1ng t\u1EEB
            ${Z(r.articles)} b\xE0i b\xE1o t\xE0i ch\xEDnh. M\u1ED7i quan h\u1EC7 d\u1EABn v\u1EC1 \u0111\xFAng c\xE2u trong b\xE0i b\xE1o g\u1ED1c.</p>
          <div id="hero-search"></div>
          <div class="quick"><span>Th\u1EED:</span>${s.map(y=>`<a class="chip" href="${ce(y.node_id)}" data-id="${G(y.node_id)}">
            <b class="num">${G(y.ticker)}</b>${y.name.toUpperCase()!==y.ticker&&y.name.length<=18?` ${G(y.name)}`:""}</a>`).join("")}</div>
        </div>
        <figure class="card hero-figure" style="margin:0">
          <div class="figure-cap"><span>S\u01A1 \u0111\u1ED3 c\u01A1 c\u1EA5u: <b id="hero-name">\u2026</b></span><a id="hero-open" href="#/">M\u1EDF h\u1ED3 s\u01A1 \u2192</a></div>
          <div class="diagram" id="hero-diagram"></div>
        </figure>
      </section>
      <div class="facts">
        <div class="fact fam-own">${oa.org}<div><b class="num" data-count="${r.companies}">${Z(r.companies)}</b>
          <span>doanh nghi\u1EC7p, ng\xE2n h\xE0ng v\xE0 c\u01A1 quan</span></div></div>
        <div class="fact fam-lead">${oa.person}<div><b class="num" data-count="${r.people}">${Z(r.people)}</b>
          <span>c\xE1 nh\xE2n gi\u1EEF ch\u1EE9c v\u1EE5 ho\u1EB7c s\u1EDF h\u1EEFu v\u1ED1n</span></div></div>
        <div class="fact fam-partner">${oa.link}<div><b class="num" data-count="${r.relations}">${Z(r.relations)}</b>
          <span>quan h\u1EC7, m\u1ED7i quan h\u1EC7 k\xE8m c\xE2u tr\xEDch d\u1EABn</span></div></div>
        <div class="fact fam-deal">${oa.paper}<div><b class="num">${l}\u2013${d}</b>
          <span>${Z(r.articles)} b\xE0i t\u1EEB ${r.publishers.filter(y=>y.articles>10).map(y=>Be(y.publisher)).join(" v\xE0 ")}</span></div></div>
      </div>
    </div>
    <section class="section"><div class="container">
      <div class="section-head"><div><h2>Danh b\u1EA1 theo l\u0129nh v\u1EF1c</h2>
        <p>Nh\u1EEFng th\u1EF1c th\u1EC3 c\xF3 nhi\u1EC1u quan h\u1EC7 nh\u1EA5t trong t\u1EEBng nh\xF3m. D\xF2ng m\xF4 t\u1EA3 l\xE0 quan h\u1EC7 \u0111\u01B0\u1EE3c nhi\u1EC1u b\xE0i b\xE1o nh\u1EAFc nh\u1EA5t.</p></div></div>
      <div class="tabs" role="tablist">${i.map((y,E)=>`<button class="tab" role="tab" aria-selected="${E===0}" data-key="${y.key}">${G(y.title)}</button>`).join("")}</div>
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
          <div style="display:flex;flex-direction:column;gap:6px;font-size:14px">${Object.entries(rt).map(([y,E])=>`<span><span class="dot fam fam-${y}" style="margin-right:8px"></span>${E.label}</span>`).join("")}</div></div>
        <div class="card" style="padding:16px"><h3 style="font-size:15px;margin-bottom:8px">Tr\u1EA1ng th\xE1i</h3>
          <p class="small" style="display:flex;flex-direction:column;gap:7px">
            <span><span class="badge current">\u0110\u01B0\u01A1ng nhi\u1EC7m</span> b\xE0i b\xE1o m\u1EDBi nh\u1EA5t v\u1EABn n\xF3i \u0111ang gi\u1EEF.</span>
            <span><span class="badge past">\u0110\xE3 th\xF4i</span> b\xE0i b\xE1o n\xF3i \u0111\xE3 r\u1EDDi, ho\u1EB7c \u0111\xE3 c\xF3 ng\u01B0\u1EDDi \u0111\u01B0\u1EE3c b\u1EA7u thay.</span>
            <span><span class="badge planned">D\u1EF1 ki\u1EBFn</span> k\u1EBF ho\u1EA1ch, ch\u01B0a x\xE1c nh\u1EADn \u0111\xE3 x\u1EA3y ra.</span></p></div>
        <div class="card" style="padding:16px"><h3 style="font-size:15px;margin-bottom:8px">L\u01B0u \xFD</h3>
          <p class="small" style="color:var(--ink-2)">D\u1EEF li\u1EC7u l\xE0 nh\u1EEFng g\xEC b\xE1o ch\xED \u0111\u01B0a tin v\xE0 h\u1EC7 th\u1ED1ng tr\xEDch xu\u1EA5t \u0111\u01B0\u1EE3c; c\xF3 th\u1EC3 thi\u1EBFu
            ho\u1EB7c l\u1EABn t\xEAn tr\xF9ng. B\u1ECB kh\u1EDFi t\u1ED1, b\u1ECB x\u1EED ph\u1EA1t kh\xF4ng \u0111\u1ED3ng ngh\u0129a v\u1EDBi b\u1ECB k\u1EBFt t\u1ED9i. Lu\xF4n \u0111\u1ECDc c\xE2u tr\xEDch d\u1EABn g\u1ED1c.</p></div>
      </div>
    </div></section>`,W("#hero-search",n).append(Mt({big:!0,placeholder:"T\xEAn c\xF4ng ty, ng\u01B0\u1EDDi ho\u1EB7c m\xE3 c\u1ED5 phi\u1EBFu (VD: HPG, Vingroup)"}));let c=W("#dir-grid",n),h=y=>{let E=i.find(T=>T.key===y);c.innerHTML=E.items.map(Vl).join(""),de(".tab",n).forEach(T=>T.setAttribute("aria-selected",String(T.dataset.key===y)))};de(".tab",n).forEach(y=>y.addEventListener("click",()=>h(y.dataset.key))),h(i[0].key),n.addEventListener("mouseover",y=>{let E=y.target.closest("[data-id]");E&&we(E.dataset.id)});let u={a:null,b:null},f=W("#pair-go",n);for(let y of["a","b"]){let E=W(`#pair-${y}`,n),T=()=>{if(E.replaceChildren(),u[y]){let A=le(`<div class="picked">${Je(u[y].entity_type)}<span class="name">${G(u[y].name)}</span>
          <button aria-label="B\u1ECF ch\u1ECDn">\xD7</button></div>`);W("button",A).addEventListener("click",()=>{u[y]=null,T()}),E.append(A)}else E.append(Mt({placeholder:"G\xF5 t\xEAn ho\u1EB7c m\xE3\u2026",onPick:A=>{u[y]=A,T()}}));f.disabled=!(u.a&&u.b)};T()}f.addEventListener("click",()=>{location.hash=`#/quan-he?a=${encodeURIComponent(u.a.node_id)}&b=${encodeURIComponent(u.b.node_id)}`}),Hl(n);let g=W("#hero-diagram",n),m=new Jt(g,{cap:4,showSideLabels:!1,width:620,height:470,onOpen:y=>{location.hash=ce(y)},onSelect:y=>{location.hash=ce(y.id)}}),p=[...ql],v=0,b=null,x=!1;async function _(){if(x||!n.isConnected)return;let y=p[v%p.length];v+=1;try{let E=await Te.entity(y);if(x||!n.isConnected)return;m.render(E),W("#hero-name",n).textContent=E.node.name,W("#hero-open",n).href=ce(y)}catch{if(p.splice(p.indexOf(y),1),!p.length)return}b=setTimeout(_,7e3)}return g.addEventListener("mouseenter",()=>clearTimeout(b)),g.addEventListener("mouseleave",()=>{clearTimeout(b),b=setTimeout(_,4e3)}),_(),{unmount(){x=!0,clearTimeout(b)}}}var ur={};Rn(ur,{mount:()=>id,sideTitles:()=>or});var Yl={current:"current",past:"past",planned:"planned",alleged:"alleged",unknown:"past"},Ri=a=>a.charAt(0).toLowerCase()+a.slice(1),en=(a,n)=>`<a href="${ce(a)}" data-id="${G(a)}">${G(n)}</a>`;function ki(a){let n=Se(a.first_date),e=Se(a.last_date);return!n&&!e?"\u2013":n===e?n:`${n} \u2013 ${e}`}function dr(a){let n=Ce(a),e=`<span class="badge ${Yl[n]}">${G(ct(a))}</span>`;return a.successor&&(e+=`<div class="small muted" style="margin-top:4px">Ng\u01B0\u1EDDi \u0111\u01B0\u1EE3c b\u1EA7u/b\u1ED5 nhi\u1EC7m thay: ${en(a.successor.node_id,a.successor.name)}</div>`),e}function Kl(a){return a==="VERIFIED"?'<span class="badge verified" title="Kh\u1EDBp v\u1EDBi danh m\u1EE5c doanh nghi\u1EC7p ni\xEAm y\u1EBFt">\u0110\xE3 x\xE1c minh danh t\xEDnh</span>':a==="ARTICLE_GROUNDED"?'<span class="badge grounded" title="Danh t\xEDnh d\u1EF1a tr\xEAn c\xE1ch b\xE0i b\xE1o n\xEAu t\xEAn \u0111\u1EA7y \u0111\u1EE7">Danh t\xEDnh theo b\xE0i b\xE1o</span>':'<span class="badge past" title="Ch\u01B0a \u0111\u1EE7 c\u0103n c\u1EE9 \u0111\u1ECBnh danh">Danh t\xEDnh t\u1EA1m</span>'}function Zl(a,n){let e=G(a);for(let t of n.filter(r=>r&&r.length>2)){let r=G(t).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");e=e.replace(new RegExp(r,"gi"),i=>`<b>${i}</b>`)}return e}function cr(a,n,e){return`<blockquote class="quote fam-${te(n.predicate)}"><p>${Zl(a.evidence_text,[n.other_name,e])}</p>
    <footer><span>${G(Be(a.publisher))}</span>${a.date?`<span>${G(Se(a.date))}</span>`:""}
    <a href="${G(a.source_url)}" target="_blank" rel="noopener">\u0110\u1ECDc b\xE0i g\u1ED1c \u2197</a></footer></blockquote>`}function kn(a,n=3){let e=a.slice(0,n).map(r=>en(r.other_id,r.other_name)),t=a.length>n?` v\xE0 ${a.length-n} ng\u01B0\u1EDDi/b\xEAn kh\xE1c`:"";return e.join(", ")+t}function Ql(a){let n=a.node,e=a.relations,t=(s,l)=>e.filter(d=>d.predicate===s&&d.center_is===l&&Ce(d)==="current").sort((d,c)=>(c.last_date||"").localeCompare(d.last_date||"")||c.article_count-d.article_count),r=[];if(xt(n.entity_type)){let s=e.filter(h=>te(h.predicate)==="lead"&&h.center_is==="subject"),l=s.filter(h=>Ce(h)==="current"),d=s.filter(h=>Ce(h)==="past");l.length&&r.push(`Theo b\xE1o ch\xED, ${G(n.name)} hi\u1EC7n l\xE0 ${l.slice(0,3).map(h=>`${G(Ri(Ie[h.predicate].role))} ${en(h.other_id,h.other_name)}`).join("; ")}${l.length>3?`; v\xE0 ${l.length-3} v\u1ECB tr\xED kh\xE1c`:""}.`),d.length&&r.push(`T\u1EEBng gi\u1EEF: ${d.slice(0,3).map(h=>`${G(Ri(Ie[h.predicate].role))} ${en(h.other_id,h.other_name)}`).join("; ")}.`);let c=e.filter(h=>h.predicate==="OWNS_SHARES_IN"&&h.center_is==="subject");c.length&&r.push(`S\u1EDF h\u1EEFu c\u1ED5 ph\u1EA7n t\u1EA1i ${kn(c)}.`)}else if(Le(n.entity_type)){let s=a.predicate_counts||{},l=s.SANCTIONED_BY||0,d=s.PROSECUTED_BY||0,c=[l&&`x\u1EED ph\u1EA1t ${Z(l)} doanh nghi\u1EC7p ho\u1EB7c c\xE1 nh\xE2n`,d&&`kh\u1EDFi t\u1ED1/truy t\u1ED1 ${Z(d)} tr\u01B0\u1EDDng h\u1EE3p`].filter(Boolean);r.push(c.length?`Theo b\xE1o ch\xED, ${G(n.name)} \u0111\xE3 ${c.join(" v\xE0 ")}.`:`${G(n.name)} c\xF3 ${Z(a.total)} quan h\u1EC7 trong \u0111\u1ED3 th\u1ECB.`)}else{let s=t("CHAIR_OF","object"),l=t("CEO_OF","object");s.length&&r.push(`Ch\u1EE7 t\u1ECBch theo b\xE0i b\xE1o g\u1EA7n nh\u1EA5t: ${kn(s,2)}.`),l.length&&r.push(`T\u1ED5ng gi\xE1m \u0111\u1ED1c: ${kn(l,2)}.`),s.length>1&&r.push('<span class="muted">C\xF3 nhi\u1EC1u h\u01A1n m\u1ED9t ch\u1EE7 t\u1ECBch \u0111\u01B0\u1EE3c ghi nh\u1EADn l\xE0 \u0111\u01B0\u01A1ng nhi\u1EC7m; c\xF3 th\u1EC3 do b\xE0i b\xE1o thu\u1ED9c c\xE1c th\u1EDDi \u0111i\u1EC3m kh\xE1c nhau ho\u1EB7c nh\u1EA7m c\xF4ng ty c\xF9ng t\xEAn.</span>');let d=e.filter(u=>u.predicate==="SUBSIDIARY_OF"&&u.center_is==="subject"),c=e.filter(u=>u.predicate==="OWNS_SHARES_IN"&&u.center_is==="object").sort((u,f)=>f.article_count-u.article_count);d.length&&r.push(`L\xE0 c\xF4ng ty con c\u1EE7a ${kn(d,2)}.`),c.length&&r.push(`C\u1ED5 \u0111\xF4ng \u0111\u01B0\u1EE3c nh\u1EAFc: ${kn(c)}.`);let h=e.filter(u=>u.predicate==="SUBSIDIARY_OF"&&u.center_is==="object"||u.predicate==="OWNS_SHARES_IN"&&u.center_is==="subject");h.length&&r.push(`N\u1EAFm v\u1ED1n ho\u1EB7c l\xE0 c\xF4ng ty m\u1EB9 c\u1EE7a ${Z(new Set(h.map(u=>u.other_id)).size)} doanh nghi\u1EC7p.`)}let i=Pi(e);if(i.length){let s=i.filter(h=>h.rels[0].factual_status!=="PLANNED"),l=i.length-s.length,d=s.map(h=>h.bond).filter(h=>h&&h.currency==="VND"&&h.amount!=null),c=d.reduce((h,u)=>h+u.amount,0);r.push(`B\xE1o ch\xED ghi nh\u1EADn ${Z(s.length)} l\xF4 tr\xE1i phi\u1EBFu \u0111\xE3 ph\xE1t h\xE0nh${d.length?` (${d.length} l\xF4 c\xF3 quy m\xF4, t\u1ED5ng ${Cn({amount:c,currency:"VND"})})`:""}${l?` v\xE0 ${Z(l)} k\u1EBF ho\u1EA1ch ph\xE1t h\xE0nh`:""}; xem m\u1EE5c Tr\xE1i phi\u1EBFu.`)}n.entity_type==="BOND_ISSUE"&&n.bond&&r.unshift(Jl(n.bond));let o=Le(n.entity_type)?0:Fi(a,"legal");return o&&r.push(`C\xF3 ${Z(o)} quan h\u1EC7 ph\xE1p l\xFD (x\u1EED ph\u1EA1t, kh\u1EDFi t\u1ED1/truy t\u1ED1) \u0111\u01B0\u1EE3c b\xE1o ch\xED nh\u1EAFc; xem m\u1EE5c Ph\xE1p l\xFD.`),r.length||r.push(`${G(n.name)} c\xF3 ${Z(a.total)} quan h\u1EC7 trong \u0111\u1ED3 th\u1ECB.`),r.map(s=>`<p>${s}</p>`).join("")}function Jl(a){return`<dl class="bond-facts">${[["M\xE3 tr\xE1i phi\u1EBFu",a.code],["Quy m\xF4",a.amount!=null&&Cn(a)],["M\u1EC7nh gi\xE1",a.face_value!=null&&Cn({amount:a.face_value,currency:a.currency})],["K\u1EF3 h\u1EA1n",a.term_months&&tr(a)],["L\xE3i su\u1EA5t",a.rate!=null&&nr(a)],["Ng\xE0y ph\xE1t h\xE0nh",a.issue_date&&Se(a.issue_date)],["Ng\xE0y \u0111\xE1o h\u1EA1n",a.maturity_date&&Se(a.maturity_date)],["H\xECnh th\u1EE9c",a.kinds.length&&a.kinds.join(", ")],["Tr\u1EA1ng th\xE1i",a.status==="PLANNED"?"K\u1EBF ho\u1EA1ch ph\xE1t h\xE0nh":"\u0110\xE3 ph\xE1t h\xE0nh"]].filter(([,e])=>e).map(([e,t])=>`<dt>${G(e)}</dt><dd>${G(String(t))}</dd>`).join("")}</dl>`}function ed(a){let n=a.node,e=xt(n.entity_type),t=Le(n.entity_type),r=Object.fromEntries(yt.map(o=>[o,[]]));for(let o of a.relations)Ot(o)||r[te(o.predicate)].push(o);let i={lead:e?"Ch\u1EE9c v\u1EE5":"Ban l\xE3nh \u0111\u1EA1o",own:e?"S\u1EDF h\u1EEFu & \u0111\u1EA7u t\u01B0":"C\u01A1 c\u1EA5u s\u1EDF h\u1EEFu",deal:"Giao d\u1ECBch: mua l\u1EA1i, cho vay, tr\xE1i phi\u1EBFu",partner:"\u0110\u1ED1i t\xE1c & li\xEAn doanh",legal:t?"X\u1EED ph\u1EA1t / kh\u1EDFi t\u1ED1 do c\u01A1 quan n\xE0y th\u1EF1c hi\u1EC7n":"Ph\xE1p l\xFD"};return yt.filter(o=>r[o].length).map(o=>({fam:o,title:i[o],rels:r[o]}))}function lr(a){let n={current:0,planned:1,alleged:1,unknown:2,past:3};return[...a].sort((e,t)=>n[Ce(e)]-n[Ce(t)]||t.article_count-e.article_count||(t.last_date||"").localeCompare(e.last_date||""))}function td(a,n){let e=lr(a.rels).map(r=>`
    <tr class="row" data-uid="${G(r.edge_uid)}" data-other="${G(r.other_id)}" tabindex="0">
      <td><span class="caret">\u25B8</span></td>
      <td><div style="display:flex;gap:8px;align-items:center">${Je(r.other_type)}<div>
        <a class="who" href="${ce(r.other_id)}" data-id="${G(r.other_id)}">${G(r.other_name)}</a>
        ${r.other_ticker?` <span class="ticker">${G(r.other_ticker)}</span>`:""}</div></div></td>
      <td>${G(Zt(r))}</td>
      <td>${dr(r)}</td>
      <td class="num">${G(ki(r))}</td>
      <td class="n num">${Z(r.article_count)}</td>
    </tr>
    <tr class="quotes" data-for="${G(r.edge_uid)}" hidden><td colspan="6">${r.evidence.map(i=>cr(i,r,n)).join("")||'<p class="muted small">Kh\xF4ng c\xF3 c\xE2u tr\xEDch d\u1EABn.</p>'}</td></tr>`).join(""),t=a.fam==="legal"?'<div class="note" style="margin:0 18px 10px">B\u1ECB kh\u1EDFi t\u1ED1, truy t\u1ED1 hay x\u1EED ph\u1EA1t h\xE0nh ch\xEDnh kh\xF4ng \u0111\u1ED3ng ngh\u0129a v\u1EDBi b\u1ECB k\u1EBFt t\u1ED9i. B\u1EA3ng ch\u1EC9 ghi l\u1EA1i nh\u1EEFng g\xEC b\xE1o ch\xED \u0111\u01B0a tin t\u1EA1i th\u1EDDi \u0111i\u1EC3m \u0111\xF3.</div>':"";return`<section class="card fade-in" id="sec-${a.fam}">
    <div class="card-head"><h2><span class="dot fam fam-${a.fam}"></span>${G(a.title)}</h2>
      <span class="muted">${Z(a.rels.length)} quan h\u1EC7</span></div>${t}
    <div class="table-wrap"><table class="data"><thead><tr><th style="width:26px"></th><th>B\xEAn li\xEAn quan</th><th>Vai tr\xF2</th>
      <th>Tr\u1EA1ng th\xE1i</th><th>Th\u1EDDi gian theo b\xE0i b\xE1o</th><th class="n">S\u1ED1 b\xE0i</th></tr></thead><tbody>${e}</tbody></table></div>
  </section>`}function Pi(a){let n=[],e=new Map;for(let t of a.filter(Ot)){let r=t.bond||{kinds:[]};if(r.code){n.push({rels:[t],bond:r});continue}let i=[r.amount,r.currency,r.term_months,r.rate,t.factual_status,(r.issue_date||t.first_date||"").slice(0,4)].join("|"),o=e.get(i);o||(o={rels:[],bond:r},e.set(i,o),n.push(o)),o.rels.push(t)}for(let t of n)t.first=t.rels.map(r=>r.first_date).filter(Boolean).sort()[0]||"",t.articles=t.rels.reduce((r,i)=>r+i.article_count,0);return n.sort((t,r)=>(r.bond.issue_date||r.first).localeCompare(t.bond.issue_date||t.first))}function nd(a){let n=Pi(a.relations);if(!n.length)return"";let e=n.map(t=>{let r=t.rels[0],i=t.bond,o=i.issue_date?Se(i.issue_date):t.first?`tin ${Se(t.first)}`:"\u2013",s=t.rels.length>1?`<div class="small muted">${t.rels.length} b\xE0i n\xEAu c\xF9ng quy m\xF4 v\xE0 \u0111i\u1EC1u kho\u1EA3n, kh\xF4ng n\xEAu m\xE3: c\xF3 th\u1EC3 l\xE0 m\u1ED9t l\xF4</div>`:"";return`<tr class="row" data-uid="${G(r.edge_uid)}" data-other="${G(r.other_id)}" tabindex="0">
      <td><span class="caret">\u25B8</span></td>
      <td><a class="who" href="${ce(r.other_id)}" data-id="${G(r.other_id)}">${G(i.code||"L\xF4 kh\xF4ng c\xF3 m\xE3")}</a>
        ${i.kinds.length?`<div class="small muted">${G(i.kinds.join(", "))}</div>`:""}${s}</td>
      <td class="num">${G(Cn(i))}</td><td class="num">${G(tr(i))}</td><td class="num">${G(nr(i))}</td>
      <td class="num">${G(o)}</td><td>${dr(r)}</td><td class="n num">${Z(t.articles)}</td>
    </tr>
    <tr class="quotes" data-for="${G(r.edge_uid)}" hidden><td colspan="8">${t.rels.flatMap(l=>l.evidence.map(d=>cr(d,l,a.node.name))).join("")||'<p class="muted small">Kh\xF4ng c\xF3 c\xE2u tr\xEDch d\u1EABn.</p>'}</td></tr>`}).join("");return`<section class="card fade-in" id="sec-bonds">
    <div class="card-head"><h2><span class="dot fam fam-deal"></span>Tr\xE1i phi\u1EBFu \u0111\xE3 ph\xE1t h\xE0nh</h2>
      <span class="muted">${Z(n.length)} d\xF2ng \xB7 ng\xE0y ph\xE1t h\xE0nh theo b\xE0i b\xE1o, ho\u1EB7c ng\xE0y \u0111\u01B0a tin khi b\xE0i kh\xF4ng n\xEAu</span></div>
    <div class="table-wrap"><table class="data"><thead><tr><th style="width:26px"></th><th>L\xF4 tr\xE1i phi\u1EBFu</th><th>Quy m\xF4</th>
      <th>K\u1EF3 h\u1EA1n</th><th>L\xE3i su\u1EA5t</th><th>Ph\xE1t h\xE0nh</th><th>Tr\u1EA1ng th\xE1i</th><th class="n">S\u1ED1 b\xE0i</th></tr></thead><tbody>${e}</tbody></table></div>
  </section>`}function ad(a){let n=a.relations.filter(e=>e.last_date&&!Ot(e)).sort((e,t)=>t.last_date.localeCompare(e.last_date)).slice(0,14);return n.length?`<section class="card fade-in"><div class="card-head"><h2>D\xF2ng th\u1EDDi gian</h2>
    <span class="muted">theo ng\xE0y b\xE0i b\xE1o g\u1EA7n nh\u1EA5t c\u1EE7a m\u1ED7i quan h\u1EC7</span></div>
    <ol class="timeline">${n.map(e=>`<li class="fam-${te(e.predicate)}"><time>${G(Se(e.last_date))}</time><span class="dot"></span>
      <div><div class="what">${Qe(e,{html:!0,link:en})}</div>
      <div class="src">${G(ct(e))} \xB7 ${Z(e.article_count)} b\xE0i${e.evidence[0]?` \xB7 ${G(Be(e.evidence[0].publisher))}`:""}</div></div></li>`).join("")}</ol></section>`:""}function rd(){return le(`<div class="container"><div class="crumbs"><span class="skel" style="width:160px;height:12px"></span></div>
    <div class="skel title"></div><div class="skel line" style="width:30%"></div>
    <div class="kpis" style="margin-top:20px;height:74px"></div>
    <div class="entity-body"><div class="card" style="height:600px"></div><div class="card" style="height:300px"></div></div></div>`)}function Di(a){let n=a.node,e=xt(n.entity_type)?`${n.name} \u0111ang gi\u1EEF ch\u1EE9c v\u1EE5 g\xEC?`:Le(n.entity_type)?`${n.name} \u0111\xE3 x\u1EED ph\u1EA1t nh\u1EEFng c\xF4ng ty n\xE0o?`:`Ai \u0111ang l\xE3nh \u0111\u1EA1o ${n.name} v\xE0 ai l\xE0 c\u1ED5 \u0111\xF4ng?`;return`<nav class="crumbs" aria-label="V\u1ECB tr\xED"><a href="#/">Trang ch\u1EE7</a><span>/</span><span>${G(Oe[n.entity_type]||"")}</span></nav>
  <div class="entity-head fade-in">
    <div style="display:flex;gap:16px;align-items:flex-start">
      ${Je(n.entity_type,"big")}
      <div><h1>${G(n.name)}</h1>
      <div class="meta">${n.ticker?`<span class="ticker" style="font-size:13px">${G(n.ticker)}</span>`:""}
        <span>${G(Oe[n.entity_type]||"")}</span>${Kl(n.identity_status)}
        ${n.aliases.length?`<span title="${G(n.aliases.join(", "))}">T\xEAn kh\xE1c: ${G(ve(n.aliases.slice(0,3).join(", "),70))}</span>`:""}</div></div>
    </div>
    <div class="actions">
      <a class="btn" href="#/quan-he?a=${encodeURIComponent(n.node_id)}">${Ee.link}Tra quan h\u1EC7 v\u1EDBi\u2026</a>
      <a class="btn accent" href="#/tro-ly?q=${encodeURIComponent(e)}">${Ee.chat}H\u1ECFi tr\u1EE3 l\xFD</a>
    </div>
  </div>`}function Fi(a,n){return Object.entries(a.predicate_counts||{}).filter(([e])=>te(e)===n).reduce((e,[,t])=>e+t,0)}function Li(a){let n=a.node,e=r=>Fi(a,r),t=xt(n.entity_type);return`<div class="kpis fade-in">
    <div class="kpi"><b class="num">${Z(a.total)}</b><span>quan h\u1EC7</span></div>
    <div class="kpi"><b class="num">${Z(n.articles)}</b><span>b\xE0i b\xE1o nh\u1EAFc t\u1EDBi</span></div>
    <div class="kpi" title="X\u1EBFp theo PageRank: m\u1EE9c \u0111\u01B0\u1EE3c c\xE1c th\u1EF1c th\u1EC3 quan tr\u1ECDng kh\xE1c li\xEAn k\u1EBFt t\u1EDBi"><b class="num">#${Z(n.pagerank_rank)}</b><span>h\u1EA1ng \u1EA3nh h\u01B0\u1EDFng / ${Z(n.node_count)}</span></div>
    <div class="kpi fam fam-lead"><b class="num">${Z(e("lead"))}</b><span>${t?"ch\u1EE9c v\u1EE5":"l\xE3nh \u0111\u1EA1o"}</span></div>
    <div class="kpi fam fam-own"><b class="num">${Z(e("own"))}</b><span>s\u1EDF h\u1EEFu v\u1ED1n</span></div>
    <div class="kpi fam fam-legal"><b class="num">${Z(e("legal"))}</b><span>ph\xE1p l\xFD</span></div>
  </div>`}function Ci(a){let n=Object.fromEntries(yt.map(e=>[e,0]));for(let e of a.relations)n[te(e.predicate)]+=1;return yt.map(e=>`<button class="fam-${e}" data-fam="${e}" aria-pressed="false" ${n[e]?"":"disabled"}>
    <span class="dot fam"></span>${rt[e].label} <span class="count">${n[e]}</span></button>`).join("")}async function id(a,n){let e=le('<div class="page-entity"></div>');a.append(e);let t={id:null,data:null,diagram:null,pinned:null};async function r(u,{transition:f=!1}={}){let g=Te.entityUrl(u),m=pi(g);m||Tt();let p;try{p=m||await Te.entity(u)}catch(v){We(),e.replaceChildren(Qt(v.message==="404"||/Không tìm thấy/.test(v.message)?"Kh\xF4ng c\xF3 th\u1EF1c th\u1EC3 n\xE0y trong \u0111\u1ED3 th\u1ECB.":v.message,()=>r(u))),t.diagram=null;return}We(),e.isConnected&&(t.id=u,t.data=p,_t(p.node.name),!f||!t.diagram?i(p):o(p))}function i(u){e.innerHTML=`<div class="container">
      <div id="ent-head">${Di(u)}</div>
      <div id="ent-kpis">${Li(u)}</div>
      <div class="entity-body">
        <div class="card diagram-card">
          <div class="diagram-head"><h2>S\u01A1 \u0111\u1ED3 c\u01A1 c\u1EA5u</h2><div class="legend" id="legend">${Ci(u)}</div></div>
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
    </div>`;let f=W("#diagram",e).clientWidth<640;t.diagram=new Jt(W("#diagram",e),{width:f?640:1e3,cap:f?5:8,onOpen:g=>g.startsWith("bonds:")?d():location.hash=ce(g),onSelect:g=>g.id.startsWith("bonds:")?d():c(g.id)}),l(),e.addEventListener("mouseover",g=>{let m=g.target.closest("a[data-id]");m&&we(m.dataset.id)}),e.addEventListener("click",h),e.addEventListener("keydown",g=>{g.key==="Enter"&&g.target.matches("tr.row")&&h(g)}),s(u),t.diagram.render(u)}function o(u){W("#ent-head",e).innerHTML=Di(u),W("#ent-kpis",e).innerHTML=Li(u),W("#legend",e).innerHTML=Ci(u),t.pinned=null,t.diagram.focusFam=null,l(),s(u),t.diagram.render(u),window.scrollTo({top:0,behavior:"smooth"})}function s(u){W("#summary",e).innerHTML=Ql(u);let f=lr(u.relations)[0];W("#evidence",e).innerHTML=f?'<p class="ev-empty">B\u1EA5m m\u1ED9t b\xEAn trong s\u01A1 \u0111\u1ED3 ho\u1EB7c m\u1ED9t d\xF2ng trong b\u1EA3ng \u0111\u1EC3 xem c\xE2u tr\xEDch d\u1EABn.</p>':'<p class="ev-empty">Ch\u01B0a c\xF3 quan h\u1EC7.</p>';let g=ed(u),m=u.total>u.shown?`<p class="muted small">\u0110ang hi\u1EC7n ${Z(u.shown)} quan h\u1EC7 \u0111\u01B0\u1EE3c nh\u1EAFc nhi\u1EC1u nh\u1EA5t tr\xEAn t\u1ED5ng ${Z(u.total)}.</p>`:"";W("#sections",e).innerHTML=g.map(p=>td(p,u.node.name)).join("")+nd(u)+ad(u)+m}function l(){for(let u of de("#legend button",e))u.addEventListener("mouseenter",()=>{t.pinned||t.diagram.focusFamily(u.dataset.fam)}),u.addEventListener("mouseleave",()=>{t.pinned||t.diagram.focusFamily(null)}),u.addEventListener("click",()=>{t.pinned=t.pinned===u.dataset.fam?null:u.dataset.fam,de("#legend button",e).forEach(f=>f.setAttribute("aria-pressed",String(f.dataset.fam===t.pinned))),t.diagram.focusFamily(t.pinned)})}function d(){W("#sec-bonds",e)?.scrollIntoView({behavior:"smooth",block:"start"})}function c(u,{scroll:f=!1}={}){let g=t.data,m=lr(g.relations.filter(x=>x.other_id===u));if(!m.length)return;let p=m[0],v=W("#evidence",e);v.innerHTML=`<div class="fade-in">
      <div class="ev-head">${Je(p.other_type)}<a class="who" style="font-weight:600" href="${ce(u)}" data-id="${G(u)}">${G(p.other_name)}</a></div>
      ${m.slice(0,4).map(x=>`<div style="margin-top:12px"><div class="ev-sentence">${Qe(x,{html:!0,link:en})}</div>
        <div style="margin-top:4px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">${dr(x)}
          <span class="small muted">${Z(x.article_count)} b\xE0i \xB7 ${G(ki(x))}</span></div>
        ${x.evidence.slice(0,2).map(_=>cr(_,x,g.node.name)).join("")}</div>`).join("")}
      ${m.length>4?`<p class="small muted" style="margin-top:10px">\u2026 v\xE0 ${m.length-4} quan h\u1EC7 kh\xE1c v\u1EDBi b\xEAn n\xE0y (xem b\u1EA3ng b\xEAn d\u01B0\u1EDBi).</p>`:""}
      ${m.some(x=>te(x.predicate)==="legal")?'<div class="note" style="margin-top:12px">B\u1ECB kh\u1EDFi t\u1ED1 hay x\u1EED ph\u1EA1t kh\xF4ng \u0111\u1ED3ng ngh\u0129a v\u1EDBi b\u1ECB k\u1EBFt t\u1ED9i.</div>':""}
      <a class="btn" style="margin-top:14px;width:100%;justify-content:center" href="${ce(u)}">M\u1EDF h\u1ED3 s\u01A1 ${G(ve(p.other_name,28))} \u2192</a>
    </div>`,de("tr.row.selected",e).forEach(x=>x.classList.remove("selected")),de(`tr.row[data-other="${CSS.escape(u)}"]`,e).forEach(x=>x.classList.add("selected"));let b=W("#evidence-card",e);if(window.innerWidth<980)f&&b.scrollIntoView({behavior:"smooth",block:"start"});else{let x=b.parentElement;x.scrollTo({top:b.offsetTop-x.offsetTop-4,behavior:"smooth"});let _=b.getBoundingClientRect();(_.top>window.innerHeight-120||_.bottom<80)&&b.scrollIntoView({behavior:"smooth",block:"nearest"})}}function h(u){let f=u.target.closest("tr.row");if(!f||u.target.closest("a"))return;let g=f.dataset.uid,m=W(`tr.quotes[data-for="${CSS.escape(g)}"]`,e),p=m.hidden;m.hidden=!p,f.classList.toggle("open",p),p&&(t.diagram.reveal(f.dataset.other),c(f.dataset.other))}return e.append(rd()),await r(n.id),{async update(u){return u.id===t.id?!0:t.diagram?(await r(u.id,{transition:!0}),!0):(await r(u.id),!0)},unmount(){}}}var fr={};Rn(fr,{mount:()=>dd});var od="http://www.w3.org/2000/svg",hr=(a,n)=>`<a href="${ce(a)}" data-id="${G(a)}">${G(n)}</a>`;function sd(a){let n=a.nodes.length,e=168,t=150,r=96,i=n*e+(n-1)*t,o=document.createElementNS(od,"svg");o.setAttribute("viewBox",`-4 0 ${i+8} ${r}`),o.setAttribute("role","img"),o.setAttribute("aria-label",a.nodes.map(d=>d.name).join(" \u2192 ")),o.style.maxWidth=`${Math.min(i,1100)}px`;let s=d=>d*(e+t),l=`<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
    <path d="M0,1 L9,5 L0,9z" fill="#6b7686"/></marker></defs>`;return a.edges.forEach((d,c)=>{let h=te(d.predicate),u=s(c)+e,f=s(c+1),g=62,p=d.subject_id===a.nodes[c].node_id?`M${u+4},${g} L${f-6},${g}`:`M${f-4},${g} L${u+6},${g}`,v=Ie[d.predicate]?.role||d.predicate;l+=`<g class="fam-${h}"><path class="c-edge" d="${p}" marker-end="url(#ah)" style="--i:${c}"/>
      <text class="c-label" x="${(u+f)/2}" y="${g-10}" text-anchor="middle">${G(v)}${Ce(d)==="past"?" (c\u0169)":""}</text></g>`}),a.nodes.forEach((d,c)=>{let h=c===0||c===n-1;l+=`<g class="c-node ${h?"end":""}" data-id="${G(d.node_id)}" transform="translate(${s(c)},42)" style="--i:${c}">
      <rect width="${e}" height="40" rx="9"/><text x="${e/2}" y="25" text-anchor="middle">${G(ve(d.name,19))}</text>
      <title>${G(d.name)}</title></g>`}),o.innerHTML=l,$e()||(de(".c-node",o).forEach((d,c)=>d.animate([{opacity:0,transform:`translate(${s(c)}px,52px)`},{opacity:1,transform:`translate(${s(c)}px,42px)`}],{duration:320,delay:120+c*260,easing:"cubic-bezier(.3,1.2,.5,1)",fill:"backwards"})),de(".c-edge",o).forEach((d,c)=>{let h=d.getTotalLength?.()||150;d.style.strokeDasharray=`${h}`,d.animate([{strokeDashoffset:h},{strokeDashoffset:0}],{duration:300,delay:300+c*260,fill:"backwards"}).onfinish=()=>{d.style.strokeDasharray=""}}),de(".c-label",o).forEach((d,c)=>d.animate([{opacity:0},{opacity:1}],{duration:240,delay:480+c*260,fill:"backwards"}))),o.addEventListener("click",d=>{let c=d.target.closest(".c-node");c&&(location.hash=ce(c.dataset.id))}),o}function ld(a,n,e){let t={...a,subject_name:n.get(a.subject_id)?.name,object_name:n.get(a.object_id)?.name,successor:e?.superseded_by?{}:null},r=e?.evidence?.[0];return`<li><div>${Qe(t,{html:!0,link:hr})} <span class="badge ${Ce(t)==="current"?"current":"past"}" style="margin-left:4px">${G(ct(t))}</span></div>
    ${r?`<blockquote class="quote fam-${te(a.predicate)}"><p>${G(r.evidence_text)}</p><footer><span>${G(Be(r.publisher))}</span>
      ${r.date?`<span>${G(Se(r.date))}</span>`:""}<span>${Z(e.article_count)} b\xE0i</span>
      <a href="${G(r.source_url)}" target="_blank" rel="noopener">\u0110\u1ECDc b\xE0i g\u1ED1c \u2197</a></footer></blockquote>`:""}</li>`}async function dd(a,n){let e=le(`<div class="page-relation"><div class="container">
    <div class="page-head"><div class="eyebrow">Tra quan h\u1EC7 hai b\xEAn</div><h1>Hai b\xEAn li\xEAn quan v\u1EDBi nhau th\u1EBF n\xE0o?</h1>
      <p>T\xECm nh\u1EEFng chu\u1ED7i quan h\u1EC7 ng\u1EAFn nh\u1EA5t gi\u1EEFa hai doanh nghi\u1EC7p, c\u01A1 quan ho\u1EB7c c\xE1 nh\xE2n. M\u1ED7i b\u01B0\u1EDBc trong chu\u1ED7i l\xE0 m\u1ED9t quan h\u1EC7 c\xF3
        b\xE0i b\xE1o l\xE0m b\u1EB1ng ch\u1EE9ng; chu\u1ED7i d\xE0i ch\u1EC9 cho th\u1EA5y hai b\xEAn \u1EDF g\u1EA7n nhau trong m\u1EA1ng, kh\xF4ng ph\u1EA3i l\xE0 h\u1ECD c\xF3 giao d\u1ECBch tr\u1EF1c ti\u1EBFp.</p></div>
    <div class="card">
      <div class="pair-form">
        <div><label>B\xEAn th\u1EE9 nh\u1EA5t</label><div id="slot-a"></div></div>
        <button class="swap" id="swap" title="\u0110\u1ED5i ch\u1ED7" aria-label="\u0110\u1ED5i ch\u1ED7 hai b\xEAn">${Ee.swap}</button>
        <div><label>B\xEAn th\u1EE9 hai</label><div id="slot-b"></div></div>
        <button class="btn primary" id="go" disabled>T\xECm quan h\u1EC7</button>
      </div>
      <div class="pair-options">
        <label><input type="checkbox" id="opt-auth" checked> Kh\xF4ng \u0111i qua c\u01A1 quan nh\xE0 n\u01B0\u1EDBc (tr\xE1nh n\u1ED1i m\u1ECDi c\xF4ng ty b\u1ECB c\xF9ng m\u1ED9t c\u01A1 quan x\u1EED ph\u1EA1t)</label>
        <label><input type="checkbox" id="opt-current"> Ch\u1EC9 quan h\u1EC7 hi\u1EC7n h\xE0nh</label>
      </div>
    </div>
    <div id="result"></div>
  </div></div>`);a.append(e);let t={a:null,b:null},r=W("#result",e);async function i(f){if(!f)return null;try{let g=await Te.entity(f);return{node_id:f,name:g.node.name,entity_type:g.node.entity_type}}catch{return null}}function o(f){let g=W(`#slot-${f}`,e);if(g.replaceChildren(),t[f]){let m=le(`<div class="picked">${Je(t[f].entity_type)}<span class="name">${G(t[f].name)}</span><button aria-label="B\u1ECF ch\u1ECDn">\xD7</button></div>`);W("button",m).addEventListener("click",()=>{t[f]=null,o(f)}),g.append(m)}else g.append(Mt({placeholder:"G\xF5 t\xEAn ho\u1EB7c m\xE3 c\u1ED5 phi\u1EBFu\u2026",onPick:m=>{t[f]=m,o(f),s()}}));W("#go",e).disabled=!(t.a&&t.b)}function s(){t.a&&t.b&&l()}function l(){let f=new URLSearchParams({a:t.a.node_id,b:t.b.node_id});W("#opt-auth",e).checked||f.set("auth","1"),W("#opt-current",e).checked&&f.set("current","1");let g=`#/quan-he?${f}`;location.hash===g?c():location.hash=g}W("#go",e).addEventListener("click",l),W("#swap",e).addEventListener("click",()=>{[t.a,t.b]=[t.b,t.a],o("a"),o("b"),t.a&&t.b&&l()}),W("#opt-auth",e).addEventListener("change",()=>t.a&&t.b&&l()),W("#opt-current",e).addEventListener("change",()=>t.a&&t.b&&l()),e.addEventListener("mouseover",f=>{let g=f.target.closest("[data-id]");g&&we(g.dataset.id)});let d=0;async function c(){if(!(t.a&&t.b)){r.innerHTML=h();return}if(t.a.node_id===t.b.node_id){r.innerHTML='<div class="empty-state"><h3>Hai b\xEAn \u0111ang tr\xF9ng nhau</h3><p>Ch\u1ECDn hai th\u1EF1c th\u1EC3 kh\xE1c nhau.</p></div>';return}let f=++d;_t(`${t.a.name} v\xE0 ${t.b.name}`),r.innerHTML=`<div class="path-summary"><div class="skel" style="width:340px;height:22px"></div></div>
      <div class="card path-card"><div class="skel" style="height:96px"></div></div><div class="card path-card"><div class="skel" style="height:96px"></div></div>`,Tt();let g;try{g=await Te.relation(t.a.node_id,t.b.node_id,{excludeAuthorities:W("#opt-auth",e).checked,currentOnly:W("#opt-current",e).checked})}catch(T){We(),f===d&&(r.innerHTML=`<div class="empty-state"><h3>Kh\xF4ng tra \u0111\u01B0\u1EE3c</h3><p>${G(T.message)}</p></div>`);return}if(f!==d||!e.isConnected)return;let m=[...new Set(g.paths.flatMap(T=>T.edges.map(A=>A.edge_uid)))].slice(0,40),p=[];try{p=m.length?await Te.edges(m):[]}catch{}if(We(),f!==d||!e.isConnected)return;let v=new Map(p.map(T=>[T.edge_uid,T]));if(!g.paths.length){r.innerHTML=`<div class="empty-state"><h3>Kh\xF4ng t\xECm th\u1EA5y chu\u1ED7i quan h\u1EC7 trong 5 b\u01B0\u1EDBc</h3>
        <p>${G(t.a.name)} v\xE0 ${G(t.b.name)} kh\xF4ng n\u1ED1i v\u1EDBi nhau trong \u0111\u1ED3 th\u1ECB${W("#opt-auth",e).checked?" khi b\u1ECF qua c\u01A1 quan nh\xE0 n\u01B0\u1EDBc. Th\u1EED b\u1ECF d\u1EA5u \xF4 l\u1ECDc \u1EDF tr\xEAn":""}.
        \u0110i\u1EC1u n\xE0y ch\u1EC9 c\xF3 ngh\u0129a l\xE0 b\xE1o ch\xED trong d\u1EEF li\u1EC7u ch\u01B0a nh\u1EAFc t\u1EDBi m\u1ED1i li\xEAn h\u1EC7, kh\xF4ng ch\u1EE9ng minh l\xE0 kh\xF4ng c\xF3.</p></div>`;return}let b=g.shortest_hops===1;r.innerHTML=`<div class="path-summary fade-in"><h2>${b?"C\xF3 quan h\u1EC7 tr\u1EF1c ti\u1EBFp":`C\xE1ch nhau ${g.shortest_hops} b\u01B0\u1EDBc`}</h2>
      <span class="muted">${Z(g.shortest_path_count)} chu\u1ED7i ng\u1EAFn nh\u1EA5t \xB7 hi\u1EC7n ${g.paths.length} chu\u1ED7i ti\xEAu bi\u1EC3u${g.same_community?" \xB7 c\xF9ng m\u1ED9t c\u1EE5m trong m\u1EA1ng":""}</span></div>
      <div class="two-col"><div id="paths"></div><aside id="aside"></aside></div>`;let x=W("#paths",r);g.paths.forEach((T,A)=>{let S=new Map(T.nodes.map(w=>[w.node_id,w])),k=le(`<section class="card path-card fade-in" style="animation-delay:${A*80}ms">
        <div class="path-title"><b>Chu\u1ED7i ${A+1}</b><span>${T.hops} b\u01B0\u1EDBc</span></div>
        <div class="chain"></div><ol class="steps">${T.edges.map(w=>ld(w,S,v.get(w.edge_uid))).join("")}</ol></section>`);W(".chain",k).append(sd(T)),x.append(k)});let _=W("#aside",r),y=(g.brokers||[]).filter(T=>T.node_id!==t.a.node_id&&T.node_id!==t.b.node_id).slice(0,8),E=(g.common_neighbors||[]).slice(0,8);_.innerHTML=`<div class="card" style="padding:16px">
      ${E.length?`<h3 style="font-size:15px;margin-bottom:8px">Li\xEAn h\u1EC7 tr\u1EF1c ti\u1EBFp v\u1EDBi c\u1EA3 hai</h3><ul class="aside-list">${E.map(T=>`<li>${hr(T.node_id,T.name)}</li>`).join("")}</ul>`:""}
      ${y.length?`<h3 style="font-size:15px;margin:${E.length?"16px":0} 0 8px">Trung gian hay g\u1EB7p</h3>
        <p class="small muted" style="margin-bottom:6px">Th\u1EF1c th\u1EC3 n\u1EB1m tr\xEAn nhi\u1EC1u chu\u1ED7i ng\u1EAFn nh\u1EA5t.</p><ul class="aside-list">${y.map(T=>`<li>${hr(T.node_id,T.name)}<span class="muted small num">${T.paths} chu\u1ED7i</span></li>`).join("")}</ul>`:""}
      <h3 style="font-size:15px;margin:16px 0 6px">C\xE1ch \u0111\u1ECDc</h3>
      <p class="small" style="color:var(--ink-2)">M\u0169i t\xEAn \u0111i t\u1EEB ch\u1EE7 th\u1EC3 t\u1EDBi \u0111\u1ED1i t\u01B0\u1EE3ng c\u1EE7a quan h\u1EC7, v\xED d\u1EE5 c\u1ED5 \u0111\xF4ng \u2192 c\xF4ng ty. Chu\u1ED7i x\u1EBFp theo \u0111\u1ED9 d\xE0i r\u1ED3i theo
        s\u1ED1 b\xE0i b\xE1o \u1EE7ng h\u1ED9. Hai b\xEAn \u1EDF g\u1EA7n nhau kh\xF4ng c\xF3 ngh\u0129a l\xE0 c\xF3 giao d\u1ECBch hay l\u1EE3i \xEDch chung.</p>
      <a class="btn accent" style="margin-top:12px;width:100%;justify-content:center" href="#/tro-ly?q=${encodeURIComponent(`${t.a.name} v\xE0 ${t.b.name} c\xF3 li\xEAn quan g\xEC kh\xF4ng?`)}">${Ee.chat}H\u1ECFi tr\u1EE3 l\xFD v\u1EC1 c\u1EB7p n\xE0y</a>
    </div>`}function h(){return`<div class="empty-state"><h3>Ch\u1ECDn hai b\xEAn \u0111\u1EC3 b\u1EAFt \u0111\u1EA7u</h3><p>V\xED d\u1EE5:</p><div class="examples">
      <a class="chip" href="#/quan-he?a=org%3Avingroup&b=org%3Aa-chau">Vingroup \u2194 ACB</a>
      <a class="chip" href="#/quan-he?a=org%3Amasan&b=org%3Aky-thuong-viet-nam">Masan \u2194 Techcombank</a>
      <a class="chip" href="#/quan-he?a=org%3Afpt&b=org%3Aquan-doi">FPT \u2194 MB</a></div></div>`}async function u(f){let[g,m]=await Promise.all([i(f.a),i(f.b)]);e.isConnected&&(t.a=g,t.b=m,W("#opt-auth",e).checked=f.auth!=="1",W("#opt-current",e).checked=f.current==="1",o("a"),o("b"),await c())}return await u(n),{async update(f){return await u(f),!0}}}var hi={};Rn(hi,{mount:()=>sg});var Vi=mt(nn(),1);function vd(){let a=arguments[0];for(let n=1,e=arguments.length;n<e;n++)if(arguments[n])for(let t in arguments[n])a[t]=arguments[n][t];return a}var ye=vd;typeof Object.assign=="function"&&(ye=Object.assign);function qe(a,n,e,t){let r=a._nodes.get(n),i=null;return r&&(t==="mixed"?i=r.out&&r.out[e]||r.undirected&&r.undirected[e]:t==="directed"?i=r.out&&r.out[e]:i=r.undirected&&r.undirected[e]),i}function Ae(a){return typeof a=="object"&&a!==null}function Xi(a){let n;for(n in a)return!1;return!0}function He(a,n,e){Object.defineProperty(a,n,{enumerable:!1,configurable:!1,writable:!0,value:e})}function et(a,n,e){let t={enumerable:!0,configurable:!0};typeof e=="function"?t.get=e:(t.value=e,t.writable=!1),Object.defineProperty(a,n,t)}function Hi(a){return!(!Ae(a)||a.attributes&&!Array.isArray(a.attributes))}function md(){let a=Math.floor(Math.random()*256)&255;return()=>a++}function ut(){let a=arguments,n=null,e=-1;return{[Symbol.iterator](){return this},next(){let t=null;do{if(n===null){if(e++,e>=a.length)return{done:!0};n=a[e][Symbol.iterator]()}if(t=n.next(),t.done){n=null;continue}break}while(!0);return t}}}function rn(){return{[Symbol.iterator](){return this},next(){return{done:!0}}}}var In=class extends Error{constructor(n){super(),this.name="GraphError",this.message=n}},q=class a extends In{constructor(n){super(n),this.name="InvalidArgumentsGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,a.prototype.constructor)}},$=class a extends In{constructor(n){super(n),this.name="NotFoundGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,a.prototype.constructor)}},X=class a extends In{constructor(n){super(n),this.name="UsageGraphError",typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,a.prototype.constructor)}};function Yi(a,n){this.key=a,this.attributes=n,this.clear()}Yi.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.undirectedDegree=0,this.undirectedLoops=0,this.directedLoops=0,this.in={},this.out={},this.undirected={}};function Ki(a,n){this.key=a,this.attributes=n,this.clear()}Ki.prototype.clear=function(){this.inDegree=0,this.outDegree=0,this.directedLoops=0,this.in={},this.out={}};function Zi(a,n){this.key=a,this.attributes=n,this.clear()}Zi.prototype.clear=function(){this.undirectedDegree=0,this.undirectedLoops=0,this.undirected={}};function on(a,n,e,t,r){this.key=n,this.attributes=r,this.undirected=a,this.source=e,this.target=t}on.prototype.attach=function(){let a="out",n="in";this.undirected&&(a=n="undirected");let e=this.source.key,t=this.target.key;this.source[a][t]=this,!(this.undirected&&e===t)&&(this.target[n][e]=this)};on.prototype.attachMulti=function(){let a="out",n="in",e=this.source.key,t=this.target.key;this.undirected&&(a=n="undirected");let r=this.source[a],i=r[t];if(typeof i>"u"){r[t]=this,this.undirected&&e===t||(this.target[n][e]=this);return}i.previous=this,this.next=i,r[t]=this,this.target[n][e]=this};on.prototype.detach=function(){let a=this.source.key,n=this.target.key,e="out",t="in";this.undirected&&(e=t="undirected"),delete this.source[e][n],delete this.target[t][a]};on.prototype.detachMulti=function(){let a=this.source.key,n=this.target.key,e="out",t="in";this.undirected&&(e=t="undirected"),this.previous===void 0?this.next===void 0?(delete this.source[e][n],delete this.target[t][a]):(this.next.previous=void 0,this.source[e][n]=this.next,this.target[t][a]=this.next):(this.previous.next=this.next,this.next!==void 0&&(this.next.previous=this.previous))};var Qi=0,Ji=1,bd=2,eo=3;function ht(a,n,e,t,r,i,o){let s,l,d,c;if(t=""+t,e===Qi){if(s=a._nodes.get(t),!s)throw new $(`Graph.${n}: could not find the "${t}" node in the graph.`);d=r,c=i}else if(e===eo){if(r=""+r,l=a._edges.get(r),!l)throw new $(`Graph.${n}: could not find the "${r}" edge in the graph.`);let h=l.source.key,u=l.target.key;if(t===h)s=l.target;else if(t===u)s=l.source;else throw new $(`Graph.${n}: the "${t}" node is not attached to the "${r}" edge (${h}, ${u}).`);d=i,c=o}else{if(l=a._edges.get(t),!l)throw new $(`Graph.${n}: could not find the "${t}" edge in the graph.`);e===Ji?s=l.source:s=l.target,d=r,c=i}return[s,d,c]}function yd(a,n,e){a.prototype[n]=function(t,r,i){let[o,s]=ht(this,n,e,t,r,i);return o.attributes[s]}}function xd(a,n,e){a.prototype[n]=function(t,r){let[i]=ht(this,n,e,t,r);return i.attributes}}function _d(a,n,e){a.prototype[n]=function(t,r,i){let[o,s]=ht(this,n,e,t,r,i);return o.attributes.hasOwnProperty(s)}}function Td(a,n,e){a.prototype[n]=function(t,r,i,o){let[s,l,d]=ht(this,n,e,t,r,i,o);return s.attributes[l]=d,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function Ed(a,n,e){a.prototype[n]=function(t,r,i,o){let[s,l,d]=ht(this,n,e,t,r,i,o);if(typeof d!="function")throw new q(`Graph.${n}: updater should be a function.`);let c=s.attributes,h=d(c[l]);return c[l]=h,this.emit("nodeAttributesUpdated",{key:s.key,type:"set",attributes:s.attributes,name:l}),this}}function Sd(a,n,e){a.prototype[n]=function(t,r,i){let[o,s]=ht(this,n,e,t,r,i);return delete o.attributes[s],this.emit("nodeAttributesUpdated",{key:o.key,type:"remove",attributes:o.attributes,name:s}),this}}function Ad(a,n,e){a.prototype[n]=function(t,r,i){let[o,s]=ht(this,n,e,t,r,i);if(!Ae(s))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return o.attributes=s,this.emit("nodeAttributesUpdated",{key:o.key,type:"replace",attributes:o.attributes}),this}}function wd(a,n,e){a.prototype[n]=function(t,r,i){let[o,s]=ht(this,n,e,t,r,i);if(!Ae(s))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return ye(o.attributes,s),this.emit("nodeAttributesUpdated",{key:o.key,type:"merge",attributes:o.attributes,data:s}),this}}function Rd(a,n,e){a.prototype[n]=function(t,r,i){let[o,s]=ht(this,n,e,t,r,i);if(typeof s!="function")throw new q(`Graph.${n}: provided updater is not a function.`);return o.attributes=s(o.attributes),this.emit("nodeAttributesUpdated",{key:o.key,type:"update",attributes:o.attributes}),this}}var Dd=[{name:a=>`get${a}Attribute`,attacher:yd},{name:a=>`get${a}Attributes`,attacher:xd},{name:a=>`has${a}Attribute`,attacher:_d},{name:a=>`set${a}Attribute`,attacher:Td},{name:a=>`update${a}Attribute`,attacher:Ed},{name:a=>`remove${a}Attribute`,attacher:Sd},{name:a=>`replace${a}Attributes`,attacher:Ad},{name:a=>`merge${a}Attributes`,attacher:wd},{name:a=>`update${a}Attributes`,attacher:Rd}];function Ld(a){Dd.forEach(function({name:n,attacher:e}){e(a,n("Node"),Qi),e(a,n("Source"),Ji),e(a,n("Target"),bd),e(a,n("Opposite"),eo)})}function Cd(a,n,e){a.prototype[n]=function(t,r){let i;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new X(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new X(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+t,s=""+r;if(r=arguments[2],i=qe(this,o,s,e),!i)throw new $(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(e!=="mixed")throw new X(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,i=this._edges.get(t),!i)throw new $(`Graph.${n}: could not find the "${t}" edge in the graph.`)}return i.attributes[r]}}function kd(a,n,e){a.prototype[n]=function(t){let r;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new X(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>1){if(this.multi)throw new X(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let i=""+t,o=""+arguments[1];if(r=qe(this,i,o,e),!r)throw new $(`Graph.${n}: could not find an edge for the given path ("${i}" - "${o}").`)}else{if(e!=="mixed")throw new X(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,r=this._edges.get(t),!r)throw new $(`Graph.${n}: could not find the "${t}" edge in the graph.`)}return r.attributes}}function Pd(a,n,e){a.prototype[n]=function(t,r){let i;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new X(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new X(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+t,s=""+r;if(r=arguments[2],i=qe(this,o,s,e),!i)throw new $(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(e!=="mixed")throw new X(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,i=this._edges.get(t),!i)throw new $(`Graph.${n}: could not find the "${t}" edge in the graph.`)}return i.attributes.hasOwnProperty(r)}}function Fd(a,n,e){a.prototype[n]=function(t,r,i){let o;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new X(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new X(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+t,l=""+r;if(r=arguments[2],i=arguments[3],o=qe(this,s,l,e),!o)throw new $(`Graph.${n}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(e!=="mixed")throw new X(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,o=this._edges.get(t),!o)throw new $(`Graph.${n}: could not find the "${t}" edge in the graph.`)}return o.attributes[r]=i,this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:r}),this}}function Id(a,n,e){a.prototype[n]=function(t,r,i){let o;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new X(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>3){if(this.multi)throw new X(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let s=""+t,l=""+r;if(r=arguments[2],i=arguments[3],o=qe(this,s,l,e),!o)throw new $(`Graph.${n}: could not find an edge for the given path ("${s}" - "${l}").`)}else{if(e!=="mixed")throw new X(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,o=this._edges.get(t),!o)throw new $(`Graph.${n}: could not find the "${t}" edge in the graph.`)}if(typeof i!="function")throw new q(`Graph.${n}: updater should be a function.`);return o.attributes[r]=i(o.attributes[r]),this.emit("edgeAttributesUpdated",{key:o.key,type:"set",attributes:o.attributes,name:r}),this}}function Gd(a,n,e){a.prototype[n]=function(t,r){let i;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new X(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new X(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+t,s=""+r;if(r=arguments[2],i=qe(this,o,s,e),!i)throw new $(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(e!=="mixed")throw new X(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,i=this._edges.get(t),!i)throw new $(`Graph.${n}: could not find the "${t}" edge in the graph.`)}return delete i.attributes[r],this.emit("edgeAttributesUpdated",{key:i.key,type:"remove",attributes:i.attributes,name:r}),this}}function Nd(a,n,e){a.prototype[n]=function(t,r){let i;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new X(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new X(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+t,s=""+r;if(r=arguments[2],i=qe(this,o,s,e),!i)throw new $(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(e!=="mixed")throw new X(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,i=this._edges.get(t),!i)throw new $(`Graph.${n}: could not find the "${t}" edge in the graph.`)}if(!Ae(r))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return i.attributes=r,this.emit("edgeAttributesUpdated",{key:i.key,type:"replace",attributes:i.attributes}),this}}function zd(a,n,e){a.prototype[n]=function(t,r){let i;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new X(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new X(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+t,s=""+r;if(r=arguments[2],i=qe(this,o,s,e),!i)throw new $(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(e!=="mixed")throw new X(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,i=this._edges.get(t),!i)throw new $(`Graph.${n}: could not find the "${t}" edge in the graph.`)}if(!Ae(r))throw new q(`Graph.${n}: provided attributes are not a plain object.`);return ye(i.attributes,r),this.emit("edgeAttributesUpdated",{key:i.key,type:"merge",attributes:i.attributes,data:r}),this}}function Md(a,n,e){a.prototype[n]=function(t,r){let i;if(this.type!=="mixed"&&e!=="mixed"&&e!==this.type)throw new X(`Graph.${n}: cannot find this type of edges in your ${this.type} graph.`);if(arguments.length>2){if(this.multi)throw new X(`Graph.${n}: cannot use a {source,target} combo when asking about an edge's attributes in a MultiGraph since we cannot infer the one you want information about.`);let o=""+t,s=""+r;if(r=arguments[2],i=qe(this,o,s,e),!i)throw new $(`Graph.${n}: could not find an edge for the given path ("${o}" - "${s}").`)}else{if(e!=="mixed")throw new X(`Graph.${n}: calling this method with only a key (vs. a source and target) does not make sense since an edge with this key could have the other type.`);if(t=""+t,i=this._edges.get(t),!i)throw new $(`Graph.${n}: could not find the "${t}" edge in the graph.`)}if(typeof r!="function")throw new q(`Graph.${n}: provided updater is not a function.`);return i.attributes=r(i.attributes),this.emit("edgeAttributesUpdated",{key:i.key,type:"update",attributes:i.attributes}),this}}var Od=[{name:a=>`get${a}Attribute`,attacher:Cd},{name:a=>`get${a}Attributes`,attacher:kd},{name:a=>`has${a}Attribute`,attacher:Pd},{name:a=>`set${a}Attribute`,attacher:Fd},{name:a=>`update${a}Attribute`,attacher:Id},{name:a=>`remove${a}Attribute`,attacher:Gd},{name:a=>`replace${a}Attributes`,attacher:Nd},{name:a=>`merge${a}Attributes`,attacher:zd},{name:a=>`update${a}Attributes`,attacher:Md}];function Bd(a){Od.forEach(function({name:n,attacher:e}){e(a,n("Edge"),"mixed"),e(a,n("DirectedEdge"),"directed"),e(a,n("UndirectedEdge"),"undirected")})}var $d=[{name:"edges",type:"mixed"},{name:"inEdges",type:"directed",direction:"in"},{name:"outEdges",type:"directed",direction:"out"},{name:"inboundEdges",type:"mixed",direction:"in"},{name:"outboundEdges",type:"mixed",direction:"out"},{name:"directedEdges",type:"directed"},{name:"undirectedEdges",type:"undirected"}];function Wd(a,n,e,t){let r=!1;for(let i in n){if(i===t)continue;let o=n[i];if(r=e(o.key,o.attributes,o.source.key,o.target.key,o.source.attributes,o.target.attributes,o.undirected),a&&r)return o.key}}function Ud(a,n,e,t){let r,i,o,s=!1;for(let l in n)if(l!==t){r=n[l];do{if(i=r.source,o=r.target,s=e(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected),a&&s)return r.key;r=r.next}while(r!==void 0)}}function pr(a,n){let e=Object.keys(a),t=e.length,r,i=0;return{[Symbol.iterator](){return this},next(){do if(r)r=r.next;else{if(i>=t)return{done:!0};let o=e[i++];if(o===n){r=void 0;continue}r=a[o]}while(!r);return{done:!1,value:{edge:r.key,attributes:r.attributes,source:r.source.key,target:r.target.key,sourceAttributes:r.source.attributes,targetAttributes:r.target.attributes,undirected:r.undirected}}}}}function Hd(a,n,e,t){let r=n[e];if(!r)return;let i=r.source,o=r.target;if(t(r.key,r.attributes,i.key,o.key,i.attributes,o.attributes,r.undirected)&&a)return r.key}function qd(a,n,e,t){let r=n[e];if(!r)return;let i=!1;do{if(i=t(r.key,r.attributes,r.source.key,r.target.key,r.source.attributes,r.target.attributes,r.undirected),a&&i)return r.key;r=r.next}while(r!==void 0)}function vr(a,n){let e=a[n];if(e.next!==void 0)return{[Symbol.iterator](){return this},next(){if(!e)return{done:!0};let r={edge:e.key,attributes:e.attributes,source:e.source.key,target:e.target.key,sourceAttributes:e.source.attributes,targetAttributes:e.target.attributes,undirected:e.undirected};return e=e.next,{done:!1,value:r}}};let t=!1;return{[Symbol.iterator](){return this},next(){return t===!0?{done:!0}:(t=!0,{done:!1,value:{edge:e.key,attributes:e.attributes,source:e.source.key,target:e.target.key,sourceAttributes:e.source.attributes,targetAttributes:e.target.attributes,undirected:e.undirected}})}}}function jd(a,n){if(a.size===0)return[];if(n==="mixed"||n===a.type)return Array.from(a._edges.keys());let e=n==="undirected"?a.undirectedSize:a.directedSize,t=new Array(e),r=n==="undirected",i=a._edges.values(),o=0,s,l;for(;s=i.next(),s.done!==!0;)l=s.value,l.undirected===r&&(t[o++]=l.key);return t}function to(a,n,e,t){if(n.size===0)return;let r=e!=="mixed"&&e!==n.type,i=e==="undirected",o,s,l=!1,d=n._edges.values();for(;o=d.next(),o.done!==!0;){if(s=o.value,r&&s.undirected!==i)continue;let{key:c,attributes:h,source:u,target:f}=s;if(l=t(c,h,u.key,f.key,u.attributes,f.attributes,s.undirected),a&&l)return c}}function Vd(a,n){if(a.size===0)return rn();let e=n!=="mixed"&&n!==a.type,t=n==="undirected",r=a._edges.values();return{[Symbol.iterator](){return this},next(){let i,o;for(;;){if(i=r.next(),i.done)return i;if(o=i.value,!(e&&o.undirected!==t))break}return{value:{edge:o.key,attributes:o.attributes,source:o.source.key,target:o.target.key,sourceAttributes:o.source.attributes,targetAttributes:o.target.attributes,undirected:o.undirected},done:!1}}}}function mr(a,n,e,t,r,i){let o=n?Ud:Wd,s;if(e!=="undirected"&&(t!=="out"&&(s=o(a,r.in,i),a&&s)||t!=="in"&&(s=o(a,r.out,i,t?void 0:r.key),a&&s))||e!=="directed"&&(s=o(a,r.undirected,i),a&&s))return s}function Xd(a,n,e,t){let r=[];return mr(!1,a,n,e,t,function(i){r.push(i)}),r}function Yd(a,n,e){let t=rn();return a!=="undirected"&&(n!=="out"&&typeof e.in<"u"&&(t=ut(t,pr(e.in))),n!=="in"&&typeof e.out<"u"&&(t=ut(t,pr(e.out,n?void 0:e.key)))),a!=="directed"&&typeof e.undirected<"u"&&(t=ut(t,pr(e.undirected))),t}function br(a,n,e,t,r,i,o){let s=e?qd:Hd,l;if(n!=="undirected"&&(typeof r.in<"u"&&t!=="out"&&(l=s(a,r.in,i,o),a&&l)||typeof r.out<"u"&&t!=="in"&&(t||r.key!==i)&&(l=s(a,r.out,i,o),a&&l))||n!=="directed"&&typeof r.undirected<"u"&&(l=s(a,r.undirected,i,o),a&&l))return l}function Kd(a,n,e,t,r){let i=[];return br(!1,a,n,e,t,r,function(o){i.push(o)}),i}function Zd(a,n,e,t){let r=rn();return a!=="undirected"&&(typeof e.in<"u"&&n!=="out"&&t in e.in&&(r=ut(r,vr(e.in,t))),typeof e.out<"u"&&n!=="in"&&t in e.out&&(n||e.key!==t)&&(r=ut(r,vr(e.out,t)))),a!=="directed"&&typeof e.undirected<"u"&&t in e.undirected&&(r=ut(r,vr(e.undirected,t))),r}function Qd(a,n){let{name:e,type:t,direction:r}=n;a.prototype[e]=function(i,o){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return[];if(!arguments.length)return jd(this,t);if(arguments.length===1){i=""+i;let s=this._nodes.get(i);if(typeof s>"u")throw new $(`Graph.${e}: could not find the "${i}" node in the graph.`);return Xd(this.multi,t==="mixed"?this.type:t,r,s)}if(arguments.length===2){i=""+i,o=""+o;let s=this._nodes.get(i);if(!s)throw new $(`Graph.${e}:  could not find the "${i}" source node in the graph.`);if(!this._nodes.has(o))throw new $(`Graph.${e}:  could not find the "${o}" target node in the graph.`);return Kd(t,this.multi,r,s,o)}throw new q(`Graph.${e}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function Jd(a,n){let{name:e,type:t,direction:r}=n,i="forEach"+e[0].toUpperCase()+e.slice(1,-1);a.prototype[i]=function(d,c,h){if(!(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)){if(arguments.length===1)return h=d,to(!1,this,t,h);if(arguments.length===2){d=""+d,h=c;let u=this._nodes.get(d);if(typeof u>"u")throw new $(`Graph.${i}: could not find the "${d}" node in the graph.`);return mr(!1,this.multi,t==="mixed"?this.type:t,r,u,h)}if(arguments.length===3){d=""+d,c=""+c;let u=this._nodes.get(d);if(!u)throw new $(`Graph.${i}:  could not find the "${d}" source node in the graph.`);if(!this._nodes.has(c))throw new $(`Graph.${i}:  could not find the "${c}" target node in the graph.`);return br(!1,t,this.multi,r,u,c,h)}throw new q(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)}};let o="map"+e[0].toUpperCase()+e.slice(1);a.prototype[o]=function(){let d=Array.prototype.slice.call(arguments),c=d.pop(),h;if(d.length===0){let u=0;t!=="directed"&&(u+=this.undirectedSize),t!=="undirected"&&(u+=this.directedSize),h=new Array(u);let f=0;d.push((g,m,p,v,b,x,_)=>{h[f++]=c(g,m,p,v,b,x,_)})}else h=[],d.push((u,f,g,m,p,v,b)=>{h.push(c(u,f,g,m,p,v,b))});return this[i].apply(this,d),h};let s="filter"+e[0].toUpperCase()+e.slice(1);a.prototype[s]=function(){let d=Array.prototype.slice.call(arguments),c=d.pop(),h=[];return d.push((u,f,g,m,p,v,b)=>{c(u,f,g,m,p,v,b)&&h.push(u)}),this[i].apply(this,d),h};let l="reduce"+e[0].toUpperCase()+e.slice(1);a.prototype[l]=function(){let d=Array.prototype.slice.call(arguments);if(d.length<2||d.length>4)throw new q(`Graph.${l}: invalid number of arguments (expecting 2, 3 or 4 and got ${d.length}).`);if(typeof d[d.length-1]=="function"&&typeof d[d.length-2]!="function")throw new q(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let c,h;d.length===2?(c=d[0],h=d[1],d=[]):d.length===3?(c=d[1],h=d[2],d=[d[0]]):d.length===4&&(c=d[2],h=d[3],d=[d[0],d[1]]);let u=h;return d.push((f,g,m,p,v,b,x)=>{u=c(u,f,g,m,p,v,b,x)}),this[i].apply(this,d),u}}function ec(a,n){let{name:e,type:t,direction:r}=n,i="find"+e[0].toUpperCase()+e.slice(1,-1);a.prototype[i]=function(l,d,c){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return!1;if(arguments.length===1)return c=l,to(!0,this,t,c);if(arguments.length===2){l=""+l,c=d;let h=this._nodes.get(l);if(typeof h>"u")throw new $(`Graph.${i}: could not find the "${l}" node in the graph.`);return mr(!0,this.multi,t==="mixed"?this.type:t,r,h,c)}if(arguments.length===3){l=""+l,d=""+d;let h=this._nodes.get(l);if(!h)throw new $(`Graph.${i}:  could not find the "${l}" source node in the graph.`);if(!this._nodes.has(d))throw new $(`Graph.${i}:  could not find the "${d}" target node in the graph.`);return br(!0,t,this.multi,r,h,d,c)}throw new q(`Graph.${i}: too many arguments (expecting 1, 2 or 3 and got ${arguments.length}).`)};let o="some"+e[0].toUpperCase()+e.slice(1,-1);a.prototype[o]=function(){let l=Array.prototype.slice.call(arguments),d=l.pop();return l.push((h,u,f,g,m,p,v)=>d(h,u,f,g,m,p,v)),!!this[i].apply(this,l)};let s="every"+e[0].toUpperCase()+e.slice(1,-1);a.prototype[s]=function(){let l=Array.prototype.slice.call(arguments),d=l.pop();return l.push((h,u,f,g,m,p,v)=>!d(h,u,f,g,m,p,v)),!this[i].apply(this,l)}}function tc(a,n){let{name:e,type:t,direction:r}=n,i=e.slice(0,-1)+"Entries";a.prototype[i]=function(o,s){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return rn();if(!arguments.length)return Vd(this,t);if(arguments.length===1){o=""+o;let l=this._nodes.get(o);if(!l)throw new $(`Graph.${i}: could not find the "${o}" node in the graph.`);return Yd(t,r,l)}if(arguments.length===2){o=""+o,s=""+s;let l=this._nodes.get(o);if(!l)throw new $(`Graph.${i}:  could not find the "${o}" source node in the graph.`);if(!this._nodes.has(s))throw new $(`Graph.${i}:  could not find the "${s}" target node in the graph.`);return Zd(t,r,l,s)}throw new q(`Graph.${i}: too many arguments (expecting 0, 1 or 2 and got ${arguments.length}).`)}}function nc(a){$d.forEach(n=>{Qd(a,n),Jd(a,n),ec(a,n),tc(a,n)})}var ac=[{name:"neighbors",type:"mixed"},{name:"inNeighbors",type:"directed",direction:"in"},{name:"outNeighbors",type:"directed",direction:"out"},{name:"inboundNeighbors",type:"mixed",direction:"in"},{name:"outboundNeighbors",type:"mixed",direction:"out"},{name:"directedNeighbors",type:"directed"},{name:"undirectedNeighbors",type:"undirected"}];function pa(){this.A=null,this.B=null}pa.prototype.wrap=function(a){this.A===null?this.A=a:this.B===null&&(this.B=a)};pa.prototype.has=function(a){return this.A!==null&&a in this.A||this.B!==null&&a in this.B};function Pn(a,n,e,t,r){for(let i in t){let o=t[i],s=o.source,l=o.target,d=s===e?l:s;if(n&&n.has(d.key))continue;let c=r(d.key,d.attributes);if(a&&c)return d.key}}function yr(a,n,e,t,r){if(n!=="mixed"){if(n==="undirected")return Pn(a,null,t,t.undirected,r);if(typeof e=="string")return Pn(a,null,t,t[e],r)}let i=new pa,o;if(n!=="undirected"){if(e!=="out"){if(o=Pn(a,null,t,t.in,r),a&&o)return o;i.wrap(t.in)}if(e!=="in"){if(o=Pn(a,i,t,t.out,r),a&&o)return o;i.wrap(t.out)}}if(n!=="directed"&&(o=Pn(a,i,t,t.undirected,r),a&&o))return o}function rc(a,n,e){if(a!=="mixed"){if(a==="undirected")return Object.keys(e.undirected);if(typeof n=="string")return Object.keys(e[n])}let t=[];return yr(!1,a,n,e,function(r){t.push(r)}),t}function Fn(a,n,e){let t=Object.keys(e),r=t.length,i=0;return{[Symbol.iterator](){return this},next(){let o=null;do{if(i>=r)return a&&a.wrap(e),{done:!0};let s=e[t[i++]],l=s.source,d=s.target;if(o=l===n?d:l,a&&a.has(o.key)){o=null;continue}}while(o===null);return{done:!1,value:{neighbor:o.key,attributes:o.attributes}}}}}function ic(a,n,e){if(a!=="mixed"){if(a==="undirected")return Fn(null,e,e.undirected);if(typeof n=="string")return Fn(null,e,e[n])}let t=rn(),r=new pa;return a!=="undirected"&&(n!=="out"&&(t=ut(t,Fn(r,e,e.in))),n!=="in"&&(t=ut(t,Fn(r,e,e.out)))),a!=="directed"&&(t=ut(t,Fn(r,e,e.undirected))),t}function oc(a,n){let{name:e,type:t,direction:r}=n;a.prototype[e]=function(i){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return[];i=""+i;let o=this._nodes.get(i);if(typeof o>"u")throw new $(`Graph.${e}: could not find the "${i}" node in the graph.`);return rc(t==="mixed"?this.type:t,r,o)}}function sc(a,n){let{name:e,type:t,direction:r}=n,i="forEach"+e[0].toUpperCase()+e.slice(1,-1);a.prototype[i]=function(d,c){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return;d=""+d;let h=this._nodes.get(d);if(typeof h>"u")throw new $(`Graph.${i}: could not find the "${d}" node in the graph.`);yr(!1,t==="mixed"?this.type:t,r,h,c)};let o="map"+e[0].toUpperCase()+e.slice(1);a.prototype[o]=function(d,c){let h=[];return this[i](d,(u,f)=>{h.push(c(u,f))}),h};let s="filter"+e[0].toUpperCase()+e.slice(1);a.prototype[s]=function(d,c){let h=[];return this[i](d,(u,f)=>{c(u,f)&&h.push(u)}),h};let l="reduce"+e[0].toUpperCase()+e.slice(1);a.prototype[l]=function(d,c,h){if(arguments.length<3)throw new q(`Graph.${l}: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.`);let u=h;return this[i](d,(f,g)=>{u=c(u,f,g)}),u}}function lc(a,n){let{name:e,type:t,direction:r}=n,i=e[0].toUpperCase()+e.slice(1,-1),o="find"+i;a.prototype[o]=function(d,c){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return;d=""+d;let h=this._nodes.get(d);if(typeof h>"u")throw new $(`Graph.${o}: could not find the "${d}" node in the graph.`);return yr(!0,t==="mixed"?this.type:t,r,h,c)};let s="some"+i;a.prototype[s]=function(d,c){return!!this[o](d,c)};let l="every"+i;a.prototype[l]=function(d,c){return!this[o](d,(u,f)=>!c(u,f))}}function dc(a,n){let{name:e,type:t,direction:r}=n,i=e.slice(0,-1)+"Entries";a.prototype[i]=function(o){if(t!=="mixed"&&this.type!=="mixed"&&t!==this.type)return rn();o=""+o;let s=this._nodes.get(o);if(typeof s>"u")throw new $(`Graph.${i}: could not find the "${o}" node in the graph.`);return ic(t==="mixed"?this.type:t,r,s)}}function cc(a){ac.forEach(n=>{oc(a,n),sc(a,n),lc(a,n),dc(a,n)})}function da(a,n,e,t,r){let i=t._nodes.values(),o=t.type,s,l,d,c,h,u,f;for(;s=i.next(),s.done!==!0;){let g=!1;if(l=s.value,o!=="undirected"){c=l.out;for(d in c){h=c[d];do{if(u=h.target,g=!0,f=r(l.key,u.key,l.attributes,u.attributes,h.key,h.attributes,h.undirected),a&&f)return h;h=h.next}while(h)}}if(o!=="directed"){c=l.undirected;for(d in c)if(!(n&&l.key>d)){h=c[d];do{if(u=h.target,u.key!==d&&(u=h.source),g=!0,f=r(l.key,u.key,l.attributes,u.attributes,h.key,h.attributes,h.undirected),a&&f)return h;h=h.next}while(h)}}if(e&&!g&&(f=r(l.key,null,l.attributes,null,null,null,null),a&&f))return null}}function uc(a,n){let e={key:a};return Xi(n.attributes)||(e.attributes=ye({},n.attributes)),e}function hc(a,n,e){let t={key:n,source:e.source.key,target:e.target.key};return Xi(e.attributes)||(t.attributes=ye({},e.attributes)),a==="mixed"&&e.undirected&&(t.undirected=!0),t}function fc(a){if(!Ae(a))throw new q('Graph.import: invalid serialized node. A serialized node should be a plain object with at least a "key" property.');if(!("key"in a))throw new q("Graph.import: serialized node is missing its key.");if("attributes"in a&&(!Ae(a.attributes)||a.attributes===null))throw new q("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.")}function gc(a){if(!Ae(a))throw new q('Graph.import: invalid serialized edge. A serialized edge should be a plain object with at least a "source" & "target" property.');if(!("source"in a))throw new q("Graph.import: serialized edge is missing its source.");if(!("target"in a))throw new q("Graph.import: serialized edge is missing its target.");if("attributes"in a&&(!Ae(a.attributes)||a.attributes===null))throw new q("Graph.import: invalid attributes. Attributes should be a plain object, null or omitted.");if("undirected"in a&&typeof a.undirected!="boolean")throw new q("Graph.import: invalid undirectedness information. Undirected should be boolean or omitted.")}var pc=md(),vc=new Set(["directed","undirected","mixed"]),qi=new Set(["domain","_events","_eventsCount","_maxListeners"]),mc=[{name:a=>`${a}Edge`,generateKey:!0},{name:a=>`${a}DirectedEdge`,generateKey:!0,type:"directed"},{name:a=>`${a}UndirectedEdge`,generateKey:!0,type:"undirected"},{name:a=>`${a}EdgeWithKey`},{name:a=>`${a}DirectedEdgeWithKey`,type:"directed"},{name:a=>`${a}UndirectedEdgeWithKey`,type:"undirected"}],bc={allowSelfLoops:!0,multi:!1,type:"mixed"};function yc(a,n,e){if(e&&!Ae(e))throw new q(`Graph.addNode: invalid attributes. Expecting an object but got "${e}"`);if(n=""+n,e=e||{},a._nodes.has(n))throw new X(`Graph.addNode: the "${n}" node already exist in the graph.`);let t=new a.NodeDataClass(n,e);return a._nodes.set(n,t),a.emit("nodeAdded",{key:n,attributes:e}),t}function ji(a,n,e){let t=new a.NodeDataClass(n,e);return a._nodes.set(n,t),a.emit("nodeAdded",{key:n,attributes:e}),t}function no(a,n,e,t,r,i,o,s){if(!t&&a.type==="undirected")throw new X(`Graph.${n}: you cannot add a directed edge to an undirected graph. Use the #.addEdge or #.addUndirectedEdge instead.`);if(t&&a.type==="directed")throw new X(`Graph.${n}: you cannot add an undirected edge to a directed graph. Use the #.addEdge or #.addDirectedEdge instead.`);if(s&&!Ae(s))throw new q(`Graph.${n}: invalid attributes. Expecting an object but got "${s}"`);if(i=""+i,o=""+o,s=s||{},!a.allowSelfLoops&&i===o)throw new X(`Graph.${n}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let l=a._nodes.get(i),d=a._nodes.get(o);if(!l)throw new $(`Graph.${n}: source node "${i}" not found.`);if(!d)throw new $(`Graph.${n}: target node "${o}" not found.`);let c={key:null,undirected:t,source:i,target:o,attributes:s};if(e)r=a._edgeKeyGenerator();else if(r=""+r,a._edges.has(r))throw new X(`Graph.${n}: the "${r}" edge already exists in the graph.`);if(!a.multi&&(t?typeof l.undirected[o]<"u":typeof l.out[o]<"u"))throw new X(`Graph.${n}: an edge linking "${i}" to "${o}" already exists. If you really want to add multiple edges linking those nodes, you should create a multi graph by using the 'multi' option.`);let h=new on(t,r,l,d,s);a._edges.set(r,h);let u=i===o;return t?(l.undirectedDegree++,d.undirectedDegree++,u&&(l.undirectedLoops++,a._undirectedSelfLoopCount++)):(l.outDegree++,d.inDegree++,u&&(l.directedLoops++,a._directedSelfLoopCount++)),a.multi?h.attachMulti():h.attach(),t?a._undirectedSize++:a._directedSize++,c.key=r,a.emit("edgeAdded",c),r}function xc(a,n,e,t,r,i,o,s,l){if(!t&&a.type==="undirected")throw new X(`Graph.${n}: you cannot merge/update a directed edge to an undirected graph. Use the #.mergeEdge/#.updateEdge or #.addUndirectedEdge instead.`);if(t&&a.type==="directed")throw new X(`Graph.${n}: you cannot merge/update an undirected edge to a directed graph. Use the #.mergeEdge/#.updateEdge or #.addDirectedEdge instead.`);if(s){if(l){if(typeof s!="function")throw new q(`Graph.${n}: invalid updater function. Expecting a function but got "${s}"`)}else if(!Ae(s))throw new q(`Graph.${n}: invalid attributes. Expecting an object but got "${s}"`)}i=""+i,o=""+o;let d;if(l&&(d=s,s=void 0),!a.allowSelfLoops&&i===o)throw new X(`Graph.${n}: source & target are the same ("${i}"), thus creating a loop explicitly forbidden by this graph 'allowSelfLoops' option set to false.`);let c=a._nodes.get(i),h=a._nodes.get(o),u,f;if(!e&&(u=a._edges.get(r),u)){if((u.source.key!==i||u.target.key!==o)&&(!t||u.source.key!==o||u.target.key!==i))throw new X(`Graph.${n}: inconsistency detected when attempting to merge the "${r}" edge with "${i}" source & "${o}" target vs. ("${u.source.key}", "${u.target.key}").`);f=u}if(!f&&!a.multi&&c&&(f=t?c.undirected[o]:c.out[o]),f){let b=[f.key,!1,!1,!1];if(l?!d:!s)return b;if(l){let x=f.attributes;f.attributes=d(x),a.emit("edgeAttributesUpdated",{type:"replace",key:f.key,attributes:f.attributes})}else ye(f.attributes,s),a.emit("edgeAttributesUpdated",{type:"merge",key:f.key,attributes:f.attributes,data:s});return b}s=s||{},l&&d&&(s=d(s));let g={key:null,undirected:t,source:i,target:o,attributes:s};if(e)r=a._edgeKeyGenerator();else if(r=""+r,a._edges.has(r))throw new X(`Graph.${n}: the "${r}" edge already exists in the graph.`);let m=!1,p=!1;c||(c=ji(a,i,{}),m=!0,i===o&&(h=c,p=!0)),h||(h=ji(a,o,{}),p=!0),u=new on(t,r,c,h,s),a._edges.set(r,u);let v=i===o;return t?(c.undirectedDegree++,h.undirectedDegree++,v&&(c.undirectedLoops++,a._undirectedSelfLoopCount++)):(c.outDegree++,h.inDegree++,v&&(c.directedLoops++,a._directedSelfLoopCount++)),a.multi?u.attachMulti():u.attach(),t?a._undirectedSize++:a._directedSize++,g.key=r,a.emit("edgeAdded",g),[r,!0,m,p]}function an(a,n){a._edges.delete(n.key);let{source:e,target:t,attributes:r}=n,i=n.undirected,o=e===t;i?(e.undirectedDegree--,t.undirectedDegree--,o&&(e.undirectedLoops--,a._undirectedSelfLoopCount--)):(e.outDegree--,t.inDegree--,o&&(e.directedLoops--,a._directedSelfLoopCount--)),a.multi?n.detachMulti():n.detach(),i?a._undirectedSize--:a._directedSize--,a.emit("edgeDropped",{key:n.key,attributes:r,source:e.key,target:t.key,undirected:i})}var se=class a extends Vi.EventEmitter{constructor(n){if(super(),n=ye({},bc,n),typeof n.multi!="boolean")throw new q(`Graph.constructor: invalid 'multi' option. Expecting a boolean but got "${n.multi}".`);if(!vc.has(n.type))throw new q(`Graph.constructor: invalid 'type' option. Should be one of "mixed", "directed" or "undirected" but got "${n.type}".`);if(typeof n.allowSelfLoops!="boolean")throw new q(`Graph.constructor: invalid 'allowSelfLoops' option. Expecting a boolean but got "${n.allowSelfLoops}".`);let e=n.type==="mixed"?Yi:n.type==="directed"?Ki:Zi;He(this,"NodeDataClass",e);let t="geid_"+pc()+"_",r=0,i=()=>{let o;do o=t+r++;while(this._edges.has(o));return o};He(this,"_attributes",{}),He(this,"_nodes",new Map),He(this,"_edges",new Map),He(this,"_directedSize",0),He(this,"_undirectedSize",0),He(this,"_directedSelfLoopCount",0),He(this,"_undirectedSelfLoopCount",0),He(this,"_edgeKeyGenerator",i),He(this,"_options",n),qi.forEach(o=>He(this,o,this[o])),et(this,"order",()=>this._nodes.size),et(this,"size",()=>this._edges.size),et(this,"directedSize",()=>this._directedSize),et(this,"undirectedSize",()=>this._undirectedSize),et(this,"selfLoopCount",()=>this._directedSelfLoopCount+this._undirectedSelfLoopCount),et(this,"directedSelfLoopCount",()=>this._directedSelfLoopCount),et(this,"undirectedSelfLoopCount",()=>this._undirectedSelfLoopCount),et(this,"multi",this._options.multi),et(this,"type",this._options.type),et(this,"allowSelfLoops",this._options.allowSelfLoops),et(this,"implementation",()=>"graphology")}_resetInstanceCounters(){this._directedSize=0,this._undirectedSize=0,this._directedSelfLoopCount=0,this._undirectedSelfLoopCount=0}hasNode(n){return this._nodes.has(""+n)}hasDirectedEdge(n,e){if(this.type==="undirected")return!1;if(arguments.length===1){let t=""+n,r=this._edges.get(t);return!!r&&!r.undirected}else if(arguments.length===2){n=""+n,e=""+e;let t=this._nodes.get(n);return t?t.out.hasOwnProperty(e):!1}throw new q(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasUndirectedEdge(n,e){if(this.type==="directed")return!1;if(arguments.length===1){let t=""+n,r=this._edges.get(t);return!!r&&r.undirected}else if(arguments.length===2){n=""+n,e=""+e;let t=this._nodes.get(n);return t?t.undirected.hasOwnProperty(e):!1}throw new q(`Graph.hasDirectedEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}hasEdge(n,e){if(arguments.length===1){let t=""+n;return this._edges.has(t)}else if(arguments.length===2){n=""+n,e=""+e;let t=this._nodes.get(n);return t?typeof t.out<"u"&&t.out.hasOwnProperty(e)||typeof t.undirected<"u"&&t.undirected.hasOwnProperty(e):!1}throw new q(`Graph.hasEdge: invalid arity (${arguments.length}, instead of 1 or 2). You can either ask for an edge id or for the existence of an edge between a source & a target.`)}directedEdge(n,e){if(this.type==="undirected")return;if(n=""+n,e=""+e,this.multi)throw new X("Graph.directedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.directedEdges instead.");let t=this._nodes.get(n);if(!t)throw new $(`Graph.directedEdge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(e))throw new $(`Graph.directedEdge: could not find the "${e}" target node in the graph.`);let r=t.out&&t.out[e]||void 0;if(r)return r.key}undirectedEdge(n,e){if(this.type==="directed")return;if(n=""+n,e=""+e,this.multi)throw new X("Graph.undirectedEdge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.undirectedEdges instead.");let t=this._nodes.get(n);if(!t)throw new $(`Graph.undirectedEdge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(e))throw new $(`Graph.undirectedEdge: could not find the "${e}" target node in the graph.`);let r=t.undirected&&t.undirected[e]||void 0;if(r)return r.key}edge(n,e){if(this.multi)throw new X("Graph.edge: this method is irrelevant with multigraphs since there might be multiple edges between source & target. See #.edges instead.");n=""+n,e=""+e;let t=this._nodes.get(n);if(!t)throw new $(`Graph.edge: could not find the "${n}" source node in the graph.`);if(!this._nodes.has(e))throw new $(`Graph.edge: could not find the "${e}" target node in the graph.`);let r=t.out&&t.out[e]||t.undirected&&t.undirected[e]||void 0;if(r)return r.key}areDirectedNeighbors(n,e){n=""+n,e=""+e;let t=this._nodes.get(n);if(!t)throw new $(`Graph.areDirectedNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:e in t.in||e in t.out}areOutNeighbors(n,e){n=""+n,e=""+e;let t=this._nodes.get(n);if(!t)throw new $(`Graph.areOutNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:e in t.out}areInNeighbors(n,e){n=""+n,e=""+e;let t=this._nodes.get(n);if(!t)throw new $(`Graph.areInNeighbors: could not find the "${n}" node in the graph.`);return this.type==="undirected"?!1:e in t.in}areUndirectedNeighbors(n,e){n=""+n,e=""+e;let t=this._nodes.get(n);if(!t)throw new $(`Graph.areUndirectedNeighbors: could not find the "${n}" node in the graph.`);return this.type==="directed"?!1:e in t.undirected}areNeighbors(n,e){n=""+n,e=""+e;let t=this._nodes.get(n);if(!t)throw new $(`Graph.areNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&(e in t.in||e in t.out)||this.type!=="directed"&&e in t.undirected}areInboundNeighbors(n,e){n=""+n,e=""+e;let t=this._nodes.get(n);if(!t)throw new $(`Graph.areInboundNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&e in t.in||this.type!=="directed"&&e in t.undirected}areOutboundNeighbors(n,e){n=""+n,e=""+e;let t=this._nodes.get(n);if(!t)throw new $(`Graph.areOutboundNeighbors: could not find the "${n}" node in the graph.`);return this.type!=="undirected"&&e in t.out||this.type!=="directed"&&e in t.undirected}inDegree(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new $(`Graph.inDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:e.inDegree}outDegree(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new $(`Graph.outDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:e.outDegree}directedDegree(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new $(`Graph.directedDegree: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:e.inDegree+e.outDegree}undirectedDegree(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new $(`Graph.undirectedDegree: could not find the "${n}" node in the graph.`);return this.type==="directed"?0:e.undirectedDegree}inboundDegree(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new $(`Graph.inboundDegree: could not find the "${n}" node in the graph.`);let t=0;return this.type!=="directed"&&(t+=e.undirectedDegree),this.type!=="undirected"&&(t+=e.inDegree),t}outboundDegree(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new $(`Graph.outboundDegree: could not find the "${n}" node in the graph.`);let t=0;return this.type!=="directed"&&(t+=e.undirectedDegree),this.type!=="undirected"&&(t+=e.outDegree),t}degree(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new $(`Graph.degree: could not find the "${n}" node in the graph.`);let t=0;return this.type!=="directed"&&(t+=e.undirectedDegree),this.type!=="undirected"&&(t+=e.inDegree+e.outDegree),t}inDegreeWithoutSelfLoops(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new $(`Graph.inDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:e.inDegree-e.directedLoops}outDegreeWithoutSelfLoops(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new $(`Graph.outDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:e.outDegree-e.directedLoops}directedDegreeWithoutSelfLoops(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new $(`Graph.directedDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="undirected"?0:e.inDegree+e.outDegree-e.directedLoops*2}undirectedDegreeWithoutSelfLoops(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new $(`Graph.undirectedDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);return this.type==="directed"?0:e.undirectedDegree-e.undirectedLoops*2}inboundDegreeWithoutSelfLoops(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new $(`Graph.inboundDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let t=0,r=0;return this.type!=="directed"&&(t+=e.undirectedDegree,r+=e.undirectedLoops*2),this.type!=="undirected"&&(t+=e.inDegree,r+=e.directedLoops),t-r}outboundDegreeWithoutSelfLoops(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new $(`Graph.outboundDegreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let t=0,r=0;return this.type!=="directed"&&(t+=e.undirectedDegree,r+=e.undirectedLoops*2),this.type!=="undirected"&&(t+=e.outDegree,r+=e.directedLoops),t-r}degreeWithoutSelfLoops(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new $(`Graph.degreeWithoutSelfLoops: could not find the "${n}" node in the graph.`);let t=0,r=0;return this.type!=="directed"&&(t+=e.undirectedDegree,r+=e.undirectedLoops*2),this.type!=="undirected"&&(t+=e.inDegree+e.outDegree,r+=e.directedLoops*2),t-r}source(n){n=""+n;let e=this._edges.get(n);if(!e)throw new $(`Graph.source: could not find the "${n}" edge in the graph.`);return e.source.key}target(n){n=""+n;let e=this._edges.get(n);if(!e)throw new $(`Graph.target: could not find the "${n}" edge in the graph.`);return e.target.key}extremities(n){n=""+n;let e=this._edges.get(n);if(!e)throw new $(`Graph.extremities: could not find the "${n}" edge in the graph.`);return[e.source.key,e.target.key]}opposite(n,e){n=""+n,e=""+e;let t=this._edges.get(e);if(!t)throw new $(`Graph.opposite: could not find the "${e}" edge in the graph.`);let r=t.source.key,i=t.target.key;if(n===r)return i;if(n===i)return r;throw new $(`Graph.opposite: the "${n}" node is not attached to the "${e}" edge (${r}, ${i}).`)}hasExtremity(n,e){n=""+n,e=""+e;let t=this._edges.get(n);if(!t)throw new $(`Graph.hasExtremity: could not find the "${n}" edge in the graph.`);return t.source.key===e||t.target.key===e}isUndirected(n){n=""+n;let e=this._edges.get(n);if(!e)throw new $(`Graph.isUndirected: could not find the "${n}" edge in the graph.`);return e.undirected}isDirected(n){n=""+n;let e=this._edges.get(n);if(!e)throw new $(`Graph.isDirected: could not find the "${n}" edge in the graph.`);return!e.undirected}isSelfLoop(n){n=""+n;let e=this._edges.get(n);if(!e)throw new $(`Graph.isSelfLoop: could not find the "${n}" edge in the graph.`);return e.source===e.target}addNode(n,e){return yc(this,n,e).key}mergeNode(n,e){if(e&&!Ae(e))throw new q(`Graph.mergeNode: invalid attributes. Expecting an object but got "${e}"`);n=""+n,e=e||{};let t=this._nodes.get(n);return t?(e&&(ye(t.attributes,e),this.emit("nodeAttributesUpdated",{type:"merge",key:n,attributes:t.attributes,data:e})),[n,!1]):(t=new this.NodeDataClass(n,e),this._nodes.set(n,t),this.emit("nodeAdded",{key:n,attributes:e}),[n,!0])}updateNode(n,e){if(e&&typeof e!="function")throw new q(`Graph.updateNode: invalid updater function. Expecting a function but got "${e}"`);n=""+n;let t=this._nodes.get(n);if(t){if(e){let i=t.attributes;t.attributes=e(i),this.emit("nodeAttributesUpdated",{type:"replace",key:n,attributes:t.attributes})}return[n,!1]}let r=e?e({}):{};return t=new this.NodeDataClass(n,r),this._nodes.set(n,t),this.emit("nodeAdded",{key:n,attributes:r}),[n,!0]}dropNode(n){n=""+n;let e=this._nodes.get(n);if(!e)throw new $(`Graph.dropNode: could not find the "${n}" node in the graph.`);let t;if(this.type!=="undirected"){for(let r in e.out){t=e.out[r];do an(this,t),t=t.next;while(t)}for(let r in e.in){t=e.in[r];do an(this,t),t=t.next;while(t)}}if(this.type!=="directed")for(let r in e.undirected){t=e.undirected[r];do an(this,t),t=t.next;while(t)}this._nodes.delete(n),this.emit("nodeDropped",{key:n,attributes:e.attributes})}dropEdge(n){let e;if(arguments.length>1){let t=""+arguments[0],r=""+arguments[1];if(e=qe(this,t,r,this.type),!e)throw new $(`Graph.dropEdge: could not find the "${t}" -> "${r}" edge in the graph.`)}else if(n=""+n,e=this._edges.get(n),!e)throw new $(`Graph.dropEdge: could not find the "${n}" edge in the graph.`);return an(this,e),this}dropDirectedEdge(n,e){if(arguments.length<2)throw new X("Graph.dropDirectedEdge: it does not make sense to try and drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new X("Graph.dropDirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");n=""+n,e=""+e;let t=qe(this,n,e,"directed");if(!t)throw new $(`Graph.dropDirectedEdge: could not find a "${n}" -> "${e}" edge in the graph.`);return an(this,t),this}dropUndirectedEdge(n,e){if(arguments.length<2)throw new X("Graph.dropUndirectedEdge: it does not make sense to drop a directed edge by key. What if the edge with this key is undirected? Use #.dropEdge for this purpose instead.");if(this.multi)throw new X("Graph.dropUndirectedEdge: cannot use a {source,target} combo when dropping an edge in a MultiGraph since we cannot infer the one you want to delete as there could be multiple ones.");let t=qe(this,n,e,"undirected");if(!t)throw new $(`Graph.dropUndirectedEdge: could not find a "${n}" -> "${e}" edge in the graph.`);return an(this,t),this}clear(){this._edges.clear(),this._nodes.clear(),this._resetInstanceCounters(),this.emit("cleared")}clearEdges(){let n=this._nodes.values(),e;for(;e=n.next(),e.done!==!0;)e.value.clear();this._edges.clear(),this._resetInstanceCounters(),this.emit("edgesCleared")}getAttribute(n){return this._attributes[n]}getAttributes(){return this._attributes}hasAttribute(n){return this._attributes.hasOwnProperty(n)}setAttribute(n,e){return this._attributes[n]=e,this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:n}),this}updateAttribute(n,e){if(typeof e!="function")throw new q("Graph.updateAttribute: updater should be a function.");let t=this._attributes[n];return this._attributes[n]=e(t),this.emit("attributesUpdated",{type:"set",attributes:this._attributes,name:n}),this}removeAttribute(n){return delete this._attributes[n],this.emit("attributesUpdated",{type:"remove",attributes:this._attributes,name:n}),this}replaceAttributes(n){if(!Ae(n))throw new q("Graph.replaceAttributes: provided attributes are not a plain object.");return this._attributes=n,this.emit("attributesUpdated",{type:"replace",attributes:this._attributes}),this}mergeAttributes(n){if(!Ae(n))throw new q("Graph.mergeAttributes: provided attributes are not a plain object.");return ye(this._attributes,n),this.emit("attributesUpdated",{type:"merge",attributes:this._attributes,data:n}),this}updateAttributes(n){if(typeof n!="function")throw new q("Graph.updateAttributes: provided updater is not a function.");return this._attributes=n(this._attributes),this.emit("attributesUpdated",{type:"update",attributes:this._attributes}),this}updateEachNodeAttributes(n,e){if(typeof n!="function")throw new q("Graph.updateEachNodeAttributes: expecting an updater function.");if(e&&!Hi(e))throw new q("Graph.updateEachNodeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let t=this._nodes.values(),r,i;for(;r=t.next(),r.done!==!0;)i=r.value,i.attributes=n(i.key,i.attributes);this.emit("eachNodeAttributesUpdated",{hints:e||null})}updateEachEdgeAttributes(n,e){if(typeof n!="function")throw new q("Graph.updateEachEdgeAttributes: expecting an updater function.");if(e&&!Hi(e))throw new q("Graph.updateEachEdgeAttributes: invalid hints. Expecting an object having the following shape: {attributes?: [string]}");let t=this._edges.values(),r,i,o,s;for(;r=t.next(),r.done!==!0;)i=r.value,o=i.source,s=i.target,i.attributes=n(i.key,i.attributes,o.key,s.key,o.attributes,s.attributes,i.undirected);this.emit("eachEdgeAttributesUpdated",{hints:e||null})}forEachAdjacencyEntry(n){if(typeof n!="function")throw new q("Graph.forEachAdjacencyEntry: expecting a callback.");da(!1,!1,!1,this,n)}forEachAdjacencyEntryWithOrphans(n){if(typeof n!="function")throw new q("Graph.forEachAdjacencyEntryWithOrphans: expecting a callback.");da(!1,!1,!0,this,n)}forEachAssymetricAdjacencyEntry(n){if(typeof n!="function")throw new q("Graph.forEachAssymetricAdjacencyEntry: expecting a callback.");da(!1,!0,!1,this,n)}forEachAssymetricAdjacencyEntryWithOrphans(n){if(typeof n!="function")throw new q("Graph.forEachAssymetricAdjacencyEntryWithOrphans: expecting a callback.");da(!1,!0,!0,this,n)}nodes(){return Array.from(this._nodes.keys())}forEachNode(n){if(typeof n!="function")throw new q("Graph.forEachNode: expecting a callback.");let e=this._nodes.values(),t,r;for(;t=e.next(),t.done!==!0;)r=t.value,n(r.key,r.attributes)}findNode(n){if(typeof n!="function")throw new q("Graph.findNode: expecting a callback.");let e=this._nodes.values(),t,r;for(;t=e.next(),t.done!==!0;)if(r=t.value,n(r.key,r.attributes))return r.key}mapNodes(n){if(typeof n!="function")throw new q("Graph.mapNode: expecting a callback.");let e=this._nodes.values(),t,r,i=new Array(this.order),o=0;for(;t=e.next(),t.done!==!0;)r=t.value,i[o++]=n(r.key,r.attributes);return i}someNode(n){if(typeof n!="function")throw new q("Graph.someNode: expecting a callback.");let e=this._nodes.values(),t,r;for(;t=e.next(),t.done!==!0;)if(r=t.value,n(r.key,r.attributes))return!0;return!1}everyNode(n){if(typeof n!="function")throw new q("Graph.everyNode: expecting a callback.");let e=this._nodes.values(),t,r;for(;t=e.next(),t.done!==!0;)if(r=t.value,!n(r.key,r.attributes))return!1;return!0}filterNodes(n){if(typeof n!="function")throw new q("Graph.filterNodes: expecting a callback.");let e=this._nodes.values(),t,r,i=[];for(;t=e.next(),t.done!==!0;)r=t.value,n(r.key,r.attributes)&&i.push(r.key);return i}reduceNodes(n,e){if(typeof n!="function")throw new q("Graph.reduceNodes: expecting a callback.");if(arguments.length<2)throw new q("Graph.reduceNodes: missing initial value. You must provide it because the callback takes more than one argument and we cannot infer the initial value from the first iteration, as you could with a simple array.");let t=e,r=this._nodes.values(),i,o;for(;i=r.next(),i.done!==!0;)o=i.value,t=n(t,o.key,o.attributes);return t}nodeEntries(){let n=this._nodes.values();return{[Symbol.iterator](){return this},next(){let e=n.next();if(e.done)return e;let t=e.value;return{value:{node:t.key,attributes:t.attributes},done:!1}}}}export(){let n=new Array(this._nodes.size),e=0;this._nodes.forEach((r,i)=>{n[e++]=uc(i,r)});let t=new Array(this._edges.size);return e=0,this._edges.forEach((r,i)=>{t[e++]=hc(this.type,i,r)}),{options:{type:this.type,multi:this.multi,allowSelfLoops:this.allowSelfLoops},attributes:this.getAttributes(),nodes:n,edges:t}}import(n,e=!1){if(n instanceof a)return n.forEachNode((l,d)=>{e?this.mergeNode(l,d):this.addNode(l,d)}),n.forEachEdge((l,d,c,h,u,f,g)=>{e?g?this.mergeUndirectedEdgeWithKey(l,c,h,d):this.mergeDirectedEdgeWithKey(l,c,h,d):g?this.addUndirectedEdgeWithKey(l,c,h,d):this.addDirectedEdgeWithKey(l,c,h,d)}),this;if(!Ae(n))throw new q("Graph.import: invalid argument. Expecting a serialized graph or, alternatively, a Graph instance.");if(n.attributes){if(!Ae(n.attributes))throw new q("Graph.import: invalid attributes. Expecting a plain object.");e?this.mergeAttributes(n.attributes):this.replaceAttributes(n.attributes)}let t,r,i,o,s;if(n.nodes){if(i=n.nodes,!Array.isArray(i))throw new q("Graph.import: invalid nodes. Expecting an array.");for(t=0,r=i.length;t<r;t++){o=i[t],fc(o);let{key:l,attributes:d}=o;e?this.mergeNode(l,d):this.addNode(l,d)}}if(n.edges){let l=!1;if(this.type==="undirected"&&(l=!0),i=n.edges,!Array.isArray(i))throw new q("Graph.import: invalid edges. Expecting an array.");for(t=0,r=i.length;t<r;t++){s=i[t],gc(s);let{source:d,target:c,attributes:h,undirected:u=l}=s,f;"key"in s?(f=e?u?this.mergeUndirectedEdgeWithKey:this.mergeDirectedEdgeWithKey:u?this.addUndirectedEdgeWithKey:this.addDirectedEdgeWithKey,f.call(this,s.key,d,c,h)):(f=e?u?this.mergeUndirectedEdge:this.mergeDirectedEdge:u?this.addUndirectedEdge:this.addDirectedEdge,f.call(this,d,c,h))}}return this}nullCopy(n){let e=new a(ye({},this._options,n));return e.replaceAttributes(ye({},this.getAttributes())),e}emptyCopy(n){let e=this.nullCopy(n);return this._nodes.forEach((t,r)=>{let i=ye({},t.attributes);t=new e.NodeDataClass(r,i),e._nodes.set(r,t)}),e}copy(n){if(n=n||{},typeof n.type=="string"&&n.type!==this.type&&n.type!=="mixed")throw new X(`Graph.copy: cannot create an incompatible copy from "${this.type}" type to "${n.type}" because this would mean losing information about the current graph.`);if(typeof n.multi=="boolean"&&n.multi!==this.multi&&n.multi!==!0)throw new X("Graph.copy: cannot create an incompatible copy by downgrading a multi graph to a simple one because this would mean losing information about the current graph.");if(typeof n.allowSelfLoops=="boolean"&&n.allowSelfLoops!==this.allowSelfLoops&&n.allowSelfLoops!==!0)throw new X("Graph.copy: cannot create an incompatible copy from a graph allowing self loops to one that does not because this would mean losing information about the current graph.");let e=this.emptyCopy(n),t=this._edges.values(),r,i;for(;r=t.next(),r.done!==!0;)i=r.value,no(e,"copy",!1,i.undirected,i.key,i.source.key,i.target.key,ye({},i.attributes));return e}toJSON(){return this.export()}toString(){return"[object Graph]"}inspect(){let n={};this._nodes.forEach((i,o)=>{n[o]=i.attributes});let e={},t={};this._edges.forEach((i,o)=>{let s=i.undirected?"--":"->",l="",d=i.source.key,c=i.target.key,h;i.undirected&&d>c&&(h=d,d=c,c=h);let u=`(${d})${s}(${c})`;o.startsWith("geid_")?this.multi&&(typeof t[u]>"u"?t[u]=0:t[u]++,l+=`${t[u]}. `):l+=`[${o}]: `,l+=u,e[l]=i.attributes});let r={};for(let i in this)this.hasOwnProperty(i)&&!qi.has(i)&&typeof this[i]!="function"&&typeof i!="symbol"&&(r[i]=this[i]);return r.attributes=this._attributes,r.nodes=n,r.edges=e,He(r,"constructor",this.constructor),r}};typeof Symbol<"u"&&(se.prototype[Symbol.for("nodejs.util.inspect.custom")]=se.prototype.inspect);mc.forEach(a=>{["add","merge","update"].forEach(n=>{let e=a.name(n),t=n==="add"?no:xc;a.generateKey?se.prototype[e]=function(r,i,o){return t(this,e,!0,(a.type||this.type)==="undirected",null,r,i,o,n==="update")}:se.prototype[e]=function(r,i,o,s){return t(this,e,!1,(a.type||this.type)==="undirected",r,i,o,s,n==="update")}})});Ld(se);Bd(se);nc(se);cc(se);var ca=class extends se{constructor(n){let e=ye({type:"directed"},n);if("multi"in e&&e.multi!==!1)throw new q("DirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(e.type!=="directed")throw new q('DirectedGraph.from: inconsistent "'+e.type+'" type in given options!');super(e)}},ua=class extends se{constructor(n){let e=ye({type:"undirected"},n);if("multi"in e&&e.multi!==!1)throw new q("UndirectedGraph.from: inconsistent indication that the graph should be multi in given options!");if(e.type!=="undirected")throw new q('UndirectedGraph.from: inconsistent "'+e.type+'" type in given options!');super(e)}},ha=class extends se{constructor(n){let e=ye({multi:!0},n);if("multi"in e&&e.multi!==!0)throw new q("MultiGraph.from: inconsistent indication that the graph should be simple in given options!");super(e)}},fa=class extends se{constructor(n){let e=ye({type:"directed",multi:!0},n);if("multi"in e&&e.multi!==!0)throw new q("MultiDirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(e.type!=="directed")throw new q('MultiDirectedGraph.from: inconsistent "'+e.type+'" type in given options!');super(e)}},ga=class extends se{constructor(n){let e=ye({type:"undirected",multi:!0},n);if("multi"in e&&e.multi!==!0)throw new q("MultiUndirectedGraph.from: inconsistent indication that the graph should be simple in given options!");if(e.type!=="undirected")throw new q('MultiUndirectedGraph.from: inconsistent "'+e.type+'" type in given options!');super(e)}};function sn(a){a.from=function(n,e){let t=ye({},n.options,e),r=new a(t);return r.import(n),r}}sn(se);sn(ca);sn(ua);sn(ha);sn(fa);sn(ga);se.Graph=se;se.DirectedGraph=ca;se.UndirectedGraph=ua;se.MultiGraph=ha;se.MultiDirectedGraph=fa;se.MultiUndirectedGraph=ga;se.InvalidArgumentsGraphError=q;se.NotFoundGraphError=$;se.UsageGraphError=X;var ci=mt(bo(),1);function _a(a,n){(n==null||n>a.length)&&(n=a.length);for(var e=0,t=Array(n);e<n;e++)t[e]=a[e];return t}function Ta(a,n){if(a){if(typeof a=="string")return _a(a,n);var e={}.toString.call(a).slice(8,-1);return e==="Object"&&a.constructor&&(e=a.constructor.name),e==="Map"||e==="Set"?Array.from(a):e==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)?_a(a,n):void 0}}function Pc(a){if(Array.isArray(a))return a}function Fc(a,n){var e=a==null?null:typeof Symbol<"u"&&a[Symbol.iterator]||a["@@iterator"];if(e!=null){var t,r,i,o,s=[],l=!0,d=!1;try{if(i=(e=e.call(a)).next,n===0){if(Object(e)!==e)return;l=!1}else for(;!(l=(t=i.call(e)).done)&&(s.push(t.value),s.length!==n);l=!0);}catch(c){d=!0,r=c}finally{try{if(!l&&e.return!=null&&(o=e.return(),Object(o)!==o))return}finally{if(d)throw r}}return s}}function Ic(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ne(a,n){return Pc(a)||Fc(a,n)||Ta(a,n)||Ic()}function O(a,n){var e=typeof Symbol<"u"&&a[Symbol.iterator]||a["@@iterator"];if(!e){if(Array.isArray(a)||(e=Ta(a))||n&&a&&typeof a.length=="number"){e&&(a=e);var t=0,r=function(){};return{s:r,n:function(){return t>=a.length?{done:!0}:{done:!1,value:a[t++]}},e:function(l){throw l},f:r}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,o=!0,s=!1;return{s:function(){e=e.call(a)},n:function(){var l=e.next();return o=l.done,l},e:function(l){s=!0,i=l},f:function(){try{o||e.return==null||e.return()}finally{if(s)throw i}}}}function Ve(){return Float32Array.of(1,0,0,0,1,0,0,0,1)}function ya(a,n,e){return a[0]=n,a[4]=typeof e=="number"?e:n,a}function yo(a,n){var e=Math.sin(n),t=Math.cos(n);return a[0]=t,a[1]=e,a[3]=-e,a[4]=t,a}function xo(a,n,e){return a[6]=n,a[7]=e,a}function wt(a,n){var e=a[0],t=a[1],r=a[2],i=a[3],o=a[4],s=a[5],l=a[6],d=a[7],c=a[8],h=n[0],u=n[1],f=n[2],g=n[3],m=n[4],p=n[5],v=n[6],b=n[7],x=n[8];return a[0]=h*e+u*i+f*l,a[1]=h*t+u*o+f*d,a[2]=h*r+u*s+f*c,a[3]=g*e+m*i+p*l,a[4]=g*t+m*o+p*d,a[5]=g*r+m*s+p*c,a[6]=v*e+b*i+x*l,a[7]=v*t+b*o+x*d,a[8]=v*r+b*s+x*c,a}function Tr(a,n){var e=Math.cos(n),t=Math.sin(n);return{x:e*a.x+t*a.y,y:-t*a.x+e*a.y}}function dn(a,n){var e=arguments.length>2&&arguments[2]!==void 0?arguments[2]:1,t=a[0],r=a[1],i=a[3],o=a[4],s=a[6],l=a[7],d=n.x,c=n.y;return{x:d*t+c*i+s*e,y:d*r+c*o+l*e}}function Gc(a,n){var e=a.height/a.width,t=n.height/n.width;return e<1&&t>1||e>1&&t<1?1:Math.min(Math.max(t,1/t),Math.max(1/e,e))}function Rt(a,n,e,t,r){var i=a.angle,o=a.ratio,s=a.x,l=a.y,d=n.width,c=n.height,h=Ve(),u=Math.min(d,c)-2*t,f=Gc(n,e);return r?(wt(h,xo(Ve(),s,l)),wt(h,ya(Ve(),o)),wt(h,yo(Ve(),i)),wt(h,ya(Ve(),d/u/2/f,c/u/2/f))):(wt(h,ya(Ve(),2*(u/d)*f,2*(u/c)*f)),wt(h,yo(Ve(),-i)),wt(h,ya(Ve(),1/o)),wt(h,xo(Ve(),-s,-l))),h}function _o(a,n,e){var t=dn(a,{x:Math.cos(n.angle),y:Math.sin(n.angle)},0),r=t.x,i=t.y;return 1/Math.sqrt(Math.pow(r,2)+Math.pow(i,2))/e.width}function Er(a,n,e,t,r){var i=Math.floor(n/r*t),o=Math.floor(a.drawingBufferHeight/r-e/r*t);return[i,o]}var Mn={black:"#000000",silver:"#C0C0C0",gray:"#808080",grey:"#808080",white:"#FFFFFF",maroon:"#800000",red:"#FF0000",purple:"#800080",fuchsia:"#FF00FF",green:"#008000",lime:"#00FF00",olive:"#808000",yellow:"#FFFF00",navy:"#000080",blue:"#0000FF",teal:"#008080",aqua:"#00FFFF",darkblue:"#00008B",mediumblue:"#0000CD",darkgreen:"#006400",darkcyan:"#008B8B",deepskyblue:"#00BFFF",darkturquoise:"#00CED1",mediumspringgreen:"#00FA9A",springgreen:"#00FF7F",cyan:"#00FFFF",midnightblue:"#191970",dodgerblue:"#1E90FF",lightseagreen:"#20B2AA",forestgreen:"#228B22",seagreen:"#2E8B57",darkslategray:"#2F4F4F",darkslategrey:"#2F4F4F",limegreen:"#32CD32",mediumseagreen:"#3CB371",turquoise:"#40E0D0",royalblue:"#4169E1",steelblue:"#4682B4",darkslateblue:"#483D8B",mediumturquoise:"#48D1CC",indigo:"#4B0082",darkolivegreen:"#556B2F",cadetblue:"#5F9EA0",cornflowerblue:"#6495ED",rebeccapurple:"#663399",mediumaquamarine:"#66CDAA",dimgray:"#696969",dimgrey:"#696969",slateblue:"#6A5ACD",olivedrab:"#6B8E23",slategray:"#708090",slategrey:"#708090",lightslategray:"#778899",lightslategrey:"#778899",mediumslateblue:"#7B68EE",lawngreen:"#7CFC00",chartreuse:"#7FFF00",aquamarine:"#7FFFD4",skyblue:"#87CEEB",lightskyblue:"#87CEFA",blueviolet:"#8A2BE2",darkred:"#8B0000",darkmagenta:"#8B008B",saddlebrown:"#8B4513",darkseagreen:"#8FBC8F",lightgreen:"#90EE90",mediumpurple:"#9370DB",darkviolet:"#9400D3",palegreen:"#98FB98",darkorchid:"#9932CC",yellowgreen:"#9ACD32",sienna:"#A0522D",brown:"#A52A2A",darkgray:"#A9A9A9",darkgrey:"#A9A9A9",lightblue:"#ADD8E6",greenyellow:"#ADFF2F",paleturquoise:"#AFEEEE",lightsteelblue:"#B0C4DE",powderblue:"#B0E0E6",firebrick:"#B22222",darkgoldenrod:"#B8860B",mediumorchid:"#BA55D3",rosybrown:"#BC8F8F",darkkhaki:"#BDB76B",mediumvioletred:"#C71585",indianred:"#CD5C5C",peru:"#CD853F",chocolate:"#D2691E",tan:"#D2B48C",lightgray:"#D3D3D3",lightgrey:"#D3D3D3",thistle:"#D8BFD8",orchid:"#DA70D6",goldenrod:"#DAA520",palevioletred:"#DB7093",crimson:"#DC143C",gainsboro:"#DCDCDC",plum:"#DDA0DD",burlywood:"#DEB887",lightcyan:"#E0FFFF",lavender:"#E6E6FA",darksalmon:"#E9967A",violet:"#EE82EE",palegoldenrod:"#EEE8AA",lightcoral:"#F08080",khaki:"#F0E68C",aliceblue:"#F0F8FF",honeydew:"#F0FFF0",azure:"#F0FFFF",sandybrown:"#F4A460",wheat:"#F5DEB3",beige:"#F5F5DC",whitesmoke:"#F5F5F5",mintcream:"#F5FFFA",ghostwhite:"#F8F8FF",salmon:"#FA8072",antiquewhite:"#FAEBD7",linen:"#FAF0E6",lightgoldenrodyellow:"#FAFAD2",oldlace:"#FDF5E6",magenta:"#FF00FF",deeppink:"#FF1493",orangered:"#FF4500",tomato:"#FF6347",hotpink:"#FF69B4",coral:"#FF7F50",darkorange:"#FF8C00",lightsalmon:"#FFA07A",orange:"#FFA500",lightpink:"#FFB6C1",pink:"#FFC0CB",gold:"#FFD700",peachpuff:"#FFDAB9",navajowhite:"#FFDEAD",moccasin:"#FFE4B5",bisque:"#FFE4C4",mistyrose:"#FFE4E1",blanchedalmond:"#FFEBCD",papayawhip:"#FFEFD5",lavenderblush:"#FFF0F5",seashell:"#FFF5EE",cornsilk:"#FFF8DC",lemonchiffon:"#FFFACD",floralwhite:"#FFFAF0",snow:"#FFFAFA",lightyellow:"#FFFFE0",ivory:"#FFFFF0"},To=new Int8Array(4),xa=new Int32Array(To.buffer,0,1),Eo=new Float32Array(To.buffer,0,1),Nc=/^\s*rgba?\s*\(/,zc=/^\s*rgba?\s*\(\s*([0-9]*)\s*,\s*([0-9]*)\s*,\s*([0-9]*)(?:\s*,\s*(.*)?)?\)\s*$/;function Ea(a){var n=0,e=0,t=0,r=1,i=a.toLowerCase();if(i==="transparent")return{r:0,g:0,b:0,a:0};if(i in Mn)return Ea(Mn[i]);if(a[0]==="#")a.length===4?(n=parseInt(a.charAt(1)+a.charAt(1),16),e=parseInt(a.charAt(2)+a.charAt(2),16),t=parseInt(a.charAt(3)+a.charAt(3),16)):(n=parseInt(a.charAt(1)+a.charAt(2),16),e=parseInt(a.charAt(3)+a.charAt(4),16),t=parseInt(a.charAt(5)+a.charAt(6),16)),a.length===9&&(r=parseInt(a.charAt(7)+a.charAt(8),16)/255);else if(Nc.test(a)){var o=a.match(zc);o&&(n=+o[1],e=+o[2],t=+o[3],o[4]&&(r=+o[4]))}return{r:n,g:e,b:t,a:r}}function So(a){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,e=Ea(a),t=e.r,r=e.g,i=e.b,o=e.a;return n?[t/255*o,r/255*o,i/255*o,o]:[t/255,r/255,i/255,o]}var ln={};for(zn in Mn)ln[zn]=Xe(Mn[zn]),ln[Mn[zn]]=ln[zn];var zn;function Mc(a,n,e,t,r){return xa[0]=t<<24|e<<16|n<<8|a,r&&(xa[0]=xa[0]&4278190079),Eo[0]}function Xe(a){if(a=a.toLowerCase(),typeof ln[a]<"u")return ln[a];var n=Ea(a),e=n.r,t=n.g,r=n.b,i=n.a;i=i*255|0;var o=Mc(e,t,r,i,!0);return ln[a]=o,o}function Dt(a,n){Eo[0]=Xe(a);var e=xa[0];n&&(e=e|16777216);var t=e&255,r=e>>8&255,i=e>>16&255,o=e>>24&255;return[t,r,i,o]}function cn(a){var n=a>>>8&255,e=a>>>16&255,t=a>>>24&255,r=a&255;return(r<<24|t<<16|e<<8|n)>>>0}function Sr(a,n,e,t){return(e<<24|n<<16|a<<8|t)>>>0}function Ao(a,n,e,t,r,i){var o=Er(a,e,t,r,i),s=ne(o,2),l=s[0],d=s[1],c=new Uint8Array(4);a.bindFramebuffer(a.FRAMEBUFFER,n),a.readPixels(l,d,1,1,a.RGBA,a.UNSIGNED_BYTE,c);var h=ne(c,4),u=h[0],f=h[1],g=h[2],m=h[3];return[u,f,g,m]}function wo(a){var n=Ea(a),e=n.r,t=n.g,r=n.b,i=n.a,o=(e/255).toFixed(6),s=(t/255).toFixed(6),l=(r/255).toFixed(6),d=i.toFixed(6);return"vec4(".concat(o,", ").concat(s,", ").concat(l,", ").concat(d,")")}function Oc(a,n){if(typeof a!="object"||!a)return a;var e=a[Symbol.toPrimitive];if(e!==void 0){var t=e.call(a,n||"default");if(typeof t!="object")return t;throw new TypeError("@@toPrimitive must return a primitive value.")}return(n==="string"?String:Number)(a)}function Lo(a){var n=Oc(a,"string");return typeof n=="symbol"?n:n+""}function D(a,n,e){return(n=Lo(n))in a?Object.defineProperty(a,n,{value:e,enumerable:!0,configurable:!0,writable:!0}):a[n]=e,a}function Ro(a,n){var e=Object.keys(a);if(Object.getOwnPropertySymbols){var t=Object.getOwnPropertySymbols(a);n&&(t=t.filter(function(r){return Object.getOwnPropertyDescriptor(a,r).enumerable})),e.push.apply(e,t)}return e}function B(a){for(var n=1;n<arguments.length;n++){var e=arguments[n]!=null?arguments[n]:{};n%2?Ro(Object(e),!0).forEach(function(t){D(a,t,e[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(a,Object.getOwnPropertyDescriptors(e)):Ro(Object(e)).forEach(function(t){Object.defineProperty(a,t,Object.getOwnPropertyDescriptor(e,t))})}return a}function Q(a,n){if(!(a instanceof n))throw new TypeError("Cannot call a class as a function")}function Do(a,n){for(var e=0;e<n.length;e++){var t=n[e];t.enumerable=t.enumerable||!1,t.configurable=!0,"value"in t&&(t.writable=!0),Object.defineProperty(a,Lo(t.key),t)}}function J(a,n,e){return n&&Do(a.prototype,n),e&&Do(a,e),Object.defineProperty(a,"prototype",{writable:!1}),a}function $t(a){return $t=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(n){return n.__proto__||Object.getPrototypeOf(n)},$t(a)}function Co(){try{var a=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch{}return(Co=function(){return!!a})()}function Bc(a){if(a===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return a}function $c(a,n){if(n&&(typeof n=="object"||typeof n=="function"))return n;if(n!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Bc(a)}function he(a,n,e){return n=$t(n),$c(a,Co()?Reflect.construct(n,e||[],$t(a).constructor):n.apply(a,e))}function Ar(a,n){return Ar=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e},Ar(a,n)}function fe(a,n){if(typeof n!="function"&&n!==null)throw new TypeError("Super expression must either be null or a function");a.prototype=Object.create(n&&n.prototype,{constructor:{value:a,writable:!0,configurable:!0}}),Object.defineProperty(a,"prototype",{writable:!1}),n&&Ar(a,n)}function Wc(a){if(Array.isArray(a))return _a(a)}function Uc(a){if(typeof Symbol<"u"&&a[Symbol.iterator]!=null||a["@@iterator"]!=null)return Array.from(a)}function Hc(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function V(a){return Wc(a)||Uc(a)||Ta(a)||Hc()}function ee(a){"@babel/helpers - typeof";return ee=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(n){return typeof n}:function(n){return n&&typeof Symbol=="function"&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n},ee(a)}function nt(a){return ee(a)==="object"&&a!==null&&"attribute"in a}function On(){var a=`
float sdf_circle(vec2 uv, float size) {
  return length(uv) - size;
}
`;return{name:"circle",glsl:a,uniforms:[]}}function Bn(a){var n,e=WebGL2RenderingContext,t=e.UNSIGNED_BYTE,r=(n=a?.color)!==null&&n!==void 0?n:{attribute:"color"};if(!nt(r)){var i=r,o=`
vec4 layer_fill() {
  return `.concat(wo(i),`;
}
`);return{name:"fill",uniforms:[],attributes:[],glsl:o}}var s=r.attribute,l=`
vec4 layer_fill(vec4 v_fillColor) {
  return v_fillColor;
}
`;return{name:"fill",uniforms:[],attributes:[{name:"fillColor",size:4,type:t,normalized:!0,source:s}],glsl:l}}function wr(a,n){if(typeof a=="string"){var e=So(a).map(function(d){return d.toFixed(6)}),t=ne(e,4),r=t[0],i=t[1],o=t[2],s=t[3];return{glsl:"vec4(".concat(r,", ").concat(i,", ").concat(o,", ").concat(s,")"),attributes:[],needsNodeColors:!1}}if("node"in a&&a.node)return{glsl:a.node==="source"?"v_sourceColor":"v_targetColor",attributes:[],needsNodeColors:!0};var l=a;return{glsl:"v_".concat(n),attributes:[{name:"a_".concat(n),size:4,type:WebGL2RenderingContext.UNSIGNED_BYTE,normalized:!0,source:l.attribute,defaultValue:l.default}],needsNodeColors:!1}}function Lt(a){var n=a?.color;if(n===void 0){var e=`
// Plain solid color layer
vec4 layer_plain(EdgeContext ctx) {
  return v_color;
}
`;return{name:"plain",glsl:e,uniforms:[],attributes:[]}}var t=wr(n,"plainColor"),r=`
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
`;return{name:"loop",segments:t,glsl:r,needsNodeSize:!0,uniforms:[],attributes:[{name:"loopRadius",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopAngle",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopSpread",size:1,type:WebGL2RenderingContext.FLOAT},{name:"loopFixedOrientation",size:1,type:WebGL2RenderingContext.FLOAT}],variables:{loopRadius:{type:"number",default:4},loopAngle:{type:"number",default:Math.PI/4},loopSpread:{type:"number",default:80*Math.PI/180},loopFixedOrientation:{type:"number",default:0}},spread:{variable:"loopRadius",compute:function(o){return o+4}}}}var No=mt(nn());function ko(a){return ee(a)==="object"&&"glsl"in a&&!("attributes"in a)}function Po(a){return ee(a)==="object"&&"glsl"in a&&!("attributes"in a)}var $n={shapes:[On()],variables:{},layers:[Bn()],label:{},backdrop:{},labelAttachments:{}},un={paths:[Rr(),Dr()],extremities:[],variables:{},layers:[Lt()],defaultHead:"none",defaultTail:"none",label:{}},Sa=["nodes","topNodes"],Aa=["edges","topEdges"],wa=[].concat(Aa,Sa),Fo={nodes:$n,edges:un,depthLayers:V(wa)};var qc=function(n){return n},jc=function(n){return n*n},Vc=function(n){return n*(2-n)},Xc=function(n){return(n*=2)<1?.5*n*n:-.5*(--n*(n-2)-1)},Yc=function(n){return n*n*n},Kc=function(n){return--n*n*n+1},Zc=function(n){return(n*=2)<1?.5*n*n*n:.5*((n-=2)*n*n+2)},Qc=function(n){return n===0?0:Math.pow(2,10*(n-1))},Jc=function(n){return n===1?1:1-Math.pow(2,-10*n)},eu=function(n){return n===0?0:n===1?1:n<.5?Math.pow(2,10*(2*n-1))/2:(2-Math.pow(2,-10*(2*n-1)))/2},Lr={linear:qc,quadraticIn:jc,quadraticOut:Vc,quadraticInOut:Xc,cubicIn:Yc,cubicOut:Kc,cubicInOut:Zc,exponentialIn:Qc,exponentialOut:Jc,exponentialInOut:eu};function Ra(a){return a?typeof a=="function"?a:Lr[a]:Lr.linear}function kr(a){return ee(a)==="object"&&a!==null&&"attribute"in a}function zo(a){return typeof a=="function"}function Mo(a){return ee(a)==="object"&&a!==null&&"when"in a&&typeof a.when=="function"&&"then"in a}function Oo(a){return ee(a)==="object"&&a!==null&&"whenState"in a&&"then"in a}function Bo(a){return ee(a)==="object"&&a!==null&&"whenData"in a&&"then"in a}var tu={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,isDragged:!1},nu={isHovered:!1,isLabelHovered:!1,isHidden:!1,isHighlighted:!1,parallelIndex:0,parallelCount:1},au={isIdle:!0,isPanning:!1,isZooming:!1,isDragging:!1,hasHovered:!1,hasHighlighted:!1};function $o(a){return B(B({},tu),a)}function Wo(a){return B(B({},nu),a)}function Pr(a){return B(B({},au),a)}var ru={x:{attribute:"x"},y:{attribute:"y"},size:{whenState:"isHovered",then:{attribute:"size",defaultValue:12},else:{attribute:"size",defaultValue:10}},color:{attribute:"color",defaultValue:"#666"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"},labelVisibility:{whenState:"isHovered",then:"visible",else:"auto"},backdropVisibility:{whenState:"isHovered",then:"visible",else:"hidden"},backdropColor:"#ffffff",backdropShadowColor:"rgba(0, 0, 0, 0.5)",backdropShadowBlur:12,backdropPadding:6},iu={size:{attribute:"size",defaultValue:1},color:{attribute:"color",defaultValue:"#ccc"},label:{attribute:"label"},visibility:{whenState:"isHidden",then:"hidden",else:"visible"}};var Ct={nodes:B(B({},ru),{},{depth:{whenState:"isHovered",then:"topNodes",else:"nodes"}}),edges:B(B({},iu),{},{depth:{whenState:["isHighlighted","isHovered"],then:"topEdges",else:"edges"}})};function ou(a){return"min"in a||"max"in a||"minValue"in a||"maxValue"in a||"easing"in a}function su(a){return"dict"in a}function La(a,n){return typeof a=="string"?n[a]===!0:Array.isArray(a)?a.every(function(e){return n[e]===!0}):ee(a)==="object"&&a!==null?Object.entries(a).every(function(e){var t=ne(e,2),r=t[0],i=t[1];return n[r]===i}):!1}function lu(a,n){var e=n[a.attribute];return e===void 0?a.defaultValue:e}function du(a,n,e){var t,r,i,o,s=n[a.attribute];if(s===void 0)return a.defaultValue;var l=Number(s);if(isNaN(l))return a.defaultValue;if(a.min===void 0&&a.max===void 0)return l;var d=(t=a.minValue)!==null&&t!==void 0?t:l,c=(r=a.maxValue)!==null&&r!==void 0?r:l;if(c===d){var h;return(h=a.min)!==null&&h!==void 0?h:l}var u=(l-d)/(c-d);u=Math.max(0,Math.min(1,u));var f=Ra(a.easing);u=f(u);var g=(i=a.min)!==null&&i!==void 0?i:0,m=(o=a.max)!==null&&o!==void 0?o:1;return g+u*(m-g)}function cu(a,n){var e=n[a.attribute];if(e===void 0)return a.defaultValue;var t=String(e);return t in a.dict?a.dict[t]:a.defaultValue}function uu(a,n,e){return su(a)?cu(a,n):ou(a)?du(a,n):lu(a,n)}function Uo(a,n){return typeof a=="string"?!!n[a]:Array.isArray(a)?a.every(function(e){return!!n[e]}):ee(a)==="object"&&a!==null?Object.entries(a).every(function(e){var t=ne(e,2),r=t[0],i=t[1];return n[r]===i}):!1}function Da(a,n,e,t,r,i){if(a==null)return i;if(ee(a)!=="object"&&typeof a!="function")return a;if(Mo(a)){var o=a.when(n,e,t,r)?a.then:a.else;return o===void 0?i:Da(o,n,e,t,r,i)}if(Oo(a)){var s=La(a.whenState,e)?a.then:a.else;return s===void 0?i:Da(s,n,e,t,r,i)}if(Bo(a)){var l=Uo(a.whenData,n)?a.then:a.else;return l===void 0?i:Da(l,n,e,t,r,i)}if(zo(a)){var d=a(n,e,t,r);return d??i}if(kr(a)){var c=uu(a,n);return c??i}return a}function at(a){if(a==null)return"static";if(Mo(a))return"graph-state";if(Oo(a)){var n=at(a.then),e=a.else!==void 0?at(a.else):"static";return Ye("item-state",Ye(n,e))}if(Bo(a)){var t=at(a.then),r=a.else!==void 0?at(a.else):"static";return Ye(t,r)}return zo(a)?"graph-state":(kr(a),"static")}function Ye(a,n){return a==="graph-state"||n==="graph-state"?"graph-state":a==="item-state"||n==="item-state"?"item-state":"static"}function Fr(a){if(!a)return{dependency:"static",xAttribute:null,yAttribute:null};var n=Array.isArray(a)?a:[a],e="static",t=null,r=null,i=O(n),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if("matchData"in s&&"cases"in s)for(var l=s.cases,d=0,c=Object.values(l);d<c.length;d++)for(var h=c[d],u=0,f=Object.values(h);u<f.length;u++){var g=f[u];e=Ye(e,at(g))}else if("matchState"in s&&"cases"in s){e=Ye(e,"item-state");for(var m=s.cases,p=0,v=Object.values(m);p<v.length;p++)for(var b=v[p],x=0,_=Object.values(b);x<_.length;x++){var y=_[x];e=Ye(e,at(y))}}else if("when"in s&&"then"in s)e="graph-state";else if("whenState"in s){e=Ye(e,"item-state");var E=s.then;if(E&&ee(E)==="object")for(var T=0,A=Object.values(E);T<A.length;T++){var S=A[T];e=Ye(e,at(S))}var k=s.else;if(k&&ee(k)==="object")for(var w=0,R=Object.values(k);w<R.length;w++){var C=R[w];e=Ye(e,at(C))}}else if("whenData"in s){var L=s.then;if(L&&ee(L)==="object")for(var P=0,z=Object.values(L);P<z.length;P++){var N=z[P];e=Ye(e,at(N))}var F=s.else;if(F&&ee(F)==="object")for(var I=0,M=Object.values(F);I<M.length;I++){var H=M[I];e=Ye(e,at(H))}}else for(var U=0,Y=Object.entries(s);U<Y.length;U++){var j=ne(Y[U],2),K=j[0],Ze=j[1];if(!Gr.has(K)&&(e=Ye(e,at(Ze)),(K==="x"||K==="y")&&kr(Ze))){var Pe=Ze.attribute;K==="x"&&!t&&(t=Pe),K==="y"&&!r&&(r=Pe)}}}}catch(dt){i.e(dt)}finally{i.f()}return{dependency:e,xAttribute:t,yAttribute:r}}var pt={size:10,color:"#666",opacity:1,shape:"circle",rotationAlignment:"viewport",labelRotationAlignment:"viewport",visibility:"visible",depth:"nodes",zIndex:0,label:"",labelColor:"#000",labelSize:12,labelFont:"sans-serif",labelVisibility:"auto",labelPosition:"right",labelAngle:0,labelDepth:"nodes",backdropVisibility:"hidden",backdropColor:"transparent",backdropShadowColor:"transparent",backdropShadowBlur:0,backdropPadding:0,backdropBorderColor:"transparent",backdropBorderWidth:0,backdropCornerRadius:0,backdropLabelPadding:-1,backdropArea:"both",labelAttachment:null,labelAttachmentPlacement:"below"},Ir={size:1,color:"#ccc",opacity:1,path:"straight",selfLoopPath:"loop",parallelSpread:.25,tail:"none",head:"none",visibility:"visible",depth:"edges",zIndex:0,label:"",labelColor:"#666",labelVisibility:"auto",labelDepth:"edges"},Gr=new Set(["when","whenState","whenData","then","else"]),Io=Object.keys(pt),hu=Object.values(pt),Go=Object.keys(Ir),fu=Object.values(Ir);function hn(a,n,e,t,r,i,o){for(var s in n){var l;if(!Gr.has(s)){var d=(l=a[s])!==null&&l!==void 0?l:o[s];a[s]=Da(n[s],e,t,r,i,d)}}"depth"in n&&!("labelDepth"in n)&&(a.labelDepth=a.depth)}function Ho(a,n,e,t,r,i,o){var s=O(n),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;if("matchData"in d&&"cases"in d){var c,h=String((c=e[d.matchData])!==null&&c!==void 0?c:""),u=d.cases;h in u&&hn(a,u[h],e,t,r,i,o)}else if("matchState"in d&&"cases"in d){var f,g=String((f=t[d.matchState])!==null&&f!==void 0?f:""),m=d.cases;g in m&&hn(a,m[g],e,t,r,i,o)}else if("when"in d&&"then"in d){var p=d.when;if(!p(e,t,r,i))continue;hn(a,d.then,e,t,r,i,o)}else if("whenState"in d&&"then"in d){if(!La(d.whenState,t))continue;hn(a,d.then,e,t,r,i,o)}else if("whenData"in d&&"then"in d){if(!Uo(d.whenData,e))continue;hn(a,d.then,e,t,r,i,o)}else hn(a,d,e,t,r,i,o)}}catch(v){s.e(v)}finally{s.f()}}function Nr(a,n,e,t,r,i){for(var o=i||{},s=o,l=0,d=Io.length;l<d;l++)s[Io[l]]=hu[l];if(s.x=void 0,s.y=void 0,s.labelBackgroundColor=void 0,s.labelBackgroundPadding=void 0,s.labelCursor=void 0,!a){var c,h,u,f,g;return s.x=(c=n.x)!==null&&c!==void 0?c:0,s.y=(h=n.y)!==null&&h!==void 0?h:0,o.size=(u=n.size)!==null&&u!==void 0?u:10,o.color=(f=n.color)!==null&&f!==void 0?f:"#666",o.label=(g=n.label)!==null&&g!==void 0?g:"",o}var m=Array.isArray(a)?a:[a];return Ho(s,m,n,e,t,r,pt),o}function zr(a,n,e,t,r,i){for(var o=i||{},s=o,l=0,d=Go.length;l<d;l++)s[Go[l]]=fu[l];if(!a){var c,h,u;return o.size=(c=n.size)!==null&&c!==void 0?c:1,o.color=(h=n.color)!==null&&h!==void 0?h:"#ccc",o.label=(u=n.label)!==null&&u!==void 0?u:"",o}var f=Array.isArray(a)?a:[a];return Ho(s,f,n,e,t,r,Ir),typeof s.labelPosition=="number"&&(s.labelPosition=void 0),o}function gu(a,n,e){var t,r;if(a==null)return e;if(typeof a=="function")return(t=a(n))!==null&&t!==void 0?t:e;if(ee(a)==="object"&&"when"in a){var i,o=a,s=o.when(n),l=s?o.then:o.else;return l===void 0?e:typeof l=="function"?(i=l(n))!==null&&i!==void 0?i:e:l??e}if(ee(a)==="object"&&"whenState"in a){var d,c=a,h=La(c.whenState,n),u=h?c.then:c.else;return u===void 0?e:typeof u=="function"?(d=u(n))!==null&&d!==void 0?d:e:u??e}return(r=a)!==null&&r!==void 0?r:e}function Mr(a,n){var e={};if(!a)return e;var t=Array.isArray(a)?a:[a],r=O(t),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;if("when"in o&&"then"in o){var s=o.when(n),l=s?o.then:o.else;l&&ee(l)==="object"&&Cr(e,l,n)}else if("whenState"in o&&"then"in o){var d=La(o.whenState,n),c=d?o.then:o.else;c&&ee(c)==="object"&&Cr(e,c,n)}else Cr(e,o,n)}}catch(h){r.e(h)}finally{r.f()}return e}function Cr(a,n,e){for(var t=0,r=Object.entries(n);t<r.length;t++){var i=ne(r[t],2),o=i[0],s=i[1];Gr.has(o)||(a[o]=gu(s,e))}}var Ca=(function(a){function n(){var e;return Q(this,n),e=he(this,n),e.rawEmitter=e,e}return fe(n,a),J(n)})(No.EventEmitter);var qo=Fo;function Or(a,n){var e=n.size;if(e!==0){var t=a.length;a.length+=e;var r=0;n.forEach(function(i){a[t+r]=i,r++})}}function jo(a){a=a||{};for(var n=0,e=arguments.length<=1?0:arguments.length-1;n<e;n++){var t=n+1<1||arguments.length<=n+1?void 0:arguments[n+1];t&&Object.assign(a,t)}return a}function fn(a,n){for(var e in n)if(Object.prototype.hasOwnProperty.call(n,e)&&n[e]!==a[e])return!0;return!1}function Vo(a,n){var e=a,t=n;for(var r in e)if(Object.prototype.hasOwnProperty.call(e,r)&&e[r]!==t[r])return!1;for(var i in t)if(Object.prototype.hasOwnProperty.call(t,i)&&t[i]!==e[i])return!1;return!0}function Wt(a,n,e){e?a.add(n):a.delete(n)}var Xo=mt(va());var Yo={easing:"quadraticInOut",duration:150};function kt(a){return a.labelVisibility==="visible"&&a.visibility!=="hidden"}function Br(a){return a.backdropVisibility==="visible"&&a.visibility!=="hidden"}function ka(a){return[a.rotationAlignment==="graph"?1:0,a.labelRotationAlignment==="graph"?1:0]}function $r(a,n,e){var t=a[n];if(t)for(var r=0;r<t.length;r++){var i=t[r];if(!(e<i.offset||e>=i.offset+i.count)){if(i.count===1)t.splice(r,1);else if(e===i.offset)i.offset++,i.count--;else if(e===i.offset+i.count-1)i.count--;else{var o=e+1,s=i.offset+i.count-o;i.count=e-i.offset,t.splice(r+1,0,{offset:o,count:s})}return}}}function Wr(a,n,e){if(!a[n]){a[n]=[{offset:e,count:1}];return}for(var t=a[n],r=t.length,i=0;i<t.length;i++)if(e<t[i].offset){r=i;break}var o=r>0?t[r-1]:null,s=r<t.length?t[r]:null,l=o&&o.offset+o.count===e,d=s&&e+1===s.offset;l&&d?(o.count+=1+s.count,t.splice(r,1)):l?o.count++:d?(s.offset--,s.count++):t.splice(r,0,{offset:e,count:1})}function Ko(a){if(!(0,Xo.default)(a))throw new Error("Sigma: invalid graph instance.")}function Pa(a){var n=ne(a.x,2),e=n[0],t=n[1],r=ne(a.y,2),i=r[0],o=r[1],s=Math.max(t-e,o-i),l=(t+e)/2,d=(o+i)/2;(s===0||Math.abs(s)===1/0||isNaN(s))&&(s=1),isNaN(l)&&(l=0),isNaN(d)&&(d=0);var c=function(u){return{x:.5+(u.x-l)/s,y:.5+(u.y-d)/s}};return c.applyTo=function(h){h.x=.5+(h.x-l)/s,h.y=.5+(h.y-d)/s},c.inverse=function(h){return{x:l+s*(h.x-.5),y:d+s*(h.y-.5)}},c.ratio=s,c}var Fa={hideEdgesOnMove:!1,hideLabelsOnMove:!1,renderLabels:!0,renderEdgeLabels:!1,edgeLabelAnchors:"nodeLabels",enableEdgeEvents:!1,nodeLabelEvents:!1,edgeLabelEvents:!1,pickingDownSizingRatio:2,nodePickingPadding:0,edgePickingPadding:4,labelPickingPadding:10,stagePadding:30,minEdgeThickness:1.7,antiAliasingFeather:1,antialiasEdges:!0,antialiasNodes:!0,dragTimeout:100,draggedEventsTolerance:3,inertiaDuration:200,inertiaRatio:3,zoomDuration:250,zoomingRatio:1.7,doubleClickTimeout:300,doubleClickZoomingRatio:2.2,doubleClickZoomingDuration:200,tapMoveTolerance:10,zoomToSizeRatioFunction:Math.sqrt,itemSizesReference:"positions",autoRescale:!0,autoRescaleContent:"positions",enableNodeDrag:!1,getDraggedNodes:function(n){return[n]},dragPositionToAttributes:null,labelDensity:1,labelGridCellSize:100,labelRenderedSizeThreshold:6,labelPixelSnapping:!0,minCameraRatio:null,maxCameraRatio:null,enableCameraZooming:!0,enableCameraPanning:!0,enableCameraRotation:!0,enableCameraMouseRotation:!0,cameraPanBoundaries:null,gestureTarget:"graph",sharedGestureWheelMessage:"Use Ctrl + scroll to zoom the graph",sharedGestureAppleWheelMessage:"Use \u2318 + scroll to zoom the graph",sharedGestureTouchMessage:"Use two fingers to move the graph",allowInvalidContainer:!1,DEBUG_displayPickingLayer:!1,DEBUG_logShaders:!1,DEBUG_logRenderStats:!1,DEBUG_gpuTimerQueries:!1};function Ia(a){if(typeof a.labelDensity!="number"||a.labelDensity<0)throw new Error("Settings: invalid `labelDensity`. Expecting a positive number.");var n=a.minCameraRatio,e=a.maxCameraRatio;if(typeof n=="number"&&typeof e=="number"&&e<n)throw new Error("Settings: invalid camera ratio boundaries. Expecting `maxCameraRatio` to be greater than `minCameraRatio`.")}function Zo(a){return jo({},Fa,a)}var pu=new Set(["italic","oblique"]),vu=new Set(["bold","bolder","lighter"]);function Ga(a){for(var n="normal",e="normal",t=a.trim(),r=t.split(/\s+/),i=0,o=0;o<r.length;o++){var s=r[o].toLowerCase();if(pu.has(s))e=s,i=o+1;else if(vu.has(s)||/^\d{3}$/.test(s))n=s,i=o+1;else if(s==="normal")i=o+1;else break}var l=r.slice(i).join(" ");return{family:l||t,weight:n,style:e}}function gn(a,n,e){var t=document.createElement(a);if(n)for(var r in n)t.style[r]=n[r];if(e)for(var i in e)t.setAttribute(i,e[i]);return t}function Wn(){return typeof window.devicePixelRatio<"u"?window.devicePixelRatio:1}var ss=mt(nn());function mu(a){var n=a.type===WebGL2RenderingContext.FLOAT&&!a.normalized,e=a.type===WebGL2RenderingContext.UNSIGNED_BYTE&&a.size===4&&a.normalized;if(!n&&!e)throw new Error('Attribute "'.concat(a.name,'" is invalid: only non-normalized FLOAT and normalized UNSIGNED_BYTE with size 4 are supported.'));return a.normalized?1:a.size}function Ur(a){var n=0;return a.forEach(function(e){return n+=mu(e)}),n}function ls(a,n,e){var t=a==="VERTEX"?n.VERTEX_SHADER:n.FRAGMENT_SHADER,r=n.createShader(t);if(r===null)throw new Error("loadShader: error while creating the shader");n.shaderSource(r,e),n.compileShader(r);var i=n.getShaderParameter(r,n.COMPILE_STATUS);if(!i){var o=n.getShaderInfoLog(r);throw n.deleteShader(r),new Error(`loadShader: error while compiling the shader:
`.concat(o,`
`).concat(e))}return r}function qr(a,n){return ls("VERTEX",a,n)}function jr(a,n){return ls("FRAGMENT",a,n)}function Vr(a,n){var e=a.createProgram();if(e===null)throw new Error("loadProgram: error while creating the program.");var t,r;for(t=0,r=n.length;t<r;t++)a.attachShader(e,n[t]);a.linkProgram(e);var i=a.getProgramParameter(e,a.LINK_STATUS);if(!i){var o=a.getProgramInfoLog(e);throw a.deleteProgram(e),new Error("loadProgram: error while linking the program: ".concat(o))}return e}function Qo(a){var n=a.gl,e=a.buffer,t=a.program,r=a.vertexShader,i=a.fragmentShader;n.deleteShader(r),n.deleteShader(i),n.deleteProgram(t),n.deleteBuffer(e)}function pe(a){return a%1===0?a.toFixed(1):a.toString()}var $a=new Map,ds=new Map,bu=0;function cs(a,n){var e,t=(e=a.variables)===null||e===void 0||(e=e[n.source||n.name.replace(/^a_/,"")])===null||e===void 0?void 0:e.default,r=typeof t=="number"?t:typeof n.defaultValue=="number"?n.defaultValue:0;return pe(r)}function Wa(a,n,e){var t,r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:function(o){return"v_".concat(o.name.replace(/^a_/,""))},i=[n,e].concat(V(a.uniforms.filter(function(o){return o.type==="float"}).map(function(o){var s;return pe((s=o.value)!==null&&s!==void 0?s:0)})),V(((t=a.attributes)!==null&&t!==void 0?t:[]).map(r)));return"sdf_".concat(a.name,"(").concat(i.join(", "),")")}function yu(a){var n,e=a.name,t=a.uniforms.filter(function(o){return o.type==="float"&&o.value!==void 0&&o.value!==0}).map(function(o){return"".concat(o.name.replace("u_",""),"=").concat(o.value)}).sort(),r=((n=a.attributes)!==null&&n!==void 0?n:[]).map(function(o){var s;return"".concat(o.name,"@").concat((s=o.source)!==null&&s!==void 0?s:"","=").concat(cs(a,o))}),i=[].concat(V(t),V(r));return i.length>0&&(e+="#"+i.join("#")),e}function xu(a){var n=yu(a);if(!$a.has(n)){var e={},t=O(a.uniforms),r;try{for(t.s();!(r=t.n()).done;){var i=r.value;i.type==="float"&&i.value!==void 0&&(e[i.name]=i.value)}}catch(o){t.e(o)}finally{t.f()}$a.set(n,{shape:a,uniformValues:e,slug:n}),ds.set(n,bu++)}return n}function Vn(a){var n;return(n=ds.get(a))!==null&&n!==void 0?n:-1}function us(a){var n=[],e=new Set,t=new Set,r=/mat2 rotate2D\(float angle\)\s*\{[^}]+\}/,i=O(a),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;if(!t.has(s.name)){t.add(s.name);var l=s.glsl;r.test(l)&&(e.has("rotate2D")?l=l.replace(r,""):e.add("rotate2D")),n.push(l)}}}catch(d){i.e(d)}finally{i.f()}return n.join(`
`)}function _u(){return us(Array.from($a.values()).map(function(a){return a.shape}))}function Tu(a){var n=Array.from($a.entries());if(n.length===0)return`
float querySDF(int shapeId, vec2 uv, float size) {
  return length(uv) - size;
}
`;var e=n.map(function(t,r){var i=ne(t,2),o=i[0],s=i[1].shape,l=Wa(s,"uv","size",function(d){var c=d.name.replace(/^a_/,"");return a!=null&&a.has(c)?"g_".concat(c):cs(s,d)});return"    case ".concat(r,": return ").concat(l,"; // ").concat(o)}).join(`
`);return`
float querySDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(e,`
    default: return length(uv) - size;
  }
}
`)}function Xr(a){return us(a)}function Xn(a){return V(new Map(a.flatMap(function(n){return n.uniforms}).map(function(n){return[n.name,n]})).values())}function Eu(a,n){if(a.length===0)return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = length(uv) - size;
  context.inradiusFactor = 1.0;
}
`;var e=function(h){return Wa(h,"uv","size")},t=function(h){var u,f;return(u=h.inradiusFactorGLSL)!==null&&u!==void 0?u:pe((f=h.inradiusFactor)!==null&&f!==void 0?f:1)};if(a.length===1){var r=a[0];return`
void queryNodeSDF(int shapeId, vec2 uv, float size) {
  context.sdf = `.concat(e(r),`;
  context.inradiusFactor = `).concat(t(r),`;
}
`)}var i=a.map(function(c,h){return"    case ".concat(h,": // ").concat(c.name,`
      context.sdf = `).concat(e(c),`;
      context.inradiusFactor = `).concat(t(c),`;
      break;`)}).join(`
`),o=a[0],s="",l="shapeId";if(n&&n.length>1){var d=n.map(function(c,h){return"    case ".concat(c,": return ").concat(h,"; // ").concat(a[h].name)}).join(`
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
`)}var vn={right:0,left:1,above:2,below:3,over:4},mn=5,Yr=3,hs=`
float matrixScaleX = length(vec2(u_matrix[0][0], u_matrix[1][0]));
float nodeRadiusGraphSpace = nodeSize * u_correctionRatio / u_sizeRatio * 2.0;
float nodeRadiusNDC = nodeRadiusGraphSpace * matrixScaleX;
float nodeRadiusPixels = nodeRadiusNDC * u_resolution.x / 2.0;
`,Ua=`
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
`,Su=`
float sdfBox(vec2 p, vec2 halfSize) {
  vec2 d = abs(p) - halfSize;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
`,Au=`
float sdfRotatedBox(vec2 p, vec2 halfSize, float angle) {
  float c = cos(-angle);
  float s = sin(-angle);
  vec2 rotatedP = mat2(c, -s, s, c) * p;
  return sdfBox(rotatedP, halfSize);
}
`,wu=`
float sdfRoundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 d = abs(p) - halfSize + radius;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
}
`,Ru=`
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
`,Kr=2,vt=`
vec4 readNodeData(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Kr,`;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Ht=`
vec4 readNodeFlags(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Kr,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  return texelFetch(nodeDataTexture, coord, 0);
}
`),Du=`
vec4 readNodeColor(sampler2D nodeDataTexture, int nodeDataTextureWidth, int nodeIndex) {
  int t = nodeIndex * `.concat(Kr,` + 1;
  ivec2 coord = ivec2(t % nodeDataTextureWidth, t / nodeDataTextureWidth);
  vec4 texel = texelFetch(nodeDataTexture, coord, 0);
  float r = floor(texel.b / 65536.0);
  float g = floor(mod(texel.b, 65536.0) / 256.0);
  float b = mod(texel.b, 256.0);
  return vec4(r / 255.0, g / 255.0, b / 255.0, texel.a);
}
`),bn=`
vec4 readFrameTexel(sampler2D frameTexture, int frameTextureWidth, int index) {
  ivec2 coord = ivec2(index % frameTextureWidth, index / frameTextureWidth);
  return texelFetch(frameTexture, coord, 0);
}
`;function Lu(a,n){var e=function(o){return Wa(o,"uv","size")};if(a.length===1)return{code:Jo(e(a[0])),multiShape:!1};var t=a.map(function(i,o){return"    case ".concat(n?n[o]:o,": return ").concat(e(i),";")}).join(`
`),r=`
float queryShapeSDF(int shapeId, vec2 uv, float size) {
  switch (shapeId) {
`.concat(t,`
    default: return `).concat(e(a[0]),`;
  }
}
int g_shapeId;
`).concat(Jo("queryShapeSDF(g_shapeId, uv, size)"),`
`);return{code:r,multiShape:!0}}function Jo(a){return`
float findEdgeDistance(vec2 direction, float size) {
  float lo = 0.0, hi = 2.0;
  for (int i = 0; i < 8; i++) {
    float mid = (lo + hi) * 0.5;
    vec2 uv = direction * mid;
    if (`.concat(a,` < 0.0) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}
`)}function Cu(a,n){for(;!{}.hasOwnProperty.call(a,n)&&(a=$t(a))!==null;);return a}function Hr(){return Hr=typeof Reflect<"u"&&Reflect.get?Reflect.get.bind():function(a,n,e){var t=Cu(a,n);if(t){var r=Object.getOwnPropertyDescriptor(t,n);return r.get?r.get.call(arguments.length<3?a:e):r.value}},Hr.apply(null,arguments)}function xe(a,n,e,t){var r=Hr($t(1&t?a.prototype:a),n,e);return 2&t&&typeof r=="function"?function(i){return r.apply(e,i)}:r}var ku=1024,Pu=1.5,Fu=4096,ps=-1,Ha=(function(){function a(n,e){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:ku;Q(this,a),D(this,"texture",null),D(this,"dirty",!1),D(this,"dirtyRangeStart",1/0),D(this,"dirtyRangeEnd",-1),D(this,"indexMap",new Map),D(this,"freeIndices",[]),D(this,"nextIndex",0),this.gl=n,this.TEXELS_PER_ITEM=e,this.capacity=this.roundUpToPowerOfTwo(t);var r=this.computeTextureDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.data=new Float32Array(this.textureWidth*this.textureHeight*4),this.createTexture()}return J(a,[{key:"computeTextureDimensions",value:function(e){var t=e*this.TEXELS_PER_ITEM,r=Math.min(t,Fu),i=Math.ceil(t/r);return{width:r,height:i}}},{key:"roundUpToPowerOfTwo",value:function(e){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,e))))}},{key:"createTexture",value:function(){var e=this.gl;this.texture=e.createTexture(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.texture),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,this.textureWidth,this.textureHeight,0,e.RGBA,e.FLOAT,this.data),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindTexture(e.TEXTURE_2D,null)}},{key:"resize",value:function(e){if(!(e<=this.capacity)){var t=this.roundUpToPowerOfTwo(Math.ceil(e*Pu)),r=this.gl,i=this.computeTextureDimensions(t),o=new Float32Array(i.width*i.height*4);o.set(this.data),this.texture&&r.deleteTexture(this.texture),this.data=o,this.capacity=t,this.textureWidth=i.width,this.textureHeight=i.height,this.createTexture(),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.nextIndex}}},{key:"allocate",value:function(e){var t=this.indexMap.get(e);if(t!==void 0)return t;var r;return this.freeIndices.length>0?r=this.freeIndices.pop():(r=this.nextIndex++,r>=this.capacity&&this.resize(r+1)),this.indexMap.set(e,r),r}},{key:"free",value:function(e){var t=this.indexMap.get(e);if(t!==void 0){this.indexMap.delete(e),this.freeIndices.push(t);for(var r=t*this.TEXELS_PER_ITEM*4,i=0;i<this.TEXELS_PER_ITEM*4;i++)this.data[r+i]=0;this.markDirty(t)}}},{key:"getIndex",value:function(e){var t;return(t=this.indexMap.get(e))!==null&&t!==void 0?t:-1}},{key:"has",value:function(e){return this.indexMap.has(e)}},{key:"markDirty",value:function(e){this.dirty=!0,this.dirtyRangeStart=Math.min(this.dirtyRangeStart,e),this.dirtyRangeEnd=Math.max(this.dirtyRangeEnd,e+1)}},{key:"upload",value:function(){if(!(!this.dirty||!this.texture)){var e=this.gl,t=this.textureWidth;e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.texture);var r=this.dirtyRangeStart*this.TEXELS_PER_ITEM,i=Math.min(this.dirtyRangeEnd*this.TEXELS_PER_ITEM,this.capacity*this.TEXELS_PER_ITEM);if(r<i)for(var o=Math.floor(r/t),s=Math.floor((i-1)/t),l=o;l<=s;l++){var d=l*t,c=Math.min(d+t,this.capacity*this.TEXELS_PER_ITEM),h=Math.max(r,d),u=Math.min(i,c);if(h<u){var f=h-d,g=u-h,m=this.data.subarray(h*4,u*4);e.texSubImage2D(e.TEXTURE_2D,0,f,l,g,1,e.RGBA,e.FLOAT,m)}}e.bindTexture(e.TEXTURE_2D,null),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}}},{key:"bind",value:function(e){var t=this.gl;t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getCapacity",value:function(){return this.capacity}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"getTexelsPerItem",value:function(){return this.TEXELS_PER_ITEM}},{key:"getCount",value:function(){return this.indexMap.size}},{key:"getHighWaterMark",value:function(){return this.nextIndex}},{key:"isDirty",value:function(){return this.dirty}},{key:"clear",value:function(){this.indexMap.clear(),this.freeIndices=[],this.nextIndex=0,this.data.fill(0),this.dirty=!0,this.dirtyRangeStart=0,this.dirtyRangeEnd=this.capacity}},{key:"restore",value:function(){this.createTexture(),this.dirty=!1,this.dirtyRangeStart=1/0,this.dirtyRangeEnd=-1}},{key:"kill",value:function(){this.texture&&(this.gl.deleteTexture(this.texture),this.texture=null),this.indexMap.clear(),this.freeIndices=[]}}])})();function Ke(a){var n={},e={},t=0,r=O(a),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=O(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,c=d.name.replace(/^a_/,"");c in n||(n[c]=t,e[c]=d,t+=d.size)}}catch(h){s.e(h)}finally{s.f()}}}catch(h){r.e(h)}finally{r.f()}return{floatsPerItem:t,texelsPerItem:Math.max(1,Math.ceil(t/4)),offsets:n,specs:e}}var qa=(function(a){function n(e,t,r){var i;return Q(this,n),i=he(this,n,[e,t.texelsPerItem,r]),i.floatsPerItem=t.floatsPerItem,i}return fe(n,a),J(n,[{key:"updateAllAttributes",value:function(t,r){var i=this.indexMap.get(t);i===void 0&&(i=this.allocate(t));for(var o=i*this.TEXELS_PER_ITEM*4,s=Math.min(r.length,this.floatsPerItem),l=0;l<s;l++)this.data[o+l]=r[l];this.markDirty(i)}},{key:"updateAllAttributesAtRow",value:function(t,r){t>=this.capacity&&this.resize(t+1);for(var i=t*this.TEXELS_PER_ITEM*4,o=Math.min(r.length,this.floatsPerItem),s=0;s<o;s++)this.data[i+s]=r[s];this.markDirty(t)}}])})(Ha);function ja(a,n,e){for(var t=[],r=new Set,i=0;i<a.length;i++){var o=a[i],s=O(o.attributes),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,c=d.name.replace(/^a_/,"");if(!r.has(c)){r.add(c);var h=n.offsets[c];if(h!==void 0){var u=e?.get(i);t.push({sourceKey:d.source||c,packedOffset:h,size:d.size,isColor:d.size===4&&!!d.normalized,defaultNum:typeof d.defaultValue=="number"?d.defaultValue:d.defaultValue===!0?1:0,defaultColor:typeof d.defaultValue=="string"?d.defaultValue:"",sourceIndex:i,hasLifecycleHook:!!(u!=null&&u.getAttributeData)})}}}}catch(f){s.e(f)}finally{s.f()}}return t}function Va(a,n,e,t,r,i){e.fill(0);for(var o=0,s=a.length;o<s;o++){var l=a[o],d=l.packedOffset,c=void 0;if(l.hasLifecycleHook){var h=r.get(l.sourceIndex-i);c=h.getAttributeData(n,l.sourceKey),c===null&&(c=n[l.sourceKey])}else c=n[l.sourceKey];if(l.isColor){var u=typeof c=="string"?c:l.defaultColor||t,f=Dt(u),g=ne(f,4),m=g[0],p=g[1],v=g[2],b=g[3];e[d]=m/255,e[d+1]=p/255,e[d+2]=v/255,e[d+3]=b/255}else if(l.size===1)e[d]=typeof c=="number"?c:typeof c=="boolean"?c?1:0:l.defaultNum;else{var x=Array.isArray(c)?c:null;if(x)for(var _=0;_<l.size;_++){var y;e[d+_]=(y=x[_])!==null&&y!==void 0?y:0}}}}var Na=["r","g","b","a"];function pn(a,n){var e=a.offsets,t=a.specs,r=a.texelsPerItem,i=a.floatsPerItem,o=Object.keys(e);if(o.length===0||i===0)return{fetchCode:"",varyingAssignments:""};var s=n.varPrefix,l=n.baseTexelExpr,d=n.textureWidthUniform,c=n.textureSamplerUniform,h=n.outputPrefix,u=h===void 0?"v_":h,f=[];f.push("  int ".concat(s,"BaseTexel = ").concat(l,";")),f.push("");for(var g=0;g<r;g++)f.push("  ivec2 ".concat(s,"Coord").concat(g," = ivec2((").concat(s,"BaseTexel + ").concat(g,") % ").concat(d,", (").concat(s,"BaseTexel + ").concat(g,") / ").concat(d,");")),f.push("  vec4 ".concat(s,"Texel").concat(g," = texelFetch(").concat(c,", ").concat(s,"Coord").concat(g,", 0);"));f.push("");for(var m=[],p=function(){var _=b[v],y=t[_],E=e[_],T=Math.floor(E/4),A=E%4,S="".concat(s,"Texel").concat(T),k="".concat(s,"Texel").concat(T+1),w="".concat(s,"Fetched_").concat(_);if(y.size===1)f.push("  float ".concat(w," = ").concat(S,".").concat(Na[A],";"));else if(y.size===4&&A===0)f.push("  vec4 ".concat(w," = ").concat(S,";"));else{var R=A+y.size;if(R<=4){var C="vec".concat(y.size),L=Na.slice(A,R).join("");f.push("  ".concat(C," ").concat(w," = ").concat(S,".").concat(L,";"))}else{var P=y.size===4?"vec4":"vec".concat(y.size),z=Na.slice(A).map(function(I){return"".concat(S,".").concat(I)}),N=Na.slice(0,R-4).map(function(I){return"".concat(k,".").concat(I)}),F=[].concat(V(z),V(N)).join(", ");f.push("  ".concat(P," ").concat(w," = ").concat(P,"(").concat(F,");"))}}m.push("  ".concat(u).concat(_," = ").concat(w,";"))},v=0,b=o;v<b.length;v++)p();return{fetchCode:f.join(`
`),varyingAssignments:m.join(`
`)}}function Zr(a,n,e){if(!(!n||e.type==="sampler2D"))switch(e.type){case"float":a.uniform1f(n,e.value);break;case"int":case"bool":a.uniform1i(n,e.value);break;case"vec2":a.uniform2fv(n,e.value);break;case"vec3":a.uniform3fv(n,e.value);break;case"vec4":a.uniform4fv(n,e.value);break;case"mat3":a.uniformMatrix3fv(n,!1,e.value);break;case"mat4":a.uniformMatrix4fv(n,!1,e.value);break}}var Iu=D(D(D(D(D(D(D(D({},WebGL2RenderingContext.BOOL,1),WebGL2RenderingContext.BYTE,1),WebGL2RenderingContext.UNSIGNED_BYTE,1),WebGL2RenderingContext.SHORT,2),WebGL2RenderingContext.UNSIGNED_SHORT,2),WebGL2RenderingContext.INT,4),WebGL2RenderingContext.UNSIGNED_INT,4),WebGL2RenderingContext.FLOAT,4);function za(a){var n=a.match(/^(#version[^\n]*\n)/);return n?n[1]+`#define PICKING_MODE
`+a.slice(n[1].length):`#define PICKING_MODE
`+a}var qt=(function(){function a(n,e,t){Q(this,a),D(this,"floats",new Float32Array),D(this,"ints",new Uint32Array),D(this,"constantArray",new Float32Array),D(this,"capacity",0),D(this,"verticesCount",0),D(this,"bufferGeneration",0),D(this,"uploadedGeneration",new Map),D(this,"constantBufferGeneration",0),D(this,"uploadedConstantGeneration",new Map),D(this,"renderOffset",0),D(this,"renderCount",-1),D(this,"debugStats",{drawCalls:0,verticesDrawn:0,bufferUploadBytes:0}),D(this,"shadersLogged",!1),D(this,"pickProgram",null);var r=this.getDefinition();if(this.VERTICES=r.VERTICES,this.VERTEX_SHADER_SOURCE=r.VERTEX_SHADER_SOURCE,this.FRAGMENT_SHADER_SOURCE=r.FRAGMENT_SHADER_SOURCE,this.UNIFORMS=r.UNIFORMS,this.ATTRIBUTES=r.ATTRIBUTES,this.METHOD=r.METHOD,this.CONSTANT_ATTRIBUTES="CONSTANT_ATTRIBUTES"in r?r.CONSTANT_ATTRIBUTES:[],this.CONSTANT_DATA="CONSTANT_DATA"in r?r.CONSTANT_DATA:[],this.isInstanced="CONSTANT_ATTRIBUTES"in r,this.ATTRIBUTES_ITEMS_COUNT=Ur(this.ATTRIBUTES),this.STRIDE=this.VERTICES*this.ATTRIBUTES_ITEMS_COUNT,this.renderer=t,this.normalProgram=this.getProgramInfo("normal",n,r.VERTEX_SHADER_SOURCE,r.FRAGMENT_SHADER_SOURCE,null),this.pickProgram=this.getProgramInfo("pick",n,za(r.VERTEX_SHADER_SOURCE),za(r.FRAGMENT_SHADER_SOURCE),null),this.isInstanced){var i=Ur(this.CONSTANT_ATTRIBUTES);if(this.CONSTANT_DATA.length!==this.VERTICES)throw new Error("Program: error while getting constant data (expected ".concat(this.VERTICES," items, received ").concat(this.CONSTANT_DATA.length," instead)"));this.constantArray=new Float32Array(this.CONSTANT_DATA.length*i);for(var o=0;o<this.CONSTANT_DATA.length;o++){var s=this.CONSTANT_DATA[o];if(s.length!==i)throw new Error("Program: error while getting constant data (one vector has ".concat(s.length," items instead of ").concat(i,")"));for(var l=0;l<s.length;l++)this.constantArray[o*i+l]=s[l]}this.STRIDE=this.ATTRIBUTES_ITEMS_COUNT}}return J(a,[{key:"kill",value:function(){Qo(this.normalProgram),this.pickProgram&&Qo(this.pickProgram)}},{key:"resetDebugStats",value:function(){this.debugStats.drawCalls=0,this.debugStats.verticesDrawn=0,this.debugStats.bufferUploadBytes=0}},{key:"getProgramInfo",value:function(e,t,r,i,o){var s=t.createBuffer();if(s===null)throw new Error("Program: error while creating the WebGL buffer.");var l=qr(t,r),d=jr(t,i),c=Vr(t,[l,d]),h={};this.UNIFORMS.forEach(function(g){var m=t.getUniformLocation(c,g);m&&(h[g]=m)});var u={};this.ATTRIBUTES.forEach(function(g){u[g.name]=t.getAttribLocation(c,g.name)});var f;if(this.isInstanced&&(this.CONSTANT_ATTRIBUTES.forEach(function(g){u[g.name]=t.getAttribLocation(c,g.name)}),f=t.createBuffer(),f===null))throw new Error("Program: error while creating the WebGL constant buffer.");return{name:e,program:c,gl:t,frameBuffer:o,buffer:s,constantBuffer:f||{},uniformLocations:h,attributeLocations:u,isPicking:e==="pick",vertexShader:l,fragmentShader:d}}},{key:"bindProgram",value:function(e){var t=this,r=0,i=e.gl,o=e.buffer;if(this.isInstanced){if(i.bindBuffer(i.ARRAY_BUFFER,e.constantBuffer),r=0,this.CONSTANT_ATTRIBUTES.forEach(function(c){return r+=t.bindAttribute(c,e,r,!1)}),this.uploadedConstantGeneration.get(e.constantBuffer)!==this.constantBufferGeneration){var l;i.bufferData(i.ARRAY_BUFFER,this.constantArray,i.STATIC_DRAW),this.uploadedConstantGeneration.set(e.constantBuffer,this.constantBufferGeneration),(l=this.renderer)!==null&&l!==void 0&&l.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.constantArray.byteLength)}if(i.bindBuffer(i.ARRAY_BUFFER,e.buffer),r=this.renderOffset*this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT,this.ATTRIBUTES.forEach(function(c){return r+=t.bindAttribute(c,e,r,!0)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var d;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(d=this.renderer)!==null&&d!==void 0&&d.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}}else if(i.bindBuffer(i.ARRAY_BUFFER,o),r=0,this.ATTRIBUTES.forEach(function(c){return r+=t.bindAttribute(c,e,r)}),this.uploadedGeneration.get(o)!==this.bufferGeneration){var s;i.bufferData(i.ARRAY_BUFFER,this.floats,i.DYNAMIC_DRAW),this.uploadedGeneration.set(o,this.bufferGeneration),(s=this.renderer)!==null&&s!==void 0&&s.getSetting("DEBUG_logRenderStats")&&(this.debugStats.bufferUploadBytes+=this.floats.byteLength)}i.bindBuffer(i.ARRAY_BUFFER,null)}},{key:"unbindProgram",value:function(e){var t=this;this.isInstanced?(this.CONSTANT_ATTRIBUTES.forEach(function(r){return t.unbindAttribute(r,e,!1)}),this.ATTRIBUTES.forEach(function(r){return t.unbindAttribute(r,e,!0)})):this.ATTRIBUTES.forEach(function(r){return t.unbindAttribute(r,e)})}},{key:"bindAttribute",value:function(e,t,r,i){var o=Iu[e.type];if(typeof o!="number")throw new Error('Program.bind: yet unsupported attribute type "'.concat(e.type,'"'));var s=t.attributeLocations[e.name],l=t.gl;if(s!==-1){l.enableVertexAttribArray(s);var d=this.isInstanced?(i?this.ATTRIBUTES_ITEMS_COUNT:Ur(this.CONSTANT_ATTRIBUTES))*Float32Array.BYTES_PER_ELEMENT:this.ATTRIBUTES_ITEMS_COUNT*Float32Array.BYTES_PER_ELEMENT;l.vertexAttribPointer(s,e.size,e.type,e.normalized||!1,d,r),this.isInstanced&&i&&l.vertexAttribDivisor(s,1)}return e.size*o}},{key:"unbindAttribute",value:function(e,t,r){var i=t.attributeLocations[e.name],o=t.gl;i!==-1&&(o.disableVertexAttribArray(i),this.isInstanced&&r&&o.vertexAttribDivisor(i,0))}},{key:"reallocate",value:function(e){e!==this.capacity&&(this.capacity=e,this.verticesCount=this.VERTICES*e,this.floats=new Float32Array(this.isInstanced?this.capacity*this.ATTRIBUTES_ITEMS_COUNT:this.verticesCount*this.ATTRIBUTES_ITEMS_COUNT),this.ints=new Uint32Array(this.floats.buffer),this.invalidateBuffers())}},{key:"invalidateBuffers",value:function(){this.bufferGeneration++,this.constantBufferGeneration++}},{key:"hasNothingToRender",value:function(){return this.verticesCount===0}},{key:"setTypedUniform",value:function(e,t){var r;Zr(t.gl,(r=t.uniformLocations[e.name])!==null&&r!==void 0?r:null,e)}},{key:"renderProgram",value:function(e,t){var r=t.gl,i=t.program,o=t.isPicking;o?r.disable(r.BLEND):r.enable(r.BLEND),r.useProgram(i),this.setUniforms(e,t),this.drawWebGL(this.METHOD,t)}},{key:"render",value:function(e,t,r){var i;if(!this.shadersLogged&&(i=this.renderer)!==null&&i!==void 0&&i.getSetting("DEBUG_logShaders")&&(this.shadersLogged=!0,console.log("[sigma] DEBUG_logShaders: ".concat(this.constructor.name),{normal:{vertexShaderSource:this.VERTEX_SHADER_SOURCE,fragmentShaderSource:this.FRAGMENT_SHADER_SOURCE},pick:{vertexShaderSource:za(this.VERTEX_SHADER_SOURCE),fragmentShaderSource:za(this.FRAGMENT_SHADER_SOURCE)}})),!this.hasNothingToRender()){this.renderOffset=t??0,this.renderCount=r??-1;var o=this.normalProgram.gl;if(o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,e.width*e.pixelRatio,e.height*e.pixelRatio),this.bindProgram(this.normalProgram),this.renderProgram(e,this.normalProgram),this.unbindProgram(this.normalProgram),this.pickProgram&&e.pickingFrameBuffer){var s=Math.ceil(e.width*e.pixelRatio/e.downSizingRatio),l=Math.ceil(e.height*e.pixelRatio/e.downSizingRatio);o.bindFramebuffer(o.FRAMEBUFFER,e.pickingFrameBuffer),o.viewport(0,0,s,l),this.bindProgram(this.pickProgram),this.renderProgram(e,this.pickProgram),this.unbindProgram(this.pickProgram),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,e.width*e.pixelRatio,e.height*e.pixelRatio)}}}},{key:"drawWebGL",value:function(e,t){var r,i=t.gl,o=this.renderCount>=0?this.renderCount:this.capacity;(r=this.renderer)!==null&&r!==void 0&&r.getSetting("DEBUG_logRenderStats")&&(this.debugStats.drawCalls++,this.debugStats.verticesDrawn+=o*this.VERTICES),this.isInstanced?i.drawArraysInstanced(e,0,this.VERTICES,o):i.drawArrays(e,this.renderOffset*this.VERTICES,o*this.VERTICES)}}])})(),It=2,Yn=7,vs={below:0,above:1,left:2,right:3};function Gu(){var a=`#version 300 es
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

`.concat(vt,`
`).concat(Ht,`
`).concat(bn,`
`).concat(gs,`
`).concat(Ua,`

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
  float gap = `).concat(It.toFixed(1),` * zoomScale * u_pixelRatio;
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
`);return a}var Nu=`#version 300 es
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
`;function zu(a,n,e,t){var r,i,o=t.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:mn,d=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},c=Gu(),h=Nu,u=(function(f){function g(){var m;Q(this,g);for(var p=arguments.length,v=new Array(p),b=0;b<p;b++)v[b]=arguments[b];return m=he(this,g,[].concat(v)),D(m,"totalCount",0),D(m,"bufferCapacity",0),m}return fe(g,f),J(g,[{key:"getDefinition",value:function(){var p=WebGL2RenderingContext,v=p.FLOAT,b=p.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:c,FRAGMENT_SHADER_SOURCE:h,METHOD:b,UNIFORMS:["u_matrix","u_resolution","u_labelPixelSnapping","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_atlasTexture"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:v},{name:"a_atlasRect",size:4,type:v},{name:"a_attachmentSize",size:2,type:v},{name:"a_positionMode",size:1,type:v},{name:"a_attachmentPlacement",size:1,type:v},{name:"a_labelWidth",size:1,type:v},{name:"a_labelHeight",size:1,type:v},{name:"a_textHeight",size:1,type:v},{name:"a_labelAngle",size:1,type:v}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:v}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processAttachment",value:function(p,v){var b=this.floats,x=p*this.STRIDE;b[x++]=v.nodeIndex,b[x++]=v.atlasX,b[x++]=v.atlasY,b[x++]=v.atlasW,b[x++]=v.atlasH,b[x++]=v.attachWidth,b[x++]=v.attachHeight,b[x++]=v.positionMode,b[x++]=v.attachmentPlacement,b[x++]=v.labelWidth,b[x++]=v.labelHeight,b[x++]=v.textHeight,b[x++]=v.labelAngle}},{key:"setUniforms",value:function(p,v){var b=v.gl,x=v.uniformLocations;b.uniformMatrix3fv(x.u_matrix,!1,p.matrix),b.uniform2f(x.u_resolution,p.width*p.pixelRatio,p.height*p.pixelRatio),b.uniform1f(x.u_labelPixelSnapping,p.labelPixelSnapping),b.uniform1f(x.u_sizeRatio,p.sizeRatio),b.uniform1f(x.u_correctionRatio,p.correctionRatio),b.uniform1f(x.u_cameraAngle,p.cameraAngle),b.uniform1f(x.u_pixelRatio,p.pixelRatio),b.uniform1f(x.u_labelMargin,g.labelMargin),b.uniform1f(x.u_zoomLabelSizeRatio,1/d(p.zoomRatio)),b.uniform1i(x.u_nodeDataTexture,p.nodeDataTextureUnit),b.uniform1i(x.u_nodeDataTextureWidth,p.nodeDataTextureWidth),b.uniform1i(x.u_nodeFrameTexture,p.nodeFrameTextureUnit),b.uniform1i(x.u_nodeFrameTextureWidth,p.nodeFrameTextureWidth),b.uniform1i(x.u_atlasTexture,Yn)}},{key:"reallocateAttachments",value:function(p){this.totalCount=p,p>this.bufferCapacity&&(this.bufferCapacity=Math.max(p,Math.ceil(this.bufferCapacity*1.5)||10),xe(g,"reallocate",this,3)([this.bufferCapacity]))}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(p,v){var b=v.gl;this.totalCount!==0&&b.drawArraysInstanced(p,0,this.VERTICES,this.totalCount)}}])})(qt);return D(u,"labelMargin",l),new u(a,n,e)}var Pt=5;function Xa(a,n){return[].concat(V(n),V(a.map(function(e){var t;return{attributes:(t=e.attributes)!==null&&t!==void 0?t:[]}})))}function yn(a,n){var e=Ke(Xa(a,n)),t=new Set(a.flatMap(function(d){var c;return(c=d.attributes)!==null&&c!==void 0?c:[]}).map(function(d){return d.name.replace(/^a_/,"")})),r={},i={},o=O(t),s;try{for(o.s();!(s=o.n()).done;){var l=s.value;r[l]=e.offsets[l],i[l]=e.specs[l]}}catch(d){o.e(d)}finally{o.f()}return B(B({},e),{},{offsets:r,specs:i})}function Mu(a,n){var e=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_pickingPadding","u_nodeDataTexture","u_layerAttributeTexture"]),t=new Set,r=a.flatMap(function(f){return f.uniforms}).filter(function(f){return e.has(f.name)||t.has(f.name)?!1:(t.add(f.name),!0)}).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),i=n.flatMap(function(f){return f.uniforms}).filter(function(f){return e.has(f.name)||t.has(f.name)?!1:(t.add(f.name),!0)}).map(function(f){return"uniform ".concat(f.type," ").concat(f.name,";")}).join(`
`),o=Xa(a,n),s=new Set,l=o.flatMap(function(f){return f.attributes}).filter(function(f){var g=f.name.replace(/^a_/,"");return s.has(g)?!1:(s.add(g),!0)}).map(function(f){var g=f.name.replace(/^a_/,""),m=f.size===1?"float":"vec".concat(f.size);return"out ".concat(m," v_").concat(g,";")}).join(`
`),d=pn(Ke(o),{varPrefix:"layer",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),c=d.fetchCode,h=d.varyingAssignments,u=`#version 300 es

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
`).concat(vt,`
`).concat(Ht,`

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
`).concat(h,`
}
`);return u}function Ou(a,n,e){var t=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!0,r=n.map(function(g,m){var p="layer_".concat(g.name),v=[].concat(V(g.attributes.map(function(b){return"v_".concat(b.name.replace(/^a_/,""))})),V(g.uniforms.map(function(b){return b.name}))).join(", ");return"  // Layer ".concat(m+1,": ").concat(g.name,`
  color = blendOver(color, `).concat(p,"(").concat(v,"));")}).join(`

`),i=new Set(["u_correctionRatio"]),o=new Set,s=a.flatMap(function(g){return g.uniforms}).filter(function(g){return i.has(g.name)||o.has(g.name)?!1:(o.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),l=n.flatMap(function(g){return g.uniforms}).filter(function(g){return i.has(g.name)||o.has(g.name)?!1:(o.add(g.name),!0)}).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),d=new Set,c=Xa(a,n).flatMap(function(g){return g.attributes}).filter(function(g){var m=g.name.replace(/^a_/,"");return d.has(m)?!1:(d.add(m),!0)}).map(function(g){var m=g.name.replace(/^a_/,""),p=g.size===1?"float":"vec".concat(g.size);return"in ".concat(p," v_").concat(m,";")}).join(`
`),h=Xr(a),u=Eu(a,e),f=`#version 300 es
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
`).concat(h,`

// Shape selector function (sets context.sdf and context.inradiusFactor)
`).concat(u,`

// Layer functions
`).concat(n.map(function(g){return g.glsl}).join(`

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
`);return f}function Bu(a,n){var e=new Set;return e.add("u_matrix"),e.add("u_sizeRatio"),e.add("u_correctionRatio"),e.add("u_cameraAngle"),e.add("u_pickingPadding"),e.add("u_nodeDataTexture"),e.add("u_nodeDataTextureWidth"),e.add("u_layerAttributeTexture"),e.add("u_layerAttributeTextureWidth"),e.add("u_layerAttributeTexelsPerNode"),a.forEach(function(t){t.uniforms.forEach(function(r){return e.add(r.name)})}),n.forEach(function(t){t.uniforms.forEach(function(r){return e.add(r.name)})}),Array.from(e)}function $u(a){var n=WebGL2RenderingContext,e=n.UNSIGNED_BYTE,t=n.FLOAT;return[{name:"a_nodeIndex",size:1,type:t},{name:"a_id",size:4,type:e,normalized:!0},{name:"a_opacity",size:1,type:t}]}function es(a){var n=a.shapes,e=a.layers,t=a.shapeGlobalIds,r=a.antialias,i=r===void 0?!0:r;return{vertexShader:Mu(n,e),fragmentShader:Ou(n,e,t,i),uniforms:Bu(n,e),attributes:$u()}}function ms(a,n,e){var t=yn(a,n),r=t.specs;return Object.keys(r).map(function(i){return"flat ".concat(e," ").concat(r[i].size===1?"float":"vec".concat(r[i].size)," v_").concat(i,";")}).join(`
`)}function Wu(a){var n,e,t=a.shapes,r=a.layers,i=a.shapeGlobalIds,o=pn(yn(t,r),{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),s=t.length===1?"float inradiusFactor = ".concat(pe((n=t[0].inradiusFactor)!==null&&n!==void 0?n:1),";"):"float inradiusFactor = ".concat(pe((e=t[0].inradiusFactor)!==null&&e!==void 0?e:1),`;
  switch (int(shapeId)) {
`).concat(t.map(function(d,c){var h,u=i?i[c]:c;return"    case ".concat(u,": inradiusFactor = ").concat(pe((h=d.inradiusFactor)!==null&&h!==void 0?h:1),"; break;")}).join(`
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

`).concat(vt,`
`).concat(Ht,`
`).concat(bn,`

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
`);return l}function Uu(a){var n=a.shapes,e=a.layers,t=a.shapeGlobalIds,r=Xr(n),i=Xn(n).map(function(u){return"uniform ".concat(u.type," ").concat(u.name,";")}).join(`
`),o=function(f){return Wa(f,"nodeUV","1.0")},s;if(n.length===1)s="float nodeSdfNormalized = ".concat(o(n[0]),";");else{var l=n.map(function(u,f){var g=t?t[f]:f;return"    case ".concat(g,": nodeSdfNormalized = ").concat(o(u),"; break;")}).join(`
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
  vec2 nodeUV = vec2(rotatedScreenUV.x, -rotatedScreenUV.y) / effectiveRadius;`,h=`#version 300 es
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
`.concat(ms(n,e,"in"),`

uniform float u_cameraAngle;
`).concat(i,`

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 fragPicking;

`).concat(r,`
`).concat(Su,`
`).concat(Au,`
`).concat(wu,`
`).concat(Ru,`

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
`);return h}function Hu(a){var n=["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"],e=O(Xn(a)),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;n.includes(r.name)||n.push(r.name)}}catch(i){e.e(i)}finally{e.f()}return n}function qu(a){return{vertexShader:Wu(a),fragmentShader:Uu(a),uniforms:Hu(a.shapes)}}function ju(a,n,e,t){var r,i,o=t.label,s=o===void 0?{}:o,l=t.shapes,d=t.layers,c=t.getAttributeTexture,h=t.shapeGlobalIds;if(l.length===0)throw new Error("createBackdropProgram: at least one shape must be provided in 'shapes'");var u=(r=s.margin)!==null&&r!==void 0?r:5,f=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},g={shapes:l,layers:d,shapeGlobalIds:h},m=qu(g),p=(function(v){function b(){var x;Q(this,b);for(var _=arguments.length,y=new Array(_),E=0;E<_;E++)y[E]=arguments[E];return x=he(this,b,[].concat(y)),D(x,"totalBackdropCount",0),D(x,"bufferCapacity",0),x}return fe(b,v),J(b,[{key:"getDefinition",value:function(){var _=WebGL2RenderingContext,y=_.FLOAT,E=_.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:m.vertexShader,FRAGMENT_SHADER_SOURCE:m.fragmentShader,METHOD:E,UNIFORMS:m.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:y},{name:"a_labelWidth",size:1,type:y},{name:"a_labelHeight",size:1,type:y},{name:"a_textHeight",size:1,type:y},{name:"a_positionMode",size:1,type:y},{name:"a_labelAngle",size:1,type:y},{name:"a_backdropColor",size:4,type:y},{name:"a_backdropShadowColor",size:4,type:y},{name:"a_backdropShadowBlur",size:1,type:y},{name:"a_backdropPadding",size:1,type:y},{name:"a_backdropBorderColor",size:4,type:y},{name:"a_backdropExtra",size:4,type:y},{name:"a_labelBoxOffset",size:2,type:y}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:y}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processBackdrop",value:function(_,y){var E=this.floats,T=this.STRIDE,A=_*T;E[A++]=y.nodeIndex,E[A++]=y.labelWidth,E[A++]=y.labelHeight,E[A++]=y.textHeight,E[A++]=vn[y.position],E[A++]=y.labelAngle,E[A++]=y.backdropColor[0],E[A++]=y.backdropColor[1],E[A++]=y.backdropColor[2],E[A++]=y.backdropColor[3],E[A++]=y.backdropShadowColor[0],E[A++]=y.backdropShadowColor[1],E[A++]=y.backdropShadowColor[2],E[A++]=y.backdropShadowColor[3],E[A++]=y.backdropShadowBlur,E[A++]=y.backdropPadding,E[A++]=y.backdropBorderColor[0],E[A++]=y.backdropBorderColor[1],E[A++]=y.backdropBorderColor[2],E[A++]=y.backdropBorderColor[3],E[A++]=y.backdropBorderWidth,E[A++]=y.backdropCornerRadius,E[A++]=y.backdropLabelPadding,E[A++]=y.backdropArea,E[A++]=y.labelBoxOffset[0],E[A++]=y.labelBoxOffset[1]}},{key:"setUniforms",value:function(_,y){var E=y.gl,T=y.uniformLocations;E.uniformMatrix3fv(T.u_matrix,!1,_.matrix),E.uniform1f(T.u_sizeRatio,_.sizeRatio),E.uniform1f(T.u_correctionRatio,_.correctionRatio),E.uniform1f(T.u_cameraAngle,_.cameraAngle),E.uniform2f(T.u_resolution,_.width*_.pixelRatio,_.height*_.pixelRatio),E.uniform1f(T.u_pixelRatio,_.pixelRatio),E.uniform1f(T.u_labelMargin,b.labelMargin),E.uniform1f(T.u_zoomLabelSizeRatio,1/f(_.zoomRatio)),E.uniform1f(T.u_labelPixelSnapping,_.labelPixelSnapping),E.uniform1i(T.u_nodeDataTexture,_.nodeDataTextureUnit),E.uniform1i(T.u_nodeDataTextureWidth,_.nodeDataTextureWidth),E.uniform1i(T.u_nodeFrameTexture,_.nodeFrameTextureUnit),E.uniform1i(T.u_nodeFrameTextureWidth,_.nodeFrameTextureWidth);var A=c();T.u_layerAttributeTexture&&A&&(A.bind(Pt),E.uniform1i(T.u_layerAttributeTexture,Pt),E.uniform1i(T.u_layerAttributeTextureWidth,A.getTextureWidth()),E.uniform1i(T.u_layerAttributeTexelsPerNode,A.getTexelsPerItem()));var S=O(Xn(l)),k;try{for(S.s();!(k=S.n()).done;){var w=k.value;this.setTypedUniform(w,y)}}catch(R){S.e(R)}finally{S.f()}}},{key:"hasNothingToRender",value:function(){return this.totalBackdropCount===0}},{key:"drawWebGL",value:function(_,y){var E=y.gl;this.totalBackdropCount!==0&&(this.isInstanced?E.drawArraysInstanced(_,0,this.VERTICES,this.totalBackdropCount):E.drawArrays(_,0,this.totalBackdropCount*this.VERTICES))}},{key:"reallocate",value:function(_){this.totalBackdropCount=_,_>this.bufferCapacity&&(this.bufferCapacity=Math.max(_,Math.ceil(this.bufferCapacity*1.5)||10),xe(b,"reallocate",this,3)([this.bufferCapacity]))}}])})(qt);return D(p,"labelMargin",u),new p(a,n,e)}var bs=(function(a){function n(){var e;Q(this,n);for(var t=arguments.length,r=new Array(t),i=0;i<t;i++)r[i]=arguments[i];return e=he(this,n,[].concat(r)),D(e,"totalCharacterCount",0),D(e,"bufferCapacity",0),e}return fe(n,a),J(n,[{key:"processLabel",value:function(t,r,i){if(i.hidden||!i.text)return 0;for(var o=i.text,s=o.length,l=0;l<s;l++){var d=o[l];this.processCharacter(r+l,i,d,l)}return s}},{key:"hasNothingToRender",value:function(){return this.totalCharacterCount===0}},{key:"drawWebGL",value:function(t,r){var i=r.gl;this.totalCharacterCount!==0&&(this.isInstanced?i.drawArraysInstanced(t,0,this.VERTICES,this.totalCharacterCount):i.drawArrays(t,0,this.totalCharacterCount*this.VERTICES))}},{key:"reallocate",value:function(t){this.totalCharacterCount=t,t>this.bufferCapacity&&(this.bufferCapacity=Math.max(t,Math.ceil(this.bufferCapacity*1.5)||1e3),xe(n,"reallocate",this,3)([this.bufferCapacity]))}}])})(qt);function Vu(){var a=`#version 300 es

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

`.concat(vt,`
`).concat(Ht,`
`).concat(bn,`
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
`);return a}var Xu=`#version 300 es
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
`;function Yu(a,n,e,t){var r,i,o=t.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:mn,d=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},c=Vu(),h=(function(u){function f(){var g;Q(this,f);for(var m=arguments.length,p=new Array(m),v=0;v<m;v++)p[v]=arguments[v];return g=he(this,f,[].concat(p)),D(g,"totalCount",0),D(g,"bufferCapacity",0),g}return fe(f,u),J(f,[{key:"getDefinition",value:function(){var m=WebGL2RenderingContext,p=m.FLOAT,v=m.UNSIGNED_BYTE,b=m.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:c,FRAGMENT_SHADER_SOURCE:Xu,METHOD:b,UNIFORMS:["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_pixelRatio","u_labelMargin","u_zoomLabelSizeRatio","u_labelPixelSnapping","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth"],ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:p},{name:"a_id",size:4,type:v,normalized:!0},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_labelWidth",size:1,type:p},{name:"a_labelHeight",size:1,type:p},{name:"a_textHeight",size:1,type:p},{name:"a_positionMode",size:1,type:p},{name:"a_labelAngle",size:1,type:p},{name:"a_padding",size:1,type:p}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:p}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"processLabelBackground",value:function(m,p){var v=this.floats,b=this.ints,x=m*this.STRIDE;v[x++]=p.nodeIndex,b[x++]=p.id,v[x++]=p.color,v[x++]=p.labelWidth,v[x++]=p.labelHeight,v[x++]=p.textHeight,v[x++]=p.positionMode,v[x++]=p.labelAngle,v[x++]=p.padding}},{key:"setUniforms",value:function(m,p){var v=p.gl,b=p.uniformLocations;v.uniformMatrix3fv(b.u_matrix,!1,m.matrix),v.uniform1f(b.u_sizeRatio,m.sizeRatio),v.uniform1f(b.u_correctionRatio,m.correctionRatio),v.uniform1f(b.u_cameraAngle,m.cameraAngle),v.uniform2f(b.u_resolution,m.width*m.pixelRatio,m.height*m.pixelRatio),v.uniform1f(b.u_pixelRatio,m.pixelRatio),v.uniform1f(b.u_labelMargin,f.labelMargin),v.uniform1f(b.u_zoomLabelSizeRatio,1/d(m.zoomRatio)),v.uniform1f(b.u_labelPixelSnapping,m.labelPixelSnapping),v.uniform1f(b.u_pickingPadding,m.labelPickingPadding),v.uniform1i(b.u_nodeDataTexture,m.nodeDataTextureUnit),v.uniform1i(b.u_nodeDataTextureWidth,m.nodeDataTextureWidth),v.uniform1i(b.u_nodeFrameTexture,m.nodeFrameTextureUnit),v.uniform1i(b.u_nodeFrameTextureWidth,m.nodeFrameTextureWidth)}},{key:"hasNothingToRender",value:function(){return this.totalCount===0}},{key:"drawWebGL",value:function(m,p){var v=p.gl;this.totalCount!==0&&v.drawArraysInstanced(v.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(m){this.totalCount=m,m>this.bufferCapacity&&(this.bufferCapacity=Math.max(m,Math.ceil(this.bufferCapacity*1.5)||10),xe(f,"reallocate",this,3)([this.bufferCapacity]))}}])})(qt);return D(h,"labelMargin",l),new h(a,n,e)}var st={fontSize:64,buffer:8,radius:24,cutoff:.25,maxTextureSize:2048,debounceTimeout:100},Un=2,qn=1e20;function Ku(a,n,e,t,r){var i=a+r*4,o=document.createElement("canvas");o.width=i,o.height=i;var s=o.getContext("2d",{willReadFrequently:!0});return s.font="".concat(t," ").concat(e," ").concat(a,"px ").concat(n),s.textBaseline="alphabetic",s.textAlign="left",s.fillStyle="black",{ctx:s,canvasSize:i,gridOuter:new Float64Array(i*i),gridInner:new Float64Array(i*i),f:new Float64Array(i),z:new Float64Array(i+1),v:new Uint16Array(i)}}function Zu(a,n,e,t,r){var i=a.ctx,o=a.canvasSize,s=i.measureText(n),l=s.width,d=s.actualBoundingBoxAscent,c=s.actualBoundingBoxDescent,h=s.actualBoundingBoxLeft,u=s.actualBoundingBoxRight,f=Math.ceil(d),g=Math.ceil(h),m=Math.max(0,Math.min(o-e,Math.ceil(h)+Math.ceil(u))),p=Math.min(o-e,f+Math.ceil(c)),v=m+2*e,b=p+2*e,x=Math.max(v*b,0),_=new Uint8ClampedArray(x),y={data:_,width:v,height:b,glyphWidth:m,glyphHeight:p,glyphTop:f,glyphLeft:g,glyphAdvance:l};if(m===0||p===0)return y;var E=a.gridInner,T=a.gridOuter;i.clearRect(e,e,m,p),i.fillText(n,e+g,e+f);var A=i.getImageData(e,e,m,p);T.fill(qn,0,x),E.fill(0,0,x);for(var S=0;S<p;S++)for(var k=0;k<m;k++){var w=A.data[4*(S*m+k)+3]/255;if(w!==0){var R=(S+e)*v+k+e;if(w===1)T[R]=0,E[R]=qn;else{var C=.5-w;T[R]=C>0?C*C:0,E[R]=C<0?C*C:0}}}ts(T,0,0,v,b,v,a.f,a.v,a.z),ts(E,e,e,m,p,v,a.f,a.v,a.z);for(var L=0;L<x;L++){var P=Math.sqrt(T[L])-Math.sqrt(E[L]);_[L]=Math.round(255-255*(P/t+r))}return y}function ts(a,n,e,t,r,i,o,s,l){for(var d=n;d<n+t;d++)ns(a,e*i+d,i,r,o,s,l);for(var c=e;c<e+r;c++)ns(a,c*i+n,1,t,o,s,l)}function ns(a,n,e,t,r,i,o){i[0]=0,o[0]=-qn,o[1]=qn,r[0]=a[n];for(var s=1,l=0,d=0;s<t;s++){r[s]=a[n+s*e];var c=s*s;do{var h=i[l];d=(r[s]-r[h]+c-h*h)/(s-h)/2}while(d<=o[l]&&--l>-1);l++,i[l]=s,o[l]=d,o[l+1]=qn}for(var u=0,f=0;u<t;u++){for(;o[f+1]<u;)f++;var g=i[f],m=u-g;a[n+u*e]=r[g]+m*m}}var Ut=(function(a){function n(){var e,t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return Q(this,n),e=he(this,n),D(e,"fonts",new Map),D(e,"textures",[]),D(e,"cursor",{x:0,y:0,rowHeight:0,atlasIndex:0}),D(e,"pendingGlyphs",[]),D(e,"debounceTimer",null),e.options=B(B({},st),t),e.canvas=document.createElement("canvas"),e.canvas.width=e.options.maxTextureSize,e.canvas.height=e.options.maxTextureSize,e.ctx=e.canvas.getContext("2d",{willReadFrequently:!0}),e.measureCanvas=document.createElement("canvas"),e.measureCtx=e.measureCanvas.getContext("2d"),e.textures.push(e.ctx.getImageData(0,0,1,1)),e}return fe(n,a),J(n,[{key:"getFontKey",value:function(t){return"".concat(t.family,"-").concat(t.weight,"-").concat(t.style)}},{key:"registerFont",value:function(t){var r=this.getFontKey(t);if(this.fonts.has(r))return r;var i=Ku(this.options.fontSize,t.family,t.weight,t.style,this.options.buffer);return this.fonts.set(r,{descriptor:t,generator:i,glyphs:new Map}),r}},{key:"ensureGlyphs",value:function(t,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered. Call registerFont() first.'));var o=!1,s=O(t),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,c=d.codePointAt(0);c!==void 0&&(i.glyphs.has(c)||(this.pendingGlyphs.push({fontKey:r,charCode:c}),o=!0))}}catch(h){s.e(h)}finally{s.f()}o&&this.scheduleTextureGeneration()}},{key:"measureText",value:function(t,r){var i=this.fonts.get(r);if(!i)throw new Error('Font "'.concat(r,'" is not registered.'));var o=i.descriptor,s=o.family,l=o.weight,d=o.style;return this.measureCtx.font="".concat(d," ").concat(l," ").concat(this.options.fontSize,"px ").concat(s),this.measureCtx.measureText(t).width}},{key:"getGlyph",value:function(t,r){var i=this.fonts.get(r);if(i)return i.glyphs.get(t)}},{key:"getTextures",value:function(){return this.textures}},{key:"getFontCount",value:function(){return this.fonts.size}},{key:"getGlyphCount",value:function(){var t=0,r=O(this.fonts.values()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;t+=o.glyphs.size}}catch(s){r.e(s)}finally{r.f()}return t}},{key:"hasPendingGlyphs",value:function(){return this.pendingGlyphs.length>0}},{key:"flush",value:function(){this.debounceTimer&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),this.generateTextures()}},{key:"destroy",value:function(){this.debounceTimer&&clearTimeout(this.debounceTimer),this.fonts.clear(),this.textures=[],this.pendingGlyphs=[],this.removeAllListeners()}},{key:"scheduleTextureGeneration",value:function(){var t=this;this.debounceTimer===null&&(this.options.debounceTimeout===null?this.generateTextures():this.debounceTimer=setTimeout(function(){t.debounceTimer=null,t.generateTextures()},this.options.debounceTimeout))}},{key:"generateTextures",value:function(){if(this.pendingGlyphs.length!==0){var t=this.options,r=t.maxTextureSize,i=t.buffer,o=t.radius,s=t.cutoff,l=O(this.pendingGlyphs),d;try{for(l.s();!(d=l.n()).done;){var c=d.value,h=c.fontKey,u=c.charCode,f=this.fonts.get(h);if(!(!f||f.glyphs.has(u))){var g=String.fromCodePoint(u),m=Zu(f.generator,g,i,o,s),p=m.width,v=m.height;this.cursor.x+p+Un>r&&(this.cursor.x=0,this.cursor.y+=this.cursor.rowHeight+Un,this.cursor.rowHeight=0),this.cursor.y+v+Un>r&&(this.finalizeCurrentTexture(),this.cursor={x:0,y:0,rowHeight:0,atlasIndex:this.cursor.atlasIndex+1},this.ctx.clearRect(0,0,r,r));for(var b=m.data,x=new Uint8ClampedArray(p*v*4),_=0;_<b.length;_++){var y=_*4;x[y]=255,x[y+1]=255,x[y+2]=255,x[y+3]=b[_]}var E=new ImageData(x,p,v);this.ctx.putImageData(E,this.cursor.x,this.cursor.y);var T={charCode:u,width:m.glyphWidth,height:m.glyphHeight,bearingX:-m.glyphLeft-i,bearingY:m.glyphTop+i,advance:m.glyphAdvance,atlasX:this.cursor.x,atlasY:this.cursor.y,atlasWidth:p,atlasHeight:v,atlasIndex:this.cursor.atlasIndex};f.glyphs.set(u,T),this.cursor.x+=p+Un,this.cursor.rowHeight=Math.max(this.cursor.rowHeight,v)}}}catch(A){l.e(A)}finally{l.f()}this.finalizeCurrentTexture(),this.pendingGlyphs=[],this.emit(n.ATLAS_UPDATED_EVENT,{textures:this.textures,glyphCount:this.getGlyphCount()})}}},{key:"finalizeCurrentTexture",value:function(){var t=this.options.maxTextureSize,r=this.cursor.y>0||this.cursor.rowHeight>0,i=Math.min(t,Math.max(this.cursor.x,r?t:1)),o=Math.min(t,this.cursor.y+this.cursor.rowHeight+Un),s=this.ctx.getImageData(0,0,i,o);this.cursor.atlasIndex>=this.textures.length?this.textures.push(s):this.textures[this.cursor.atlasIndex]=s}}])})(ss.EventEmitter);D(Ut,"ATLAS_UPDATED_EVENT","atlasUpdated");var Qu=st.fontSize;function Ju(){var a=`  // -------------------------------------------------------------------------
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
const float ATLAS_FONT_SIZE = `.concat(pe(Qu),`;

// ============================================================================
// Helper Functions
// ============================================================================

`).concat(vt,`
`).concat(Ht,`
`).concat(bn,`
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
`);return n}function eh(){var a=`#version 300 es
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
`;return a}function th(){return["u_matrix","u_sizeRatio","u_correctionRatio","u_cameraAngle","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_pixelRatio","u_nodeDataTexture","u_nodeDataTextureWidth","u_nodeFrameTexture","u_nodeFrameTextureWidth","u_zoomLabelSizeRatio","u_labelPixelSnapping"]}function nh(){return{vertexShader:Ju(),fragmentShader:eh(),uniforms:th()}}function ah(a,n,e,t){var r,i,o=t.label,s=o===void 0?{}:o,l=(r=s.margin)!==null&&r!==void 0?r:mn,d=(i=s.zoomToLabelSizeRatioFunction)!==null&&i!==void 0?i:function(){return 1},c=nh(),h=(function(u){function f(g,m,p){var v,b,x,_;if(Q(this,f),_=he(this,f,[g,m,p]),D(_,"atlasTexture",null),D(_,"atlasNeedsUpdate",!1),D(_,"labelGlyphCache",new Map),_.atlasFontSize=st.fontSize*Wn(),_.atlasManager=new Ut({fontSize:_.atlasFontSize}),_.gamma=.025,_.sdfBuffer=st.cutoff,_.atlasTexture=g.createTexture(),!_.atlasTexture)throw new Error("NodeLabelProgram: failed to create atlas texture");g.bindTexture(g.TEXTURE_2D,_.atlasTexture),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR),g.bindTexture(g.TEXTURE_2D,null),_.atlasManager.on(Ut.ATLAS_UPDATED_EVENT,function(){_.atlasNeedsUpdate=!0});var y={family:((v=s.font)===null||v===void 0?void 0:v.family)||"sans-serif",weight:((b=s.font)===null||b===void 0?void 0:b.weight)||"normal",style:((x=s.font)===null||x===void 0?void 0:x.style)||"normal"};return _.defaultFontKey=_.atlasManager.registerFont(y),_}return fe(f,u),J(f,[{key:"getDefinition",value:function(){var m=WebGL2RenderingContext,p=m.FLOAT,v=m.UNSIGNED_BYTE,b=m.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:c.vertexShader,FRAGMENT_SHADER_SOURCE:c.fragmentShader,METHOD:b,UNIFORMS:c.uniforms,ATTRIBUTES:[{name:"a_nodeIndex",size:1,type:p},{name:"a_charOffset",size:2,type:p},{name:"a_charSize",size:2,type:p},{name:"a_texCoords",size:4,type:p},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_margin",size:1,type:p},{name:"a_positionMode",size:1,type:p},{name:"a_labelWidth",size:1,type:p},{name:"a_labelHeight",size:1,type:p},{name:"a_verticalCenter",size:1,type:p},{name:"a_textHeight",size:1,type:p},{name:"a_labelAngle",size:1,type:p}],CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:p}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(m,p){if(p.hidden||!p.text){this.labelGlyphCache.delete(m);return}var v=p.text,b=p.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(v,b);var x=[],_=[],y=0,E=0,T=0,A=O(v),S;try{for(A.s();!(S=A.n()).done;){var k=S.value,w=k.codePointAt(0);if(w===void 0){x.push(void 0),_.push(y);continue}var R=this.atlasManager.getGlyph(w,b);x.push(R),_.push(y),R&&(y+=R.advance,E=Math.max(E,R.bearingY),T=Math.max(T,R.atlasHeight-R.bearingY))}}catch(C){A.e(C)}finally{A.f()}this.labelGlyphCache.set(m,{glyphs:x,xOffsets:_,totalWidth:y,totalHeight:E+T,verticalCenterOffset:(E-T)/2})}},{key:"processCharacter",value:function(m,p,v,b){var x=this.floats,_=this.STRIDE,y=m*_,E=this.labelGlyphCache.get(p.parentKey);if(!E||!E.glyphs[b]){for(var T=0;T<_;T++)x[y+T]=0;return}var A=E.glyphs[b],S=E.xOffsets[b],k=p.size/this.atlasFontSize,w=Xe(p.color),R=y;x[R++]=p.nodeIndex,x[R++]=(S+A.bearingX)*k,x[R++]=-A.bearingY*k,x[R++]=A.atlasWidth*k,x[R++]=A.atlasHeight*k,x[R++]=A.atlasX,x[R++]=A.atlasY,x[R++]=A.atlasWidth,x[R++]=A.atlasHeight,x[R++]=w,x[R++]=p.margin,x[R++]=vn[p.position],x[R++]=E.totalWidth*k,x[R++]=p.size,x[R++]=E.verticalCenterOffset*k,x[R++]=E.totalHeight*k,x[R++]=p.labelAngle}},{key:"processLabel",value:function(m,p,v){return this.prepareLabelGlyphs(m,v),xe(f,"processLabel",this,3)([m,p,v])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var m=this.normalProgram.gl,p=this.atlasManager.getTextures();if(p.length!==0){var v=p[0];m.bindTexture(m.TEXTURE_2D,this.atlasTexture),m.texImage2D(m.TEXTURE_2D,0,m.RGBA,v.width,v.height,0,m.RGBA,m.UNSIGNED_BYTE,v.data),m.bindTexture(m.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(m,p){var v=p.gl,b=p.uniformLocations;v.uniformMatrix3fv(b.u_matrix,!1,m.matrix),v.uniform1f(b.u_sizeRatio,m.sizeRatio),v.uniform1f(b.u_correctionRatio,m.correctionRatio),v.uniform1f(b.u_cameraAngle,m.cameraAngle),v.uniform2f(b.u_resolution,m.width*m.pixelRatio,m.height*m.pixelRatio);var x=this.atlasManager.getTextures();x.length>0?v.uniform2f(b.u_atlasSize,x[0].width,x[0].height):v.uniform2f(b.u_atlasSize,1,1),v.activeTexture(v.TEXTURE0),v.bindTexture(v.TEXTURE_2D,this.atlasTexture),v.uniform1i(b.u_atlas,0),b.u_nodeDataTexture!==void 0&&v.uniform1i(b.u_nodeDataTexture,m.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&v.uniform1i(b.u_nodeDataTextureWidth,m.nodeDataTextureWidth),v.uniform1i(b.u_nodeFrameTexture,m.nodeFrameTextureUnit),v.uniform1i(b.u_nodeFrameTextureWidth,m.nodeFrameTextureWidth),v.uniform1f(b.u_gamma,this.gamma),v.uniform1f(b.u_sdfBuffer,this.sdfBuffer),v.uniform1f(b.u_pixelRatio,m.pixelRatio),v.uniform1f(b.u_zoomLabelSizeRatio,1/f.zoomToLabelSizeRatioFunction(m.zoomRatio)),v.uniform1f(b.u_labelPixelSnapping,m.labelPixelSnapping)}},{key:"renderProgram",value:function(m,p){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),xe(f,"renderProgram",this,3)([m,p])}},{key:"registerFont",value:function(m){var p=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",v=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:m,weight:p,style:v})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"measureLabel",value:function(m,p,v){var b=v||this.defaultFontKey;this.atlasManager.ensureGlyphs(m,b),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var x=0,_=0,y=0,E=O(m),T;try{for(E.s();!(T=E.n()).done;){var A=T.value,S=A.codePointAt(0);if(S!==void 0){var k=this.atlasManager.getGlyph(S,b);k&&(x+=k.advance,_=Math.max(_,k.bearingY),y=Math.max(y,k.atlasHeight-k.bearingY))}}}catch(R){E.e(R)}finally{E.f()}var w=p/this.atlasFontSize;return{width:x*w,height:p,textHeight:(_+y)*w}}},{key:"ensureGlyphsReady",value:function(m,p){var v=p||this.defaultFontKey,b=O(m),x;try{for(b.s();!(x=b.n()).done;){var _=x.value;this.atlasManager.ensureGlyphs(_,v)}}catch(y){b.e(y)}finally{b.f()}this.atlasManager.flush()}},{key:"kill",value:function(){var m=this.normalProgram.gl;this.atlasTexture&&(m.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),xe(f,"kill",this,3)([])}}])})(bs);return D(h,"labelMargin",l),D(h,"zoomToLabelSizeRatioFunction",d),new h(a,n,e)}var rh=`#version 300 es
precision highp float;

in float v_edgeDist;

// R32F target: only the .r channel is stored.
out vec4 fragColor;

void main() {
  fragColor = vec4(v_edgeDist, 0.0, 0.0, 0.0);
}
`;function ih(a,n,e){var t=Xr(a),r=Xn(a).map(function(g){return"uniform ".concat(g.type," ").concat(g.name,";")}).join(`
`),i=Lu(a,e),o=i.code,s=i.multiShape,l=yn(a,n),d=Object.keys(l.specs).map(function(g){return"float v_".concat(g,";")}).join(`
`),c=pn(l,{varPrefix:"nodeAttr",baseTexelExpr:"nodeIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture"}),h=c.fetchCode,u=c.varyingAssignments,f=`#version 300 es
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

`).concat(vt,`
`).concat(Ht,`
`).concat(t,`
`).concat(o,`
`).concat(fs,`

void main() {
  int nodeIdx = int(a_nodeIndex);
`).concat(h,`
`).concat(u,`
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
`);return f}var ys=(function(){function a(n,e){Q(this,a),D(this,"uniformLocations",{});var t=e.shapes,r=e.layers,i=e.shapeGlobalIds;if(t.length===0)throw new Error("NodeLabelFramePass: at least one shape must be provided");this.gl=n,this.shapeUniforms=Xn(t),this.hasAttributeData=Object.keys(yn(t,r).offsets).length>0,this.vertexShader=qr(n,ih(t,r,i)),this.fragmentShader=jr(n,rh),this.program=Vr(n,[this.vertexShader,this.fragmentShader]);var o=["u_cameraAngle","u_nodeDataTexture","u_nodeDataTextureWidth","u_frameTextureWidth","u_frameTextureHeight","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode"].concat(V(this.shapeUniforms.map(function(v){return v.name}))),s=O(o),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;this.uniformLocations[d]=n.getUniformLocation(this.program,d)}}catch(v){s.e(v)}finally{s.f()}var c=a.FLOATS_PER_POINT*4;this.vao=n.createVertexArray(),this.buffer=n.createBuffer(),n.bindVertexArray(this.vao),n.bindBuffer(n.ARRAY_BUFFER,this.buffer);var h=O([["a_nodeIndex",0],["a_positionMode",4],["a_labelAngle",8]]),u;try{for(h.s();!(u=h.n()).done;){var f=ne(u.value,2),g=f[0],m=f[1],p=n.getAttribLocation(this.program,g);p>=0&&(n.enableVertexAttribArray(p),n.vertexAttribPointer(p,1,n.FLOAT,!1,c,m))}}catch(v){h.e(v)}finally{h.f()}n.bindVertexArray(null)}return J(a,[{key:"run",value:function(e,t,r,i,o){if(t!==0){var s=this.gl;s.useProgram(this.program),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buffer),s.bufferData(s.ARRAY_BUFFER,e.subarray(0,t*a.FLOATS_PER_POINT),s.DYNAMIC_DRAW);var l=this.uniformLocations;s.uniform1f(l.u_cameraAngle,i.cameraAngle),s.uniform1i(l.u_nodeDataTexture,i.nodeDataTextureUnit),s.uniform1i(l.u_nodeDataTextureWidth,i.nodeDataTextureWidth),s.uniform1f(l.u_frameTextureWidth,r.getTextureWidth()),s.uniform1f(l.u_frameTextureHeight,r.getTextureHeight()),this.hasAttributeData&&o&&(o.bind(Pt),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Pt),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var d=O(this.shapeUniforms),c;try{for(d.s();!(c=d.n()).done;){var h=c.value;Zr(s,this.uniformLocations[h.name],h)}}catch(u){d.e(u)}finally{d.f()}r.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,t),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var e=this.gl;e.deleteProgram(this.program),e.deleteShader(this.vertexShader),e.deleteShader(this.fragmentShader),e.deleteBuffer(this.buffer),e.deleteVertexArray(this.vao)}}])})();D(ys,"FLOATS_PER_POINT",3);function xs(a,n,e,t,r){var i,o=t.label,s=o===void 0?{}:o,l=t.shapes;if(l.length===0)throw new Error("createNodeProgram: at least one shape must be provided in 'shapes'");var d={},c=[],h;l.forEach(function(T,A){var S=xu(T);A===0&&(h=S),d[T.name]=A,c[A]=Vn(S)});var u=V(t.layers),f=es({shapes:l,layers:u,shapeGlobalIds:l.length>1?c:void 0,antialias:r}),g=ah(a,null,e,{label:s}),m=ju(a,null,e,{shapes:l,layers:u,getAttributeTexture:function(){return E.getAttributeTexture()},label:s,shapeGlobalIds:l.length>1?c:void 0}),p=Yu(a,n,e,{label:s}),v=t.labelAttachments&&Object.keys(t.labelAttachments).length>0?zu(a,null,e,{label:s}):null,b=new ys(a,{shapes:l,layers:u,shapeGlobalIds:l.length>1?c:void 0}),x=Xa(l,u),_=Ke(x),y=(i=(function(T){function A(S,k,w){var R;Q(this,A),R=he(this,A,[S,k,w]),D(R,"layerLifecycles",new Map),D(R,"layersNeedingRegeneration",new Set),D(R,"attrDescriptors",[]),R._pickingBuffer=k;var C=y.layerTextures.get(S);C||(C=new qa(S,_),y.layerTextures.set(S,C)),R.layerAttributeTexture=C;var L=y.textureRefCounts.get(S)||0;y.textureRefCounts.set(S,L+1),R.packedAttributeData=new Float32Array(_.floatsPerItem),u.forEach(function(z,N){if(z.lifecycle){var F={gl:S,renderer:{refresh:function(){return w.refresh()}},getUniformLocation:function(H){return S.getUniformLocation(R.normalProgram.program,H)},requestShaderRegeneration:function(){R.layersNeedingRegeneration.add(N)},requestRefresh:function(){w.refresh()}},I=z.lifecycle(F);R.layerLifecycles.set(N,I)}}),R.layerLifecycles.forEach(function(z){var N;(N=z.init)===null||N===void 0||N.call(z)});var P=new Map;return R.layerLifecycles.forEach(function(z,N){z.getAttributeData&&P.set(N,z)}),R.attrDescriptors=ja(x,_,P),R}return fe(A,T),J(A,[{key:"getDefinition",value:function(){var k=WebGL2RenderingContext,w=k.FLOAT,R=k.TRIANGLE_STRIP;return{VERTICES:4,VERTEX_SHADER_SOURCE:f.vertexShader,FRAGMENT_SHADER_SOURCE:f.fragmentShader,METHOD:R,UNIFORMS:f.uniforms,ATTRIBUTES:f.attributes,CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:w}],CONSTANT_DATA:[[-1,-1],[1,-1],[-1,1],[1,1]]}}},{key:"maybeRegenerateShaders",value:function(){var k=this;if(this.layersNeedingRegeneration.size!==0){u=u.map(function(N,F){if(k.layersNeedingRegeneration.has(F)){var I=k.layerLifecycles.get(F);if(I!=null&&I.regenerate){var M=I.regenerate();return B(B({},M),{},{lifecycle:N.lifecycle})}}return N}),this.layersNeedingRegeneration.clear(),f=es({shapes:l,layers:u,shapeGlobalIds:l.length>1?c:void 0,antialias:this.renderer.getSetting("antialiasNodes")});var w=this.normalProgram.gl,R=this.normalProgram,C=R.program,L=R.buffer,P=R.vertexShader,z=R.fragmentShader;w.deleteProgram(C),w.deleteBuffer(L),w.deleteShader(P),w.deleteShader(z),this.normalProgram=this.getProgramInfo("normal",w,f.vertexShader,f.fragmentShader,this._pickingBuffer)}}},{key:"allocateNode",value:function(k){this.layerAttributeTexture.allocate(k)}},{key:"freeNode",value:function(k){this.layerAttributeTexture.free(k)}},{key:"getAttributeTexture",value:function(){return this.layerAttributeTexture}},{key:"uploadLayerTexture",value:function(){this.layerAttributeTexture.upload()}},{key:"process",value:function(k,w,R,C,L){var P=w*this.STRIDE;if(R.visibility==="hidden"){for(var z=P+this.STRIDE;P<z;P++)this.floats[P]=0;this.floats[w*this.STRIDE]=ps;return}this.processVisibleItem(cn(k),P,R,C,L)}},{key:"processVisibleItem",value:function(k,w,R,C,L){var P,z=this.floats,N=this.ints;if(z[w++]=C,N[w++]=k,z[w++]=(P=R.opacity)!==null&&P!==void 0?P:1,_.floatsPerItem!==0){var F=this.packedAttributeData;Va(this.attrDescriptors,R,F,R.color,this.layerLifecycles,0),this.layerAttributeTexture.updateAllAttributes(L,F)}}},{key:"setUniforms",value:function(k,w){var R=this,C=w.gl,L=w.uniformLocations;L.u_matrix&&C.uniformMatrix3fv(L.u_matrix,!1,k.matrix),L.u_sizeRatio&&C.uniform1f(L.u_sizeRatio,k.sizeRatio),L.u_correctionRatio&&C.uniform1f(L.u_correctionRatio,k.correctionRatio),L.u_pickingPadding&&C.uniform1f(L.u_pickingPadding,k.nodePickingPadding),L.u_cameraAngle&&C.uniform1f(L.u_cameraAngle,k.cameraAngle),L.u_nodeDataTexture&&C.uniform1i(L.u_nodeDataTexture,k.nodeDataTextureUnit),L.u_nodeDataTextureWidth&&C.uniform1i(L.u_nodeDataTextureWidth,k.nodeDataTextureWidth),L.u_layerAttributeTexture&&(this.layerAttributeTexture.bind(Pt),C.uniform1i(L.u_layerAttributeTexture,Pt)),L.u_layerAttributeTextureWidth&&C.uniform1i(L.u_layerAttributeTextureWidth,this.layerAttributeTexture.getTextureWidth()),L.u_layerAttributeTexelsPerNode&&C.uniform1i(L.u_layerAttributeTexelsPerNode,this.layerAttributeTexture.getTexelsPerItem()),l.forEach(function(P){P.uniforms.forEach(function(z){R.setTypedUniform(z,w)})}),u.forEach(function(P){P.uniforms.forEach(function(z){R.setTypedUniform(z,w)})})}},{key:"render",value:function(k,w,R){this.maybeRegenerateShaders(),xe(A,"render",this,3)([k,w,R])}},{key:"renderProgram",value:function(k,w){var R=w.gl,C=w.program;R.useProgram(C),w===this.normalProgram&&this.layerLifecycles.forEach(function(L){var P;(P=L.beforeRender)===null||P===void 0||P.call(L)}),xe(A,"renderProgram",this,3)([k,w])}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(R){var C;(C=R.kill)===null||C===void 0||C.call(R)}),this.layerLifecycles.clear();var k=this.normalProgram.gl,w=(y.textureRefCounts.get(k)||1)-1;w<=0?(this.layerAttributeTexture.kill(),y.layerTextures.delete(k),y.textureRefCounts.delete(k)):y.textureRefCounts.set(k,w),xe(A,"kill",this,3)([])}}])})(qt),D(i,"layerTextures",new WeakMap),D(i,"textureRefCounts",new WeakMap),i),E=new y(a,null,e);return{nodeProgram:E,labelProgram:g,backdropProgram:m,labelBackgroundProgram:p,attachmentProgram:v,framePass:b,shapeSlug:h,shapeNameToIndex:l.length>1?d:void 0,shapeGlobalIds:l.length>1?c:void 0}}var Ft=6;function Kn(a){var n=a.offsets,e=a.specs,t=a.floatsPerItem,r=Object.keys(n);if(r.length===0||t===0)return{uniformDeclarations:"",uniformNames:[],vertexVaryingDeclarations:"",fragmentVaryingDeclarations:"",fetchCode:"",varyingAssignments:""};var i=`
uniform sampler2D u_edgeAttributeTexture;
uniform int u_edgeAttributeTextureWidth;
uniform int u_edgeAttributeTexelsPerEdge;`,o=["u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"],s=r.map(function(f){var g=e[f].size===1?"float":"vec".concat(e[f].size);return"".concat(g," v_").concat(f,";")}),l=s.map(function(f){return"out ".concat(f)}).join(`
`),d=s.map(function(f){return"in ".concat(f)}).join(`
`),c=pn(a,{varPrefix:"attr",baseTexelExpr:"edgeIdx * u_edgeAttributeTexelsPerEdge",textureWidthUniform:"u_edgeAttributeTextureWidth",textureSamplerUniform:"u_edgeAttributeTexture"}),h=c.fetchCode,u=c.varyingAssignments;return{uniformDeclarations:i,uniformNames:o,vertexVaryingDeclarations:l,fragmentVaryingDeclarations:d,fetchCode:h,varyingAssignments:u}}function oh(a){return`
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
`)}function sh(a){return`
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
`)}function _s(a){return`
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
`)}function lh(a){return`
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
`)}function dh(a){return`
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
`)}function ch(a){return`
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
`)}function uh(a){return`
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
`)}function Ma(a,n){var e=new RegExp("\\b(float|vec[234]|void|int|bool)\\s+".concat(n,"\\s*\\("));return e.test(a)}function Ts(a,n){var e=[];return Ma(n,"path_".concat(a,"_length"))||e.push(lh(a)),Ma(n,"path_".concat(a,"_closest_t"))||e.push(dh(a)),Ma(n,"path_".concat(a,"_distance"))||e.push(ch(a)),Ma(n,"path_".concat(a,"_t_at_distance"))||e.push(uh(a)),e.length>0?`
// ============================================================================
// Auto-generated fallback functions (path only provided position)
// ============================================================================
`.concat(e.join(`
`)):""}function Es(a){var n,e,t,r=a.paths,i=a.layers,o=(n=a.extremities)!==null&&n!==void 0?n:[];if(r.length===0)throw new Error("At least one path is required in 'paths'");if(i.length===0)throw new Error("At least one layer is required in 'layers'");var s=(e=a.defaultHead)!==null&&e!==void 0?e:"none",l=(t=a.defaultTail)!==null&&t!==void 0?t:"none";return{paths:r,extremities:o,layers:i,path:r[0],layer:i[0],defaultHead:s,defaultTail:l}}var Ss=WebGL2RenderingContext,jn=Ss.FLOAT,as=Ss.UNSIGNED_BYTE;function hh(a,n,e){var t=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"]),r=new Set(t);return a.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),n.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),e.forEach(function(i){return i.uniforms.forEach(function(o){return r.add(o.name)})}),Array.from(r)}function Qr(a){var n=new Set,e=[],t=O(a),r;try{for(t.s();!(r=t.n()).done;){var i=r.value;n.has(i.name)||(n.add(i.name),e.push("// Path: ".concat(i.name)),e.push(i.glsl),e.push(_s(i.name)),e.push(Ts(i.name,i.glsl)))}}catch(o){t.e(o)}finally{t.f()}return e.join(`

`)}function fh(a){var n=[],e=O(a),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;n.push("// Extremity: ".concat(r.name)),n.push(r.glsl)}}catch(i){e.e(i)}finally{e.f()}return n.join(`

`)}var gh=[{queryName:"queryPathPosition",pathFunc:"position",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathTangent",pathFunc:"tangent",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathNormal",pathFunc:"normal",returnType:"vec2",params:"float t, vec2 source, vec2 target",args:"t, source, target"},{queryName:"queryPathLength",pathFunc:"length",returnType:"float",params:"vec2 source, vec2 target",args:"source, target"},{queryName:"queryPathClosestT",pathFunc:"closest_t",returnType:"float",params:"vec2 p, vec2 source, vec2 target",args:"p, source, target"}];function ph(a,n){var e=n.queryName,t=n.pathFunc,r=n.returnType,i=n.params,o=n.args;if(a.length===1)return"".concat(r," ").concat(e,"(int pathId, ").concat(i,`) {
  return path_`).concat(a[0].name,"_").concat(t,"(").concat(o,`);
}`);var s=a.map(function(l,d){return"    case ".concat(d,": return path_").concat(l.name,"_").concat(t,"(").concat(o,");")}).join(`
`);return"".concat(r," ").concat(e,"(int pathId, ").concat(i,`) {
  switch (pathId) {
`).concat(s,`
    default: return path_`).concat(a[0].name,"_").concat(t,"(").concat(o,`);
  }
}`)}function Jr(a){return gh.map(function(n){return ph(a,n)}).join(`

`)}function vh(a){if(a.length===1)return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  return extremity_`.concat(a[0].name,`(uv, lengthRatio, widthRatio);
}`);var n=a.map(function(e,t){return"    case ".concat(t,": return extremity_").concat(e.name,"(uv, lengthRatio, widthRatio);")}).join(`
`);return`float queryExtremitySDF(int extremityId, vec2 uv, float lengthRatio, float widthRatio) {
  switch (extremityId) {
`.concat(n,`
    default: return extremity_`).concat(a[0].name,`(uv, lengthRatio, widthRatio);
  }
}`)}function mh(a){var n=[],e=O(a),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;n.push(oh(r.name)),n.push(sh(r.name))}}catch(s){e.e(s)}finally{e.f()}if(a.length===1)n.push(`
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

`)}function bh(a,n,e,t,r){var i=Ke([].concat(V(a),V(e))),o=Kn(i),s=yn(t,r),l=Object.keys(s.offsets),d=function(T){var A=s.specs[T].size;return A===1?"float":"vec".concat(A)},c=l.map(function(E){return"".concat(d(E)," v_source_").concat(E,`;
`).concat(d(E)," v_target_").concat(E,";")}).join(`
`),h=pn(s,{varPrefix:"srcNodeAttr",baseTexelExpr:"srcIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_source_"}),u=pn(s,{varPrefix:"tgtNodeAttr",baseTexelExpr:"tgtIdx * u_layerAttributeTexelsPerNode",textureWidthUniform:"u_layerAttributeTextureWidth",textureSamplerUniform:"u_layerAttributeTexture",outputPrefix:"v_target_"}),f=l.map(function(E){return"".concat(d(E)," g_").concat(E,";")}).join(`
`),g=l.map(function(E){return"  g_".concat(E," = v_source_").concat(E,";")}).join(`
`),m=l.map(function(E){return"  g_".concat(E," = v_target_").concat(E,";")}).join(`
`),p=new Set,v=[],b=function(T){p.has(T.name)||(p.add(T.name),v.push("uniform ".concat(T.type," ").concat(T.name,";")))};a.forEach(function(E){return E.uniforms.forEach(b)}),n.forEach(function(E){return E.uniforms.forEach(b)});var x=n.map(function(E){return pe(E.widthFactor)}).join(", "),_=Math.max.apply(Math,V(a.map(function(E){return E.minBodyLengthRatio||0}))),y=`#version 300 es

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
`).concat(v.join(`
`),`

// Path attribute varyings \u2014 assigned so path functions can read them as globals
`).concat(o.vertexVaryingDeclarations,`

// Node size varyings \u2014 read by path functions like loop
out float v_sourceNodeSize;
out float v_targetNodeSize;

// Node shape attributes per endpoint, and the ones querySDF reads
`).concat(c,`
`).concat(f,`

// Scattered output written to the edge-frame texel: [tStart, tEnd, straightenFactor, pathLength]
out vec4 v_clamp;

// Extremity width factor array (needed for extremityScale computation)
const float EXTREMITY_WIDTH_FACTORS[`).concat(n.length,"] = float[](").concat(x,`);

// Node-data fetch helpers (geometry texel + rotation-flags texel)
`).concat(vt,`
`).concat(Ht,`

// Shape SDFs for node boundary clamping
`).concat(_u(),`
`).concat(Tu(new Set(l)),`

// Path functions
`).concat(Qr(a),`
`).concat(Jr(a),`
`).concat(mh(a),`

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
`).concat(h.fetchCode,`
`).concat(h.varyingAssignments,`
`).concat(u.fetchCode,`
`).concat(u.varyingAssignments,`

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
  float minBodyLengthRatio = `).concat(pe(_),`;

  // Thickness in WebGL units (needed to compute clamping margin and extremity lengths)
  float pixelsThickness = max(a_thickness, u_minEdgeThickness * u_sizeRatio);
  float webGLThickness = pixelsThickness * u_correctionRatio / u_sizeRatio;

  // SDF clamping: find where the edge body meets the node boundaries. Always
  // searched (ungated) so labels get a true boundary clamp; the body re-applies
  // its extremity gating in-shader.
`).concat(g,`
  float tStart = queryFindSourceClampT(pathId, a_source, a_sourceSize, int(a_sourceShapeId), a_sourceRotateAlign, a_target, 0.0);
`).concat(m,`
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
`).concat(m,`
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
`);return y}var Oa=0,rs=1,Ba=2;function yh(a,n,e){var t=[];e&&(t.push([Oa,0,-1],[Oa,0,1]),t.push([Oa,1,-1],[Oa,1,1]));for(var r=0;r<=a;r++){var i=r/a;t.push([rs,i,-1],[rs,i,1])}return n&&(t.push([Ba,0,-1],[Ba,0,1]),t.push([Ba,1,-1],[Ba,1,1])),{data:t,attributes:[{name:"a_zone",size:1,type:jn},{name:"a_zoneT",size:1,type:jn},{name:"a_side",size:1,type:jn}],verticesPerEdge:t.length}}function xh(a,n,e,t){var r=Ke([].concat(V(a),V(e))),i=Kn(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding","u_nodeDataTexture"]),s=new Set,l=[],d=function(v){!o.has(v.name)&&!s.has(v.name)&&(s.add(v.name),l.push("uniform ".concat(v.type," ").concat(v.name,";")))};a.forEach(function(p){return p.uniforms.forEach(d)}),n.forEach(function(p){return p.uniforms.forEach(d)}),e.forEach(function(p){return p.uniforms.forEach(d)});var c=t.map(function(p){var v=p.size===1?"float":"vec".concat(p.size);return"in ".concat(v," ").concat(p.name,";")}).join(`
`),h=n.map(function(p){return pe(p.widthFactor)}).join(", "),u=Math.max.apply(Math,V(a.map(function(p){return p.minBodyLengthRatio||0}))),f=e.some(function(p){return p.needsNodeColors}),g=a.some(function(p){return p.needsNodeSize}),m=`#version 300 es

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
const float EXTREMITY_WIDTH_FACTORS[`).concat(n.length,"] = float[](").concat(h,`);

// All path functions
`).concat(Qr(a),`

// Path selector functions
`).concat(Jr(a),`

// Node-data fetch helper (geometry texel of the two-texel node stride)
`).concat(vt,`
`).concat(f?Du:"",`
// Per-edge clamp from the frame-pass (tStart, tEnd, straightenFactor, pathLength)
`).concat(bn,`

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
  float minBodyLengthRatio = `).concat(pe(u),`;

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
`);return m}function _h(a,n,e,t){var r=Ke([].concat(V(a),V(e))),i=Kn(r),o=new Set(["u_matrix","u_sizeRatio","u_correctionRatio","u_zoomRatio","u_pixelRatio","u_cameraAngle","u_minEdgeThickness","u_pickingPadding"]),s=new Set,l=[],d=function(b){!o.has(b.name)&&!s.has(b.name)&&(s.add(b.name),l.push("uniform ".concat(b.type," ").concat(b.name,";")))};a.forEach(function(v){return v.uniforms.forEach(d)}),n.forEach(function(v){return v.uniforms.forEach(d)}),e.forEach(function(v){return v.uniforms.forEach(d)});var c=n.map(function(v){var b;return pe((b=v.baseRatio)!==null&&b!==void 0?b:.5)}).join(", "),h=function(b){var x,_;return n.length>1?"EXTREMITY_BASE_RATIOS[".concat(b,"]"):pe((x=(_=n[0])===null||_===void 0?void 0:_.baseRatio)!==null&&x!==void 0?x:.5)},u=n.some(function(v){return nt(v.length)?!0:v.length>0}),f=e.some(function(v){return v.needsNodeColors}),g=a.some(function(v){return v.needsNodeSize}),m=e.map(function(v,b){return"  // Layer ".concat(b+1,": ").concat(v.name,`
  color = blendOver(color, layer_`).concat(v.name,"(context));")}).join(`

`),p=`#version 300 es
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
`).concat(fh(n),`

// Extremity SDF selector (shared pool for head/tail)
`).concat(vh(n),`

// Layer functions
`).concat(e.map(function(v){return v.glsl}).join(`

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
`).concat(a.every(function(v){return v.linearParameterization})?`  // All paths have linear parameterization: t maps directly to arc distance
  context.distanceFromSource = pathTNorm * visibleLength;
  context.distanceToTarget = (1.0 - pathTNorm) * visibleLength;`:a.every(function(v){return!v.linearParameterization})?`  // No paths have linear parameterization: use numerical integration
  context.distanceFromSource = computeArcLengthMulti(v_pathId, v_tStart, pathT, v_source, v_target, 16);
  context.distanceToTarget = computeArcLengthMulti(v_pathId, pathT, v_tEnd, v_source, v_target, 16);`:`  // Mixed parameterization: use analytical for linear paths, numerical for others
  if (`.concat(a.filter(function(v){return v.linearParameterization}).map(function(v){return"v_pathId == ".concat(a.indexOf(v))}).join(" || "),`) {
    context.distanceFromSource = pathTNorm * visibleLength;
    context.distanceToTarget = (1.0 - pathTNorm) * visibleLength;
  } else {
    context.distanceFromSource = computeArcLengthMulti(v_pathId, v_tStart, pathT, v_source, v_target, 16);
    context.distanceToTarget = computeArcLengthMulti(v_pathId, pathT, v_tEnd, v_source, v_target, 16);
  }`),`

  // Compute SDF based on zone using extremity selector (shared pool)
  float bodySDF = distFromCenter - halfThickness;
  float finalSDF;

`).concat(u?`  // Base ratios, from baseRatioLookup
  float headBaseRatio = `.concat(h("v_headId"),`;
  float tailBaseRatio = `).concat(h("v_tailId"),`;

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

`).concat(m,`

    // Mix with transparent to fade both color AND alpha (pre-multiplied alpha for correct blending)
    fragColor = mix(vec4(0.0), color, alpha);
  #endif
}
`);return p}function Th(a,n,e){var t=nt(n.length)?!0:n.length>0,r=nt(e.length)?!0:e.length>0;if(a.generateConstantData){var i=a.generateConstantData();return{data:i.data,attributes:i.attributes,verticesPerEdge:i.verticesPerEdge}}return yh(a.segments,t,r)}function is(a){var n,e=Es(a),t=e.paths,r=e.extremities,i=e.layers,o=(n=a.antialias)!==null&&n!==void 0?n:!0,s=new Map,l=new Map,d=new Map,c=O(t),h;try{for(c.s();!(h=c.n()).done;){var u=h.value,f=O(r),g;try{for(f.s();!(g=f.n()).done;){var m=g.value,p=O(r),v;try{for(p.s();!(v=p.n()).done;){var b=v.value,x="".concat(u.name,":").concat(m.name,":").concat(b.name),_=Th(u,m,b);s.set(x,_.verticesPerEdge),l.set(x,_.data);var y=O(_.attributes),E;try{for(y.s();!(E=y.n()).done;){var T=E.value;d.has(T.name)||d.set(T.name,T)}}catch(j){y.e(j)}finally{y.f()}}}catch(j){p.e(j)}finally{p.f()}}}catch(j){f.e(j)}finally{f.f()}}}catch(j){c.e(j)}finally{c.f()}var A=Array.from(d.values()),S={};A.forEach(function(j,K){S[j.name]=K});var k=0,w="",R=O(s),C;try{for(R.s();!(C=R.n()).done;){var L=ne(C.value,2),P=L[0],z=L[1];z>k&&(k=z,w=P)}}catch(j){R.e(j)}finally{R.f()}var N=l.get(w)||[],F=w.split(":"),I=ne(F,1),M=I[0],H=t.find(function(j){return j.name===M}),U=[];H!=null&&H.generateConstantData?U=H.generateConstantData().attributes:U=[{name:"a_zone"},{name:"a_zoneT"},{name:"a_side"}];var Y=N.map(function(j){var K=new Array(A.length).fill(0);return U.forEach(function(Ze,Pe){var dt=S[Ze.name];dt!==void 0&&Pe<j.length&&(K[dt]=j[Pe])}),K});return{vertexShader:xh(t,r,i,A),fragmentShader:_h(t,r,i,o),uniforms:hh(t,r,i),attributes:Eh(),verticesPerEdge:k,constantData:Y,constantAttributes:A,vertexCountsPerCombination:s,constantDataPerCombination:l}}function Eh(a,n,e){return[{name:"a_edgeIndex",size:1,type:jn},{name:"a_color",size:4,type:as,normalized:!0},{name:"a_id",size:4,type:as,normalized:!0},{name:"a_opacity",size:1,type:jn}]}var Sh=`#version 300 es
precision highp float;

in vec4 v_clamp;

// RGBA32F target: stores (tStart, tEnd, straightenFactor, pathLength).
out vec4 fragColor;

void main() {
  fragColor = v_clamp;
}
`,Ah=(function(){function a(n,e){Q(this,a),D(this,"uniformLocations",{});var t=e.paths,r=e.extremities,i=e.layers,o=e.nodeShapes,s=e.nodeLayers;this.gl=n,this.hasAttributeData=Ke([].concat(V(t),V(i))).floatsPerItem>0,this.hasNodeAttributeData=Object.keys(yn(o,s).offsets).length>0,this.vertexShader=qr(n,bh(t,r,i,o,s)),this.fragmentShader=jr(n,Sh),this.program=Vr(n,[this.vertexShader,this.fragmentShader]);var l=new Set;this.customUniforms=[];for(var d=0,c=[].concat(V(t),V(r));d<c.length;d++){var h=c[d],u=O(h.uniforms),f;try{for(u.s();!(f=u.n()).done;){var g=f.value;l.has(g.name)||(l.add(g.name),this.customUniforms.push(g))}}catch(x){u.e(x)}finally{u.f()}}var m=["u_sizeRatio","u_correctionRatio","u_cameraAngle","u_minEdgeThickness","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge","u_layerAttributeTexture","u_layerAttributeTextureWidth","u_layerAttributeTexelsPerNode","u_frameTextureWidth","u_frameTextureHeight"].concat(V(this.customUniforms.map(function(x){return x.name}))),p=O(m),v;try{for(p.s();!(v=p.n()).done;){var b=v.value;this.uniformLocations[b]=n.getUniformLocation(this.program,b)}}catch(x){p.e(x)}finally{p.f()}this.vao=n.createVertexArray()}return J(a,[{key:"run",value:function(e,t,r,i,o){if(r!==0){var s=this.gl,l=this.uniformLocations;s.useProgram(this.program),s.bindVertexArray(this.vao),l.u_sizeRatio&&s.uniform1f(l.u_sizeRatio,e.sizeRatio),l.u_correctionRatio&&s.uniform1f(l.u_correctionRatio,e.correctionRatio),l.u_cameraAngle&&s.uniform1f(l.u_cameraAngle,e.cameraAngle),l.u_minEdgeThickness&&s.uniform1f(l.u_minEdgeThickness,e.minEdgeThickness),l.u_nodeDataTexture&&s.uniform1i(l.u_nodeDataTexture,e.nodeDataTextureUnit),l.u_nodeDataTextureWidth&&s.uniform1i(l.u_nodeDataTextureWidth,e.nodeDataTextureWidth),l.u_edgeDataTexture&&s.uniform1i(l.u_edgeDataTexture,e.edgeDataTextureUnit),l.u_edgeDataTextureWidth&&s.uniform1i(l.u_edgeDataTextureWidth,e.edgeDataTextureWidth),l.u_frameTextureWidth&&s.uniform1f(l.u_frameTextureWidth,t.getTextureWidth()),l.u_frameTextureHeight&&s.uniform1f(l.u_frameTextureHeight,t.getTextureHeight()),this.hasAttributeData&&i&&(i.bind(Ft),l.u_edgeAttributeTexture&&s.uniform1i(l.u_edgeAttributeTexture,Ft),l.u_edgeAttributeTextureWidth&&s.uniform1i(l.u_edgeAttributeTextureWidth,i.getTextureWidth()),l.u_edgeAttributeTexelsPerEdge&&s.uniform1i(l.u_edgeAttributeTexelsPerEdge,i.getTexelsPerItem())),this.hasNodeAttributeData&&o&&(o.bind(Pt),l.u_layerAttributeTexture&&s.uniform1i(l.u_layerAttributeTexture,Pt),l.u_layerAttributeTextureWidth&&s.uniform1i(l.u_layerAttributeTextureWidth,o.getTextureWidth()),l.u_layerAttributeTexelsPerNode&&s.uniform1i(l.u_layerAttributeTexelsPerNode,o.getTexelsPerItem()));var d=O(this.customUniforms),c;try{for(d.s();!(c=d.n()).done;){var h=c.value;Zr(s,this.uniformLocations[h.name],h)}}catch(u){d.e(u)}finally{d.f()}t.bindAsRenderTarget(),s.disable(s.BLEND),s.disable(s.DEPTH_TEST),s.drawArrays(s.POINTS,0,r),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindVertexArray(null)}}},{key:"kill",value:function(){var e=this.gl;e.deleteProgram(this.program),e.deleteShader(this.vertexShader),e.deleteShader(this.fragmentShader),e.deleteVertexArray(this.vao)}}])})();function Hn(a,n,e,t,r,i){if(a.length===1)return"".concat(t," ").concat(n,"(int pathId, ").concat(r,`) {
  return path_`).concat(a[0].name,"_").concat(e,"(").concat(i,`);
}`);var o=a.map(function(s,l){return"    case ".concat(l,": return path_").concat(s.name,"_").concat(e,"(").concat(i,");")}).join(`
`);return"".concat(t," ").concat(n,"(int pathId, ").concat(r,`) {
  switch (pathId) {
`).concat(o,`
    default: return path_`).concat(a[0].name,"_").concat(e,"(").concat(i,`);
  }
}`)}var wh=`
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
`;function Rh(a,n){var e=pe(a),t=pe(n);return`
float computeEdgeLabelAlpha(float bodyLength, float textWidthWebGL) {
  float ratio = textWidthWebGL > 0.0001 ? min(bodyLength / textWidthWebGL, 1.0) : 1.0;
  if (ratio < `.concat(e,`) return 0.0;
  if (ratio < `).concat(t,") return (ratio - ").concat(e,") / (").concat(t," - ").concat(e,`);
  return 1.0;
}
`)}var Dh=`
float computeEdgeLabelScreenDir(int pathId, float t, vec2 source, vec2 target, mat3 matrix) {
  vec2 tangent = queryPathTangent(pathId, t, source, target);
  return (matrix * vec3(tangent, 0.0)).x < 0.0 ? -1.0 : 1.0;
}
`,Lh=`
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
`;function As(a){var n=a.paths,e=a.minVisibilityThreshold,t=a.fullVisibilityThreshold,r=n.some(function(s){return s.hasSharpCorners}),i=n.map(function(s){return"// --- Path: ".concat(s.name,` ---
`).concat(s.glsl,`

// Tangent/normal functions: analytical if provided, otherwise numerical
`).concat(s.analyticalTangentGlsl||_s(s.name),`

// Auto-generated fallbacks for any missing path functions
`).concat(Ts(s.name,s.glsl),`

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

`.concat(vt,`
`).concat(bn,`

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

`).concat(wh,`
`).concat(Rh(e,t),`
`).concat(Dh,`
`).concat(Lh,`
`)}var Ch=st.fontSize,kh=new Map,ws=24,os=(ws+1)*2;function Ph(a){var n=a.paths,e=a.fontSizeMode,t=a.headLengthRatio,r=a.tailLengthRatio,i=a.minVisibilityThreshold,o=a.fullVisibilityThreshold,s=a.keepUpright,l=e==="scaled",d=Lt(),c=Ke([].concat(V(n),[d])),h=Kn(c),u=`#version 300 es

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

`).concat(h.uniformDeclarations,`

out vec4 v_color;
out vec4 v_id;
out float v_alphaModifier;

const float ATLAS_FONT_SIZE = `).concat(pe(Ch),`;
const float HEAD_RATIO = `).concat(pe(t),`;
const float TAIL_RATIO = `).concat(pe(r),`;
const int RIBBON_SEGMENTS = `).concat(ws,`;

// Path attribute varyings (declared as plain locals since this shader has no FS inputs for them)
`).concat(h.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables used by some path functions (self-loops, etc.)
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(As({paths:n,minVisibilityThreshold:i,fullVisibilityThreshold:o}),`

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
`).concat(h.fetchCode,`
`).concat(h.varyingAssignments,`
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
`);return u}var Fh=`#version 300 es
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
`;function Ih(a,n,e,t){var r=t.shaderConfig,i=r.paths,o=r.fontSizeMode;if(i.length===0)throw new Error("createEdgeLabelBackgroundProgram: shaderConfig must declare at least one path");var s=Lt(),l=Ke([].concat(V(i),[s])),d=ja([].concat(V(i),[s]),l),c=Ph(r),h=(function(u){function f(g,m,p){var v;return Q(this,f),v=he(this,f,[g,m,p]),D(v,"totalCount",0),D(v,"bufferCapacity",0),D(v,"edgeAttributeTexture",null),v.edgeAttributeTexture=new qa(g,l),v.packedAttributeData=new Float32Array(l.floatsPerItem),v}return fe(f,u),J(f,[{key:"getDefinition",value:function(){for(var m=WebGL2RenderingContext,p=m.FLOAT,v=m.UNSIGNED_BYTE,b=m.TRIANGLE_STRIP,x=[],_=0;_<os;_++)x.push([_]);var y=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_resolution","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth"];return o==="scaled"&&y.push("u_zoomSizeRatio"),l.floatsPerItem>0&&y.push("u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"),{VERTICES:os,VERTEX_SHADER_SOURCE:c,FRAGMENT_SHADER_SOURCE:Fh,METHOD:b,UNIFORMS:y,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:p},{name:"a_edgeAttrIndex",size:1,type:p},{name:"a_baseFontSize",size:1,type:p},{name:"a_totalTextWidth",size:1,type:p},{name:"a_positionMode",size:1,type:p},{name:"a_margin",size:1,type:p},{name:"a_padding",size:1,type:p},{name:"a_color",size:4,type:v,normalized:!0},{name:"a_id",size:4,type:v,normalized:!0}],CONSTANT_ATTRIBUTES:[{name:"a_vertexIndex",size:1,type:p}],CONSTANT_DATA:x}}},{key:"processEdgeLabelBackground",value:function(m,p,v){var b=0;if(this.edgeAttributeTexture&&l.floatsPerItem>0){b=this.edgeAttributeTexture.allocate(p);var x=this.packedAttributeData;Va(d,v.edgeAttributes,x,"",kh,0),this.edgeAttributeTexture.updateAllAttributes(p,x)}var _=this.floats,y=this.ints,E=m*this.STRIDE;_[E++]=v.edgeIndex,_[E++]=b,_[E++]=v.baseFontSize,_[E++]=v.totalTextWidth,_[E++]=v.positionMode,_[E++]=v.margin,_[E++]=v.padding,_[E++]=v.color,y[E++]=v.id}},{key:"setUniforms",value:function(m,p){var v=p.gl,b=p.uniformLocations;if(v.uniformMatrix3fv(b.u_matrix,!1,m.matrix),v.uniform1f(b.u_sizeRatio,m.sizeRatio),v.uniform1f(b.u_correctionRatio,m.correctionRatio),v.uniform1f(b.u_pixelRatio,m.pixelRatio),v.uniform1f(b.u_cameraAngle,m.cameraAngle),v.uniform2f(b.u_resolution,m.width,m.height),b.u_nodeDataTexture!==void 0&&v.uniform1i(b.u_nodeDataTexture,m.nodeDataTextureUnit),b.u_nodeDataTextureWidth!==void 0&&v.uniform1i(b.u_nodeDataTextureWidth,m.nodeDataTextureWidth),b.u_edgeDataTexture!==void 0&&v.uniform1i(b.u_edgeDataTexture,m.edgeDataTextureUnit),b.u_edgeDataTextureWidth!==void 0&&v.uniform1i(b.u_edgeDataTextureWidth,m.edgeDataTextureWidth),b.u_edgeFrameTexture!==void 0&&v.uniform1i(b.u_edgeFrameTexture,m.edgeFrameTextureUnit),b.u_edgeFrameTextureWidth!==void 0&&v.uniform1i(b.u_edgeFrameTextureWidth,m.edgeFrameTextureWidth),o==="scaled"&&b.u_zoomSizeRatio!==void 0){var x=this.renderer.getSetting("zoomToSizeRatioFunction");v.uniform1f(b.u_zoomSizeRatio,1/x(m.zoomRatio))}this.edgeAttributeTexture&&l.floatsPerItem>0&&b.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Ft),v.uniform1i(b.u_edgeAttributeTexture,Ft),v.uniform1i(b.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),v.uniform1i(b.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()))}},{key:"renderProgram",value:function(m,p){this.edgeAttributeTexture&&l.floatsPerItem>0&&this.edgeAttributeTexture.upload(),xe(f,"renderProgram",this,3)([m,p])}},{key:"kill",value:function(){this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),xe(f,"kill",this,3)([])}},{key:"drawWebGL",value:function(m,p){var v=p.gl;this.totalCount!==0&&v.drawArraysInstanced(v.TRIANGLE_STRIP,0,this.VERTICES,this.totalCount)}},{key:"reallocate",value:function(m){this.totalCount=m,m>this.bufferCapacity&&(this.bufferCapacity=Math.max(m,Math.ceil(this.bufferCapacity*1.5)||10),xe(f,"reallocate",this,3)([this.bufferCapacity]))}}])})(qt);return new h(a,n,e)}function Rs(a){var n,e,t,r,i,o;return{paths:a.paths,headLengthRatio:(n=a.headLengthRatio)!==null&&n!==void 0?n:0,tailLengthRatio:(e=a.tailLengthRatio)!==null&&e!==void 0?e:0,fontSizeMode:(t=a.fontSizeMode)!==null&&t!==void 0?t:"fixed",minVisibilityThreshold:(r=a.minVisibilityThreshold)!==null&&r!==void 0?r:.7,fullVisibilityThreshold:(i=a.fullVisibilityThreshold)!==null&&i!==void 0?i:.8,keepUpright:(o=a.keepUpright)!==null&&o!==void 0?o:!0}}var Gh=st.fontSize,Nh=17/64;function zh(a){var n=a.paths,e=a.hasBorder,t=e===void 0?!1:e,r=a.fontSizeMode,i=r===void 0?"fixed":r,o=a.minVisibilityThreshold,s=o===void 0?.5:o,l=a.fullVisibilityThreshold,d=l===void 0?.6:l,c=a.keepUpright,h=c===void 0?!0:c,u=i==="scaled",f=n.some(function(b){return b.hasSharpCorners}),g=Lt(),m=Ke([].concat(V(n),[g])),p=Kn(m),v=`#version 300 es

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
`).concat(u?"uniform float u_zoomSizeRatio;  // Zoom-based size ratio from zoomToSizeRatioFunction":"",`

// Edge path attribute texture uniforms (for curvature and other path attributes)
`).concat(p.uniformDeclarations,`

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
const float ATLAS_FONT_SIZE = `).concat(pe(Gh),`;  // Base font size used in SDF atlas
const float VERTICAL_CENTER_RATIO = `).concat(pe(Nh),`;  // Baseline to visual center ratio

// ============================================================================
// Path Attribute Variables (set in main, used by path functions)
// ============================================================================
// Path attributes are fetched from the edge attribute texture and stored in
// variables with v_ prefix (e.g., v_curvature) for path functions to access.
`).concat(p.vertexVaryingDeclarations.replace(/out /g,""),`

// Node size variables (set in main, used by some path functions like loops).
// These mirror the v_sourceNodeSize / v_targetNodeSize varyings in generator.ts,
// but are plain floats here since the label shader is vertex-only.
float v_sourceNodeSize;
float v_targetNodeSize;

// Shared preamble: shape SDFs, path functions + selectors, clamp, helpers.
`).concat(As({paths:n,minVisibilityThreshold:s,fullVisibilityThreshold:d}),`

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
`).concat(p.fetchCode,`
`).concat(p.varyingAssignments,`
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
  `).concat(u?`// Scaled mode: font scales with zoom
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
  float readingSign = `).concat(h?"screenDir":"1.0",`;

  // Character center position relative to label center (on centerline, before curvature adjustment)
  float charCenterOffset = readingSign * (charOffsetWebGL + charAdvanceWebGL * 0.5 - textWidthWebGL * 0.5);

  // -------------------------------------------------------------------------
  // Step 6: Compute perpendicular offset based on position mode
  // -------------------------------------------------------------------------
  // Position modes: 0=over, 1=above, 2=below, 3=auto
  // Needed early for curvature-adaptive character spacing in Step 7
  float halfThickness = webGLThickness * 0.5;
  `).concat(u?`// Scaled mode: margin and text height scale with zoom (same factor as font)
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
    `.concat(u?"float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * u_zoomSizeRatio * u_correctionRatio / u_sizeRatio;":"float skipDistGraph = STEP_INNER_CORNER_SKIP_FACTOR * baseFontSize * pixelToGraph;",`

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
  `).concat(u?"vec2 quadPosWebGL = quadPos * u_correctionRatio / u_sizeRatio; // Scaled mode":"vec2 quadPosWebGL = quadPos * pixelToGraph; // Fixed mode: use pixelToGraph for zoom-independent size",`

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
  `).concat(u?"float fadeWidthWebGL = FADE_WIDTH_PIXELS * u_correctionRatio / u_sizeRatio;":"float fadeWidthWebGL = FADE_WIDTH_PIXELS * pixelToGraph;",`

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
`);return v}function Mh(){var a=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=a.hasBorder,e=n===void 0?!1:n,t=`#version 300 es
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
`);return t}function Oh(a){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1,e=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"fixed",t=["u_matrix","u_sizeRatio","u_correctionRatio","u_pixelRatio","u_cameraAngle","u_sdfBufferPixels","u_resolution","u_atlasSize","u_atlas","u_gamma","u_sdfBuffer","u_nodeDataTexture","u_nodeDataTextureWidth","u_edgeDataTexture","u_edgeDataTextureWidth","u_edgeFrameTexture","u_edgeFrameTextureWidth","u_edgeAttributeTexture","u_edgeAttributeTextureWidth","u_edgeAttributeTexelsPerEdge"];e==="scaled"&&t.push("u_zoomSizeRatio"),n&&t.push("u_borderWidth");var r=O(a),i;try{for(r.s();!(i=r.n()).done;){var o=i.value,s=O(o.uniforms),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;t.includes(d.name)||t.push(d.name)}}catch(c){s.e(c)}finally{s.f()}}}catch(c){r.e(c)}finally{r.f()}return t}function Bh(a){var n=a.hasBorder,e=n===void 0?!1:n,t=a.fontSizeMode,r=t===void 0?"fixed":t;return{vertexShader:zh(a),fragmentShader:Mh({hasBorder:e}),uniforms:Oh(a.paths,e,r)}}var $h=new Map;function Wh(a){switch(a){case"over":return 0;case"above":return 1;case"below":return 2;case"auto":return 3;default:return 0}}function Uh(a,n,e,t){var r=t.color,i=t.margin,o=t.textBorder,s=Rs(t),l=s.paths,d=s.fontSizeMode,c=s.minVisibilityThreshold,h=s.fullVisibilityThreshold,u=s.keepUpright,f=!!o,g=Bh({paths:l,hasBorder:f,fontSizeMode:d,minVisibilityThreshold:c,fullVisibilityThreshold:h,keepUpright:u}),m=(function(p){function v(b,x,_){var y;Q(this,v),y=he(this,v,[b,x,_]),D(y,"atlasTexture",null),D(y,"atlasNeedsUpdate",!1),D(y,"refreshTimeout",null),D(y,"labelGlyphCache",new Map),D(y,"edgeAttributeTexture",null);var E=Lt();if(y.attributeLayout=Ke([].concat(V(l),[E])),y.attrDescriptors=ja([].concat(V(l),[E]),y.attributeLayout),y.edgeAttributeTexture=new qa(b,y.attributeLayout),y.packedAttributeData=new Float32Array(y.attributeLayout.floatsPerItem),y.atlasManager=new Ut,y.gamma=.025,y.sdfBuffer=st.cutoff,y.atlasTexture=b.createTexture(),!y.atlasTexture)throw new Error("EdgeLabelProgram: failed to create atlas texture");b.bindTexture(b.TEXTURE_2D,y.atlasTexture),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_S,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_T,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MAG_FILTER,b.LINEAR),b.bindTexture(b.TEXTURE_2D,null),y.atlasManager.on(Ut.ATLAS_UPDATED_EVENT,function(){y.atlasNeedsUpdate=!0,y.refreshTimeout!==null&&clearTimeout(y.refreshTimeout),y.refreshTimeout=setTimeout(function(){y.refreshTimeout=null,y.renderer.refresh()},0)});var T={family:"sans-serif",weight:"normal",style:"normal"};return y.defaultFontKey=y.atlasManager.registerFont(T),y}return fe(v,p),J(v,[{key:"getDefinition",value:function(){var x=WebGL2RenderingContext,_=x.FLOAT,y=x.UNSIGNED_BYTE,E=x.TRIANGLE_STRIP,T=new Set,A=[],S=O(l),k;try{for(S.s();!(k=S.n()).done;){var w=k.value,R=O(w.attributes),C;try{for(R.s();!(C=R.n()).done;){var L=C.value,P=L.name.startsWith("a_")?L.name:"a_".concat(L.name);T.has(P)||(T.add(P),A.push({name:P,size:L.size,type:L.type}))}}catch(z){R.e(z)}finally{R.f()}}}catch(z){S.e(z)}finally{S.f()}return{VERTICES:4,VERTEX_SHADER_SOURCE:g.vertexShader,FRAGMENT_SHADER_SOURCE:g.fragmentShader,METHOD:E,UNIFORMS:g.uniforms,ATTRIBUTES:[{name:"a_edgeIndex",size:1,type:_},{name:"a_edgeAttrIndex",size:1,type:_},{name:"a_baseFontSize",size:1,type:_},{name:"a_charMetrics",size:4,type:_},{name:"a_charDims",size:4,type:_},{name:"a_texCoords",size:4,type:_},{name:"a_labelParams",size:2,type:_},{name:"a_color",size:4,type:y,normalized:!0}].concat(V(f?[{name:"a_borderColor",size:4,type:y,normalized:!0}]:[]),V(A.filter(function(z){return!["a_curvature","curvature"].includes(z.name)}))),CONSTANT_ATTRIBUTES:[{name:"a_quadCorner",size:2,type:_}],CONSTANT_DATA:[[0,0],[1,0],[0,1],[1,1]]}}},{key:"prepareLabelGlyphs",value:function(x,_){if(_.hidden||!_.text){this.labelGlyphCache.delete(x);return}var y=_.text,E=_.fontKey||this.defaultFontKey;this.atlasManager.ensureGlyphs(y,E);var T=[],A=[],S=0,k=O(y),w;try{for(k.s();!(w=k.n()).done;){var R=w.value,C=R.codePointAt(0);if(C===void 0){T.push(void 0),A.push(S);continue}var L=this.atlasManager.getGlyph(C,E);T.push(L),A.push(S),L&&(S+=L.advance)}}catch(P){k.e(P)}finally{k.f()}this.labelGlyphCache.set(x,{glyphs:T,xOffsets:A,totalWidth:S})}},{key:"processCharacter",value:function(x,_,y,E){var T,A,S,k=this.floats,w=this.STRIDE,R=x*w,C=this.labelGlyphCache.get(_.parentKey);if(!C||!C.glyphs[E]){for(var L=0;L<w;L++)k[R+L]=0;return}var P=C.glyphs[E],z=C.xOffsets[E],N=v.labelColor,F=N&&ee(N)==="object"&&"color"in N&&N.color?N.color:_.color,I=Xe(F),M=R;k[M++]=_.edgeIndex,k[M++]=(T=(A=this.edgeAttributeTexture)===null||A===void 0?void 0:A.getIndex(_.parentKey))!==null&&T!==void 0?T:0,k[M++]=_.size,k[M++]=z,k[M++]=P.advance,k[M++]=C.totalWidth,k[M++]=Wh(_.position),k[M++]=P.atlasWidth,k[M++]=P.atlasHeight,k[M++]=P.bearingX,k[M++]=-P.bearingY,k[M++]=P.atlasX,k[M++]=P.atlasY,k[M++]=P.atlasWidth,k[M++]=P.atlasHeight;var H=(S=v.labelMargin)!==null&&S!==void 0?S:_.margin;if(k[M++]=H,k[M++]=0,k[M++]=I,f&&o){var U;typeof o.color=="string"?U=o.color:U=o.color.color||"#ffffff",k[M++]=Xe(U)}var Y=new Set,j=O(l),K;try{for(j.s();!(K=j.n()).done;){var Ze=K.value,Pe=O(Ze.attributes),dt;try{for(Pe.s();!(dt=Pe.n()).done;){var Kt=dt.value,Sn=Kt.name.startsWith("a_")?Kt.name.slice(2):Kt.name;if(Sn!=="curvature"&&!Y.has(Sn)){Y.add(Sn);for(var An=0;An<Kt.size;An++)k[M++]=0}}}catch(wn){Pe.e(wn)}finally{Pe.f()}}}catch(wn){j.e(wn)}finally{j.f()}}},{key:"processEdgeLabel",value:function(x,_,y){if(this.prepareLabelGlyphs(x,y),this.edgeAttributeTexture&&!y.hidden&&y.text){this.edgeAttributeTexture.allocate(x);var E=this.packedAttributeData;Va(this.attrDescriptors,y.edgeAttributes,E,"",$h,0),this.edgeAttributeTexture.updateAllAttributes(x,E)}return xe(v,"processLabel",this,3)([x,_,y])}},{key:"updateAtlasTexture",value:function(){if(this.atlasNeedsUpdate){var x=this.normalProgram.gl,_=this.atlasManager.getTextures();if(_.length!==0){var y=_[0];x.bindTexture(x.TEXTURE_2D,this.atlasTexture),x.texImage2D(x.TEXTURE_2D,0,x.RGBA,y.width,y.height,0,x.RGBA,x.UNSIGNED_BYTE,y.data),x.bindTexture(x.TEXTURE_2D,null),this.atlasNeedsUpdate=!1}}}},{key:"setUniforms",value:function(x,_){var y=_.gl,E=_.uniformLocations,T=this.atlasManager.getTextures(),A=T.length>0?[T[0].width,T[0].height]:[1,1];if(y.uniformMatrix3fv(E.u_matrix,!1,x.matrix),y.uniform1f(E.u_sizeRatio,x.sizeRatio),y.uniform1f(E.u_correctionRatio,x.correctionRatio),y.uniform1f(E.u_pixelRatio,x.pixelRatio),y.uniform1f(E.u_cameraAngle,x.cameraAngle),y.uniform1f(E.u_sdfBufferPixels,st.buffer),y.uniform2f(E.u_resolution,x.width,x.height),y.uniform2f(E.u_atlasSize,A[0],A[1]),y.uniform1f(E.u_gamma,this.gamma),y.uniform1f(E.u_sdfBuffer,this.sdfBuffer),y.activeTexture(y.TEXTURE0),y.bindTexture(y.TEXTURE_2D,this.atlasTexture),y.uniform1i(E.u_atlas,0),E.u_nodeDataTexture!==void 0&&y.uniform1i(E.u_nodeDataTexture,x.nodeDataTextureUnit),E.u_nodeDataTextureWidth!==void 0&&y.uniform1i(E.u_nodeDataTextureWidth,x.nodeDataTextureWidth),E.u_edgeDataTexture!==void 0&&y.uniform1i(E.u_edgeDataTexture,x.edgeDataTextureUnit),E.u_edgeDataTextureWidth!==void 0&&y.uniform1i(E.u_edgeDataTextureWidth,x.edgeDataTextureWidth),E.u_edgeFrameTexture!==void 0&&y.uniform1i(E.u_edgeFrameTexture,x.edgeFrameTextureUnit),E.u_edgeFrameTextureWidth!==void 0&&y.uniform1i(E.u_edgeFrameTextureWidth,x.edgeFrameTextureWidth),f&&o&&E.u_borderWidth!==void 0){var S=o.width/st.buffer*this.sdfBuffer;y.uniform1f(E.u_borderWidth,S)}if(this.edgeAttributeTexture&&E.u_edgeAttributeTexture!==void 0&&(this.edgeAttributeTexture.bind(Ft),y.uniform1i(E.u_edgeAttributeTexture,Ft),y.uniform1i(E.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),y.uniform1i(E.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem())),d==="scaled"&&E.u_zoomSizeRatio!==void 0){var k=this.renderer.getSetting("zoomToSizeRatioFunction"),w=1/k(x.zoomRatio);y.uniform1f(E.u_zoomSizeRatio,w)}}},{key:"renderProgram",value:function(x,_){this.updateAtlasTexture(),this.atlasManager.hasPendingGlyphs()&&(this.atlasManager.flush(),this.updateAtlasTexture()),this.edgeAttributeTexture&&this.edgeAttributeTexture.upload(),xe(v,"renderProgram",this,3)([x,_])}},{key:"registerFont",value:function(x){var _=arguments.length>1&&arguments[1]!==void 0?arguments[1]:"normal",y=arguments.length>2&&arguments[2]!==void 0?arguments[2]:"normal";return this.atlasManager.registerFont({family:x,weight:_,style:y})}},{key:"getAtlasManager",value:function(){return this.atlasManager}},{key:"ensureGlyphsReady",value:function(x,_){var y=_||this.defaultFontKey,E=O(x),T;try{for(E.s();!(T=E.n()).done;){var A=T.value;this.atlasManager.ensureGlyphs(A,y)}}catch(S){E.e(S)}finally{E.f()}this.atlasManager.flush()}},{key:"measureLabelAtlasWidth",value:function(x,_){var y=_||this.defaultFontKey;this.atlasManager.ensureGlyphs(x,y),this.atlasManager.hasPendingGlyphs()&&this.atlasManager.flush();var E=0,T=O(x),A;try{for(T.s();!(A=T.n()).done;){var S=A.value,k=S.codePointAt(0);if(k!==void 0){var w=this.atlasManager.getGlyph(k,y);w&&(E+=w.advance)}}}catch(R){T.e(R)}finally{T.f()}return E}},{key:"measureLabel",value:function(x,_,y){var E=this.measureLabelAtlasWidth(x,y),T=_/st.fontSize;return{width:E*T,height:_,textHeight:_}}},{key:"kill",value:function(){var x=this.normalProgram.gl;this.refreshTimeout!==null&&(clearTimeout(this.refreshTimeout),this.refreshTimeout=null),this.atlasTexture&&(x.deleteTexture(this.atlasTexture),this.atlasTexture=null),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),this.atlasManager.destroy(),this.labelGlyphCache.clear(),xe(v,"kill",this,3)([])}}])})(bs);return D(m,"labelColor",r),D(m,"labelMargin",i),new m(a,n,e)}function Hh(){var a=`
// No extremity - always returns positive (outside)
float extremity_none(vec2 uv, float lengthRatio, float widthRatio) {
  return 1.0;
}
`;return{name:"none",glsl:a,length:0,widthFactor:1,margin:0,uniforms:[],attributes:[]}}function Ds(a,n,e,t,r,i,o){var s,l,d=Es(t),c=d.paths,h=d.layers,u=d.defaultHead,f=d.defaultTail,g=[Hh()].concat(V(d.extremities)),m={},p={};c.forEach(function(R,C){return m[R.name]=C}),g.forEach(function(R,C){return p[R.name]=C});var v=(s=p[u])!==null&&s!==void 0?s:0,b=(l=p[f])!==null&&l!==void 0?l:0,x=null,_=Ke([].concat(V(c),V(h))),y=(function(R){function C(L,P,z){var N;Q(this,C),x||(x=is({paths:c,extremities:g,layers:h,antialias:r})),N=he(this,C,[L,P,z]),D(N,"layerLifecycles",new Map),D(N,"needsShaderRegeneration",!1),D(N,"edgeAttributeTexture",null),D(N,"layout",_),D(N,"attrDescriptors",[]),D(N,"lifecycleIndexOffset",c.length),N._pickingBuffer=P,N.edgeAttributeTexture=new qa(L,N.layout),N.packedAttributeData=new Float32Array(N.layout.floatsPerItem),h.forEach(function(I,M){if(I.lifecycle){var H={gl:L,renderer:{refresh:function(){return z.refresh()}},getUniformLocation:function(Y){return L.getUniformLocation(N.normalProgram.program,Y)},requestShaderRegeneration:function(){N.needsShaderRegeneration=!0},requestRefresh:function(){z.refresh()}};N.layerLifecycles.set(M,I.lifecycle(H))}}),N.layerLifecycles.forEach(function(I){var M;return(M=I.init)===null||M===void 0?void 0:M.call(I)});var F=new Map;return N.layerLifecycles.forEach(function(I,M){I.getAttributeData&&F.set(c.length+M,I)}),N.attrDescriptors=ja([].concat(V(c),V(h)),N.layout,F),N}return fe(C,R),J(C,[{key:"getAttributeTexture",value:function(){return this.edgeAttributeTexture}},{key:"resolveEdgeIds",value:function(P,z,N){var F=P,I=0,M=v,H=b,U=z?F.selfLoopPath:N&&F.parallelPath?F.parallelPath:F.path;U&&m[U]!==void 0&&(I=m[U]),F.head&&F.head!=="none"&&p[F.head]!==void 0&&(M=p[F.head]),F.tail&&F.tail!=="none"&&p[F.tail]!==void 0&&(H=p[F.tail]);var Y=g[M],j=g[H];return{pathId:I,headId:M,tailId:H,headLengthRatio:nt(Y.length)?0:Y.length,tailLengthRatio:nt(j.length)?0:j.length}}},{key:"getDefinition",value:function(){var P=WebGL2RenderingContext,z=P.TRIANGLE_STRIP,N=z,F=x;return{VERTICES:F.verticesPerEdge,VERTEX_SHADER_SOURCE:F.vertexShader,FRAGMENT_SHADER_SOURCE:F.fragmentShader,METHOD:N,UNIFORMS:F.uniforms,ATTRIBUTES:F.attributes,CONSTANT_ATTRIBUTES:F.constantAttributes,CONSTANT_DATA:F.constantData}}},{key:"maybeRegenerateShaders",value:function(){var P=this;if(this.needsShaderRegeneration){this.needsShaderRegeneration=!1;var z=h.map(function(Y,j){var K=P.layerLifecycles.get(j);return K!=null&&K.regenerate?K.regenerate():Y});x=is({paths:c,extremities:g,layers:z,antialias:this.renderer.getSetting("antialiasEdges")});var N=this.normalProgram.gl,F=this.normalProgram,I=F.program,M=F.buffer,H=F.vertexShader,U=F.fragmentShader;N.deleteProgram(I),N.deleteBuffer(M),N.deleteShader(H),N.deleteShader(U),this.normalProgram=this.getProgramInfo("normal",N,x.vertexShader,x.fragmentShader,this._pickingBuffer)}}},{key:"process",value:function(P,z,N,F,I,M){var H=z*this.STRIDE;if(I.visibility==="hidden"||N.visibility==="hidden"||F.visibility==="hidden"){for(var U=H+this.STRIDE;H<U;H++)this.floats[H]=0;this.floats[z*this.STRIDE]=ps;return}this.processVisibleItem(cn(P),H,N,F,I,M)}},{key:"processVisibleItem",value:function(P,z,N,F,I,M){var H,U=this.floats,Y=this.ints;U[z++]=M,U[z++]=Xe(I.color),Y[z++]=P,U[z++]=(H=I.opacity)!==null&&H!==void 0?H:1;var j=this.packedAttributeData;Va(this.attrDescriptors,I,j,I.color,this.layerLifecycles,this.lifecycleIndexOffset),this.edgeAttributeTexture.updateAllAttributesAtRow(M,j)}},{key:"setUniforms",value:function(P,z){var N=this,F=z.gl,I=z.uniformLocations;I.u_matrix&&F.uniformMatrix3fv(I.u_matrix,!1,P.matrix),I.u_sizeRatio&&F.uniform1f(I.u_sizeRatio,P.sizeRatio),I.u_correctionRatio&&F.uniform1f(I.u_correctionRatio,P.correctionRatio),I.u_zoomRatio&&F.uniform1f(I.u_zoomRatio,P.zoomRatio),I.u_pixelRatio&&F.uniform1f(I.u_pixelRatio,P.pixelRatio),I.u_cameraAngle&&F.uniform1f(I.u_cameraAngle,P.cameraAngle),I.u_feather&&F.uniform1f(I.u_feather,P.antiAliasingFeather),I.u_minEdgeThickness&&F.uniform1f(I.u_minEdgeThickness,P.minEdgeThickness),I.u_pickingPadding&&F.uniform1f(I.u_pickingPadding,P.edgePickingPadding),I.u_nodeDataTexture&&F.uniform1i(I.u_nodeDataTexture,P.nodeDataTextureUnit),I.u_nodeDataTextureWidth&&F.uniform1i(I.u_nodeDataTextureWidth,P.nodeDataTextureWidth),I.u_edgeDataTexture&&F.uniform1i(I.u_edgeDataTexture,P.edgeDataTextureUnit),I.u_edgeDataTextureWidth&&F.uniform1i(I.u_edgeDataTextureWidth,P.edgeDataTextureWidth),I.u_edgeFrameTexture&&F.uniform1i(I.u_edgeFrameTexture,P.edgeFrameTextureUnit),I.u_edgeFrameTextureWidth&&F.uniform1i(I.u_edgeFrameTextureWidth,P.edgeFrameTextureWidth),this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&(this.edgeAttributeTexture.bind(Ft),I.u_edgeAttributeTexture&&F.uniform1i(I.u_edgeAttributeTexture,Ft),I.u_edgeAttributeTextureWidth&&F.uniform1i(I.u_edgeAttributeTextureWidth,this.edgeAttributeTexture.getTextureWidth()),I.u_edgeAttributeTexelsPerEdge&&F.uniform1i(I.u_edgeAttributeTexelsPerEdge,this.edgeAttributeTexture.getTexelsPerItem()));var M=new Set;c.forEach(function(H){H.uniforms.forEach(function(U){M.has(U.name)||(M.add(U.name),N.setTypedUniform(U,z))})}),g.forEach(function(H){H.uniforms.forEach(function(U){M.has(U.name)||(M.add(U.name),N.setTypedUniform(U,z))})}),h.forEach(function(H){H.uniforms.forEach(function(U){M.has(U.name)||(M.add(U.name),N.setTypedUniform(U,z))})})}},{key:"render",value:function(P,z,N){this.maybeRegenerateShaders(),xe(C,"render",this,3)([P,z,N])}},{key:"renderProgram",value:function(P,z){this.layerLifecycles.forEach(function(N){var F;return(F=N.beforeRender)===null||F===void 0?void 0:F.call(N)}),xe(C,"renderProgram",this,3)([P,z])}},{key:"uploadAttributeTexture",value:function(){this.edgeAttributeTexture&&this.layout.floatsPerItem>0&&this.edgeAttributeTexture.upload()}},{key:"kill",value:function(){this.layerLifecycles.forEach(function(P){var z;return(z=P.kill)===null||z===void 0?void 0:z.call(P)}),this.edgeAttributeTexture&&(this.edgeAttributeTexture.kill(),this.edgeAttributeTexture=null),xe(C,"kill",this,3)([])}}])})(qt),E=g[v],T=g[b],A=B({paths:c,headLengthRatio:nt(E.length)?0:E.length,tailLengthRatio:nt(T.length)?0:T.length},t.label),S=Rs(A),k=function(){return{labelProgram:Uh(a,null,e,A),labelBackgroundProgram:Ih(a,n,e,{shaderConfig:S})}},w=new Ah(a,{paths:c,extremities:g,layers:h,nodeShapes:i,nodeLayers:o});return{edgeProgram:new y(a,null,e),createLabelPrograms:k,framePass:w}}function qh(a){return ee(a)==="object"&&"uniforms"in a&&Array.isArray(a.uniforms)}function jh(a){return ee(a)==="object"&&"uniforms"in a&&"attributes"in a&&"glsl"in a}function Vh(a){return ee(a)==="object"&&"uniforms"in a&&"attributes"in a&&"segments"in a}function Xh(a){return ee(a)==="object"&&"uniforms"in a&&"attributes"in a&&"length"in a}function Yh(a){return ee(a)==="object"&&"uniforms"in a&&"attributes"in a&&"glsl"in a}function Kh(a){return ee(a)==="object"&&"glsl"in a&&"name"in a&&!("uniforms"in a)}function Zh(a){return ee(a)==="object"&&"glsl"in a&&"name"in a&&!("uniforms"in a)}function Qh(a){return ee(a)==="object"&&"glsl"in a&&"name"in a&&!("uniforms"in a)}function Jh(a){if(qh(a))return a;if(Kh(a))return{name:a.name,glsl:a.glsl,inradiusFactor:a.inradiusFactor,uniforms:[]};throw new Error("Invalid node shape specification: ".concat(JSON.stringify(a)))}function ef(a){if(jh(a))return a;if(ko(a))return{name:a.name,glsl:a.glsl,uniforms:[],attributes:[]};throw new Error("Invalid node layer specification: ".concat(JSON.stringify(a)))}function tf(a){if(Vh(a))return a;if(Zh(a))return{name:a.name,glsl:a.glsl,segments:a.segments,uniforms:[],attributes:[]};throw new Error("Invalid edge path specification: ".concat(JSON.stringify(a)))}function nf(a){if(Yh(a))return a;if(Po(a))return{name:a.name,glsl:a.glsl,uniforms:[],attributes:[]};throw new Error("Invalid edge layer specification: ".concat(JSON.stringify(a)))}function af(a){if(Xh(a))return a;if(Qh(a))return{name:a.name,glsl:a.glsl,length:a.length,widthFactor:a.widthFactor,margin:0,uniforms:[],attributes:[]};throw new Error("Invalid edge extremity specification: ".concat(JSON.stringify(a)))}function Ls(a){var n,e,t=(n=a?.shapes)!==null&&n!==void 0?n:$n.shapes,r=(e=a?.layers)!==null&&e!==void 0?e:$n.layers,i=t.map(Jh),o=r.map(ef);if(i.length===0)throw new Error("At least one node shape must be specified.");if(o.length===0)throw new Error("At least one node layer must be specified.");return{shapes:i,layers:o}}function rf(a){var n,e,t,r=(n=a?.paths)!==null&&n!==void 0?n:un.paths,i=(e=a?.extremities)!==null&&e!==void 0?e:un.extremities,o=(t=a?.layers)!==null&&t!==void 0?t:un.layers,s=r.map(tf),l=i.map(af).filter(function(c){return c!==null}),d=o.map(nf);if(s.length===0)throw new Error("At least one edge path must be specified.");if(d.length===0)throw new Error("At least one edge layer must be specified.");return{paths:s,extremities:l,layers:d}}function Cs(a,n){var e={},t=O(a),r;try{for(t.s();!(r=t.n()).done;){var i=r.value;i.variables&&Object.assign(e,i.variables)}}catch(o){t.e(o)}finally{t.f()}return Object.assign(e,n||{}),e}function ks(a,n,e,t,r){var i=Ls(t),o=i.shapes,s=i.layers,l=Cs(o,t?.variables),d=xs(a,n,e,{shapes:o,layers:s,label:t?.label,backdrop:t?.backdrop,labelAttachments:t?.labelAttachments},r);return B(B({},d),{},{variables:l})}function Ps(a,n,e,t,r,i){var o=rf(t),s=o.paths,l=o.extremities,d=o.layers,c=Ls(i),h=c.shapes,u=c.layers,f=Cs(s,t?.variables),g=Ds(a,n,e,{paths:s,extremities:l,layers:d,defaultHead:t?.defaultHead,defaultTail:t?.defaultTail,label:t?.label},r,h,u);return B(B({},g),{},{variables:f,paths:s})}var of=2;function Fs(a,n,e){var t=arguments.length>3&&arguments[3]!==void 0?arguments[3]:of,r=n.canvas,i=r.width,o=r.height,s=e.x,l=e.y,d=e.rowHeight,c=e.maxRowWidth,h={},u=[],f=O(a),g;try{for(f.s();!(g=f.n()).done;){var m=g.value,p=m.width+t,v=m.height+t;if(p>i||v>o||s+p>i&&l+d+v>o){u.push(m);continue}s+p>i&&(c=Math.max(c,s),s=0,l+=d,d=v),m.draw(n,s,l),h[m.key]={x:s,y:l,width:m.width,height:m.height},s+=p,d=Math.max(d,v)}}catch(b){f.e(b)}finally{f.f()}return c=Math.max(c,s),{atlas:h,cursor:{x:s,y:l,rowHeight:d,maxRowWidth:c},remaining:u}}function Ge(a,n,e,t){var r=Object.defineProperty;try{r({},"",{})}catch{r=0}Ge=function(i,o,s,l){function d(c,h){Ge(i,c,function(u){return this._invoke(c,h,u)})}o?r?r(i,o,{value:s,enumerable:!l,configurable:!l,writable:!l}):i[o]=s:(d("next",0),d("throw",1),d("return",2))},Ge(a,n,e,t)}function Ne(){var a,n,e=typeof Symbol=="function"?Symbol:{},t=e.iterator||"@@iterator",r=e.toStringTag||"@@toStringTag";function i(f,g,m,p){var v=g&&g.prototype instanceof s?g:s,b=Object.create(v.prototype);return Ge(b,"_invoke",(function(x,_,y){var E,T,A,S=0,k=y||[],w=!1,R={p:0,n:0,v:a,a:C,f:C.bind(a,4),d:function(L,P){return E=L,T=0,A=a,R.n=P,o}};function C(L,P){for(T=L,A=P,n=0;!w&&S&&!z&&n<k.length;n++){var z,N=k[n],F=R.p,I=N[2];L>3?(z=I===P)&&(A=N[(T=N[4])?5:(T=3,3)],N[4]=N[5]=a):N[0]<=F&&((z=L<2&&F<N[1])?(T=0,R.v=P,R.n=N[1]):F<I&&(z=L<3||N[0]>P||P>I)&&(N[4]=L,N[5]=P,R.n=I,T=0))}if(z||L>1)return o;throw w=!0,P}return function(L,P,z){if(S>1)throw TypeError("Generator is already running");for(w&&P===1&&C(P,z),T=P,A=z;(n=T<2?a:A)||!w;){E||(T?T<3?(T>1&&(R.n=-1),C(T,A)):R.n=A:R.v=A);try{if(S=2,E){if(T||(L="next"),n=E[L]){if(!(n=n.call(E,A)))throw TypeError("iterator result is not an object");if(!n.done)return n;A=n.value,T<2&&(T=0)}else T===1&&(n=E.return)&&n.call(E),T<2&&(A=TypeError("The iterator does not provide a '"+L+"' method"),T=1);E=a}else if((n=(w=R.n<0)?A:x.call(_,R))!==o)break}catch(N){E=a,T=1,A=N}finally{S=1}}return{value:n,done:w}}})(f,m,p),!0),b}var o={};function s(){}function l(){}function d(){}n=Object.getPrototypeOf;var c=[][t]?n(n([][t]())):(Ge(n={},t,function(){return this}),n),h=d.prototype=s.prototype=Object.create(c);function u(f){return Object.setPrototypeOf?Object.setPrototypeOf(f,d):(f.__proto__=d,Ge(f,r,"GeneratorFunction")),f.prototype=Object.create(h),f}return l.prototype=d,Ge(h,"constructor",d),Ge(d,"constructor",l),l.displayName="GeneratorFunction",Ge(d,r,"GeneratorFunction"),Ge(h),Ge(h,r,"Generator"),Ge(h,t,function(){return this}),Ge(h,"toString",function(){return"[object Generator]"}),(Ne=function(){return{w:i,m:u}})()}function Is(a,n,e,t,r,i,o){try{var s=a[i](o),l=s.value}catch(d){return void e(d)}s.done?n(l):Promise.resolve(l).then(t,r)}function _n(a){return function(){var n=this,e=arguments;return new Promise(function(t,r){var i=a.apply(n,e);function o(l){Is(i,t,r,o,s,"next",l)}function s(l){Is(i,t,r,o,s,"throw",l)}o(void 0)})}}var Ya=new Map,Gs=!1;function sf(a){return new Promise(function(n,e){var t=new FileReader;t.onload=function(){return n(t.result)},t.onerror=e,t.readAsDataURL(a)})}function lf(a){if(!Ya.has(a)){var n=fetch(a).then(function(e){return e.blob()}).then(sf).catch(function(){return Ya.delete(a),null});Ya.set(a,n)}return Ya.get(a)}function df(a){return ei.apply(this,arguments)}function ei(){return ei=_n(Ne().m(function a(n){var e,t,r;return Ne().w(function(i){for(;;)switch(i.n){case 0:return e=document.createElement("div"),e.innerHTML=n,t=Array.from(e.querySelectorAll("img[src]")),r=t.filter(function(o){return!o.getAttribute("src").startsWith("data:")}),i.n=1,Promise.all(r.map((function(){var o=_n(Ne().m(function s(l){var d;return Ne().w(function(c){for(;;)switch(c.n){case 0:return c.n=1,lf(l.getAttribute("src"));case 1:d=c.v,d&&l.setAttribute("src",d);case 2:return c.a(2)}},s)}));return function(s){return o.apply(this,arguments)}})()));case 1:return i.a(2,e.innerHTML)}},a)})),ei.apply(this,arguments)}function Ns(a){return ti.apply(this,arguments)}function ti(){return ti=_n(Ne().m(function a(n){var e,t,r,i,o,s,l,d,c,h,u,f,g,m=arguments;return Ne().w(function(p){for(;;)switch(p.n){case 0:if(e=m.length>1&&m[1]!==void 0?m[1]:1,t=n instanceof SVGElement?new XMLSerializer().serializeToString(n):n,r=new DOMParser,i=r.parseFromString(t,"image/svg+xml"),o=i.querySelector("svg"),o){p.n=1;break}return p.a(2,null);case 1:if(s=parseFloat(o.getAttribute("width")||""),l=parseFloat(o.getAttribute("height")||""),(!(s>0)||!(l>0))&&(d=o.getAttribute("viewBox"),d&&(c=d.trim().split(/[\s,]+/),s=parseFloat(c[2]),l=parseFloat(c[3]))),!(!(s>0)||!(l>0))){p.n=2;break}return console.warn("Sigma: SVG label attachment has no parseable dimensions \u2014 skipped."),p.a(2,null);case 2:return h=Math.ceil(s*e),u=Math.ceil(l*e),f=new Blob([t],{type:"image/svg+xml"}),g=URL.createObjectURL(f),p.a(2,new Promise(function(v){var b=new Image;b.onload=function(){var x=document.createElement("canvas");x.width=h,x.height=u,x.getContext("2d").drawImage(b,0,0,h,u),URL.revokeObjectURL(g);try{x.getContext("2d").getImageData(0,0,1,1)}catch(_){if(_ instanceof DOMException&&_.name==="SecurityError"){Gs||(Gs=!0,console.warn('Sigma: A label attachment was skipped because the rendered canvas is tainted. SVG with <foreignObject> (used by the "html" attachment type) is blocked in Chromium and Safari. Use type: "canvas" with Canvas 2D rendering instead.')),v(null);return}throw _}v(x)},b.onerror=function(){URL.revokeObjectURL(g),v(null)},b.src=g}))}},a)})),ti.apply(this,arguments)}function cf(a,n){var e=document.createElement("div");e.style.cssText="position:fixed;left:-99999px;top:0;visibility:hidden;width:max-content;height:max-content",e.innerHTML=(n?"<style>".concat(n,"</style>"):"")+a,document.body.appendChild(e);var t=e.getBoundingClientRect(),r=t.width,i=t.height;return document.body.removeChild(e),{width:Math.ceil(r),height:Math.ceil(i)}}function uf(a,n,e,t){return ni.apply(this,arguments)}function ni(){return ni=_n(Ne().m(function a(n,e,t,r){var i,o,s,l,d,c,h,u,f=arguments;return Ne().w(function(g){for(;;)switch(g.n){case 0:return i=f.length>4&&f[4]!==void 0?f[4]:1,o=n instanceof HTMLElement?n.outerHTML:n,g.n=1,df(o);case 1:return s=g.v,(t==null||r==null)&&(l=cf(s,e),t=t??l.width,r=r??l.height),d=Math.ceil(t*i),c=Math.ceil(r*i),h=e?"<style>".concat(e,"</style>"):"",u='<svg xmlns="http://www.w3.org/2000/svg" '+'width="'.concat(d,'" height="').concat(c,'" viewBox="0 0 ').concat(t," ").concat(r,'">')+'<foreignObject width="'.concat(t,'" height="').concat(r,'">')+'<body xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0">'.concat(h).concat(s,"</body>")+"</foreignObject></svg>",g.a(2,Ns(u,1))}},a)})),ni.apply(this,arguments)}function hf(a){return ai.apply(this,arguments)}function ai(){return ai=_n(Ne().m(function a(n){var e,t=arguments,r;return Ne().w(function(i){for(;;)switch(i.n){case 0:e=t.length>1&&t[1]!==void 0?t[1]:1,r=n.type,i.n=r==="canvas"?1:r==="svg"?2:r==="html"?3:4;break;case 1:return i.a(2,n.canvas);case 2:return i.a(2,Ns(n.svg,e));case 3:return i.a(2,uf(n.html,n.css,n.width,n.height,e));case 4:return i.a(2)}},a)})),ai.apply(this,arguments)}var xn=2048,zs=(function(){function a(n,e,t){Q(this,a),D(this,"cache",new Map),D(this,"pending",new Set),D(this,"atlas",{}),D(this,"glTexture",null),D(this,"dirty",!0),this.gl=n,this.renderers=e,this.scheduleRender=t,this.packCanvas=document.createElement("canvas"),this.packCanvas.width=xn,this.packCanvas.height=xn,this.packCtx=this.packCanvas.getContext("2d")}return J(a,[{key:"renderAttachment",value:function(e,t,r){var i=this,o="".concat(e,":").concat(t);if(!(this.cache.has(o)||this.pending.has(o))){var s=this.renderers[t];if(s){var l=s(r);if(l){this.pending.add(o);var d=r.pixelRatio;Promise.resolve(l).then((function(){var c=_n(Ne().m(function h(u){var f;return Ne().w(function(g){for(;;)switch(g.n){case 0:if(i.pending.has(o)){g.n=1;break}return g.a(2);case 1:if(i.pending.delete(o),u){g.n=2;break}return g.a(2);case 2:return g.n=3,hf(u,d);case 3:if(f=g.v,!(!f||f.width===0||f.height===0)){g.n=4;break}return g.a(2);case 4:i.cache.set(o,{image:f,width:f.width,height:f.height}),i.dirty=!0,i.scheduleRender();case 5:return g.a(2)}},h)}));return function(h){return c.apply(this,arguments)}})())}}}}},{key:"regenerateAtlas",value:function(){if(this.dirty){this.dirty=!1;var e=[];if(this.cache.forEach(function(d,c){e.push({key:c,width:d.width,height:d.height,draw:function(u,f,g){u.drawImage(d.image,f,g)}})}),e.length===0){this.atlas={},this.deleteGLTexture();return}var t={x:0,y:0,rowHeight:0,maxRowWidth:0};this.packCtx.clearRect(0,0,xn,xn);var r=Fs(e,this.packCtx,t),i=r.atlas,o=r.remaining;this.atlas=i,o.length>0&&console.warn("Sigma: ".concat(o.length," label attachment(s) could not fit in the ").concat(xn,"x").concat(xn," atlas and will not be rendered.")),this.deleteGLTexture();var s=this.gl,l=s.createTexture();s.activeTexture(s.TEXTURE0+Yn),s.bindTexture(s.TEXTURE_2D,l),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.packCanvas),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.glTexture=l}}},{key:"bindTexture",value:function(e){if(this.glTexture){var t=this.gl;t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,this.glTexture)}}},{key:"getEntry",value:function(e,t){var r="".concat(e,":").concat(t);return this.atlas[r]||null}},{key:"invalidateNode",value:function(e){var t="".concat(e,":"),r=O(this.cache.keys()),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;o.startsWith(t)&&(this.cache.delete(o),this.dirty=!0)}}catch(c){r.e(c)}finally{r.f()}var s=O(this.pending),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;d.startsWith(t)&&this.pending.delete(d)}}catch(c){s.e(c)}finally{s.f()}}},{key:"restore",value:function(){this.glTexture=null,this.dirty=!0}},{key:"clear",value:function(){this.cache.clear(),this.pending.clear(),this.atlas={},this.dirty=!0,this.deleteGLTexture()}},{key:"kill",value:function(){this.clear(),this.packCanvas=null,this.packCtx=null,this.gl=null}},{key:"deleteGLTexture",value:function(){this.glTexture&&(this.gl.deleteTexture(this.glTexture),this.glTexture=null)}}])})(),ri=(function(){function a(n){Q(this,a),D(this,"buckets",new Map),D(this,"keyDepth",new Map);var e=O(n),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;this.buckets.set(r,new Set)}}catch(i){e.e(i)}finally{e.f()}}return J(a,[{key:"has",value:function(e){return this.keyDepth.has(e)}},{key:"getBucket",value:function(e){return this.buckets.get(e)}},{key:"set",value:function(e,t){var r,i=this.keyDepth.get(e);if(i!==t){var o=this.buckets.get(t);if(!o)throw new Error('Sigma: "'.concat(t,'" is not a declared depth layer'));i!==void 0&&((r=this.buckets.get(i))===null||r===void 0||r.delete(e)),o.add(e),this.keyDepth.set(e,t)}}},{key:"remove",value:function(e){var t=this.keyDepth.get(e);t!==void 0&&(this.buckets.get(t).delete(e),this.keyDepth.delete(e))}},{key:"clearAll",value:function(){var e=O(this.buckets.values()),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;r.clear()}}catch(i){e.e(i)}finally{e.f()}this.keyDepth.clear()}},{key:"getSorted",value:function(e,t){var r=this.buckets.get(e);return!r||r.size===0?[]:V(r).sort(function(i,o){return t(i)-t(o)})}}])})(),Ms=(function(a){function n(e,t){return Q(this,n),he(this,n,[e,2,t])}return fe(n,a),J(n,[{key:"updateNode",value:function(t,r,i,o,s,l,d,c){var h=this.indexMap.get(t);if(h===void 0)throw new Error('Node "'.concat(t,'" not allocated in NodeDataTexture'));var u=Dt(c),f=ne(u,4),g=f[0],m=f[1],p=f[2],v=f[3],b=h*2*4;this.data[b]=r,this.data[b+1]=i,this.data[b+2]=o,this.data[b+3]=s,this.data[b+4]=l,this.data[b+5]=d,this.data[b+6]=g*65536+m*256+p,this.data[b+7]=v/255,this.markDirty(h)}}])})(Ha),ff=1024,gf=1.5,pf=4096,ii=(function(){function a(n,e){var t;if(Q(this,a),D(this,"texture",null),D(this,"framebuffer",null),!n.getExtension("EXT_color_buffer_float"))throw new Error("sigma: EXT_color_buffer_float is required for label/edge placement but is unavailable in this WebGL2 context.");this.gl=n,this.channels=e.channels,this.capacity=this.roundUpToPowerOfTwo((t=e.initialCapacity)!==null&&t!==void 0?t:ff);var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.create()}return J(a,[{key:"roundUpToPowerOfTwo",value:function(e){return Math.pow(2,Math.ceil(Math.log2(Math.max(1,e))))}},{key:"computeDimensions",value:function(e){var t=Math.min(e,pf),r=Math.ceil(e/t);return{width:t,height:r}}},{key:"create",value:function(){var e=this.gl,t=this.channels===1?e.R32F:e.RGBA32F,r=this.channels===1?e.RED:e.RGBA;if(this.texture=e.createTexture(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.texture),e.texImage2D(e.TEXTURE_2D,0,t,this.textureWidth,this.textureHeight,0,r,e.FLOAT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.framebuffer=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,this.framebuffer),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.texture,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("sigma: float framebuffer for frame-pass placement is incomplete.");e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,null)}},{key:"ensureCapacity",value:function(e){if(!(e<=this.capacity)){var t=this.gl;this.capacity=this.roundUpToPowerOfTwo(Math.ceil(e*gf));var r=this.computeDimensions(this.capacity);this.textureWidth=r.width,this.textureHeight=r.height,this.texture&&t.deleteTexture(this.texture),this.framebuffer&&t.deleteFramebuffer(this.framebuffer),this.create()}}},{key:"bindAsRenderTarget",value:function(){var e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,this.framebuffer),e.viewport(0,0,this.textureWidth,this.textureHeight)}},{key:"bind",value:function(e){var t=this.gl;t.activeTexture(t.TEXTURE0+e),t.bindTexture(t.TEXTURE_2D,this.texture)}},{key:"getTexture",value:function(){return this.texture}},{key:"getTextureWidth",value:function(){return this.textureWidth}},{key:"getTextureHeight",value:function(){return this.textureHeight}},{key:"restore",value:function(){this.gl.getExtension("EXT_color_buffer_float"),this.create()}},{key:"kill",value:function(){var e=this.gl;this.texture&&(e.deleteTexture(this.texture),this.texture=null),this.framebuffer&&(e.deleteFramebuffer(this.framebuffer),this.framebuffer=null)}}])})(),Os=(function(a){function n(e,t){return Q(this,n),he(this,n,[e,2,t])}return fe(n,a),J(n,[{key:"updateEdge",value:function(t,r,i,o,s,l){var d=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0,c=arguments.length>7&&arguments[7]!==void 0?arguments[7]:0,h=arguments.length>8&&arguments[8]!==void 0?arguments[8]:0,u=this.indexMap.get(t);if(u===void 0)throw new Error('Edge "'.concat(t,'" not allocated in EdgeDataTexture'));var f=u*this.TEXELS_PER_ITEM*4;this.data[f+0]=r,this.data[f+1]=i,this.data[f+2]=o,this.data[f+3]=0,this.data[f+4]=s,this.data[f+5]=l,this.data[f+6]=d,this.data[f+7]=(c&15)<<4|h&15,this.markDirty(u)}}])})(Ha);var Hp=mt(nn()),qp=mt(va());function vf(a,n){if(a==null)return{};var e={};for(var t in a)if({}.hasOwnProperty.call(a,t)){if(n.indexOf(t)!==-1)continue;e[t]=a[t]}return e}function Bs(a,n){if(a==null)return{};var e,t,r=vf(a,n);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(a);for(t=0;t<i.length;t++)e=i[t],n.indexOf(e)===-1&&{}.propertyIsEnumerable.call(a,e)&&(r[e]=a[e])}return r}var mf=["factor"],bf=["factor"],$s=1.5,oi={x:.5,y:.5,angle:0,ratio:1},Ws=(function(a){function n(){var e;Q(this,n);for(var t=arguments.length,r=new Array(t),i=0;i<t;i++)r[i]=arguments[i];return e=he(this,n,[].concat(r)),D(e,"minRatio",null),D(e,"maxRatio",null),D(e,"enabled",!0),D(e,"enabledZooming",!0),D(e,"enabledPanning",!0),D(e,"enabledRotation",!0),D(e,"constrainState",null),D(e,"state",B({},oi)),D(e,"previousState",B({},oi)),D(e,"nextFrame",null),D(e,"currentAnimationFrom",null),D(e,"currentAnimationTo",null),D(e,"animationCallback",null),e}return fe(n,a),J(n,[{key:"x",get:function(){return this.state.x}},{key:"y",get:function(){return this.state.y}},{key:"angle",get:function(){return this.state.angle}},{key:"ratio",get:function(){return this.state.ratio}},{key:"getState",value:function(){return B({},this.state)}},{key:"getPreviousState",value:function(){return B({},this.previousState)}},{key:"getBoundedRatio",value:function(t){var r=t;return typeof this.minRatio=="number"&&(r=Math.max(r,this.minRatio)),typeof this.maxRatio=="number"&&(r=Math.min(r,this.maxRatio)),r}},{key:"validateState",value:function(t){var r=this.getState();return this.enabledPanning&&typeof t.x=="number"&&(r.x=t.x),this.enabledPanning&&typeof t.y=="number"&&(r.y=t.y),this.enabledZooming&&typeof t.ratio=="number"&&(r.ratio=this.getBoundedRatio(t.ratio)),this.enabledRotation&&typeof t.angle=="number"&&(r.angle=t.angle),this.constrainState?this.constrainState(r):r}},{key:"isAnimating",value:function(){return this.nextFrame!==null}},{key:"setState",value:function(t){if(!this.enabled)return this;var r=this.validateState(t);return Vo(this.state,r)?this:(this.previousState=this.state,this.state=r,this.emit("updated",this.getState()),this)}},{key:"updateState",value:function(t){return this.setState(t(this.getState())),this}},{key:"animate",value:function(t,r){var i=this;return this.enabled?new Promise(function(o){return i.runAnimation(t,B(B({},Yo),r),o)}):Promise.resolve()}},{key:"cancelAnimation",value:function(){return this.nextFrame!==null&&(cancelAnimationFrame(this.nextFrame),this.nextFrame=null),this.resolveAnimation(),this.emitAnimationEnd(!1),this}},{key:"zoomIn",value:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=t.factor,i=r===void 0?$s:r,o=Bs(t,mf);return this.animate({ratio:this.ratio/i},o)}},{key:"zoomOut",value:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=t.factor,i=r===void 0?$s:r,o=Bs(t,bf);return this.animate({ratio:this.ratio*i},o)}},{key:"reset",value:function(t){return this.animate(oi,t)}},{key:"runAnimation",value:function(t,r,i){var o=this,s=Ra(r.easing),l=Date.now(),d=this.getState(),c=this.validateState(t),h=function(){if(!o.enabled){o.cancelAnimation();return}var f=r.duration>0?(Date.now()-l)/r.duration:1;if(f>=1){o.nextFrame=null,o.setState(c),o.resolveAnimation(),o.emitAnimationEnd(!0);return}var g=s(f);o.setState({x:d.x+(c.x-d.x)*g,y:d.y+(c.y-d.y)*g,angle:d.angle+(c.angle-d.angle)*g,ratio:d.ratio+(c.ratio-d.ratio)*g}),o.nextFrame=requestAnimationFrame(h)};this.cancelAnimation(),this.currentAnimationFrom=d,this.currentAnimationTo=c,this.animationCallback=i,this.emit("animationStart",{from:d,to:c}),h()}},{key:"resolveAnimation",value:function(){var t=this.animationCallback;this.animationCallback=null,t&&t()}},{key:"emitAnimationEnd",value:function(t){var r=this.currentAnimationFrom,i=this.currentAnimationTo;!r||!i||(this.currentAnimationFrom=null,this.currentAnimationTo=null,this.emit("animationEnd",{from:r,to:i,completed:t}))}}],[{key:"from",value:function(t){var r=new n;return r.setState(t)}}])})(Ca);function ze(a,n){var e=n.getBoundingClientRect();return{x:a.clientX-e.left,y:a.clientY-e.top}}function lt(a,n){var e=B(B({},ze(a,n)),{},{sigmaDefaultPrevented:!1,preventSigmaDefault:function(){e.sigmaDefaultPrevented=!0},original:a});return e}function jt(a){var n="x"in a?a:B(B({},a.touches[0]||a.previousTouches[0]),{},{original:a.original,sigmaDefaultPrevented:a.sigmaDefaultPrevented,preventSigmaDefault:function(){a.sigmaDefaultPrevented=!0,n.sigmaDefaultPrevented=!0}});return n}function yf(a,n){var e=lt(a,n);return e.delta=al(a),e}var xf=2;function Za(a){for(var n=[],e=0,t=Math.min(a.length,xf);e<t;e++)n.push(a[e]);return n}function Zn(a,n,e){var t={touches:Za(a.touches).map(function(r){return ze(r,e)}),previousTouches:n.map(function(r){return ze(r,e)}),sigmaDefaultPrevented:!1,preventSigmaDefault:function(){t.sigmaDefaultPrevented=!0},original:a};return t}function al(a){if(typeof a.deltaY<"u")return a.deltaY*-3/360;if(typeof a.detail<"u")return a.detail/-9;throw new Error("Captor: could not extract delta from event.")}var rl=(function(a){function n(e,t){var r;return Q(this,n),r=he(this,n),r.container=e,r.renderer=t,r}return fe(n,a),J(n)})(Ca),_f=["doubleClickTimeout","doubleClickZoomingDuration","doubleClickZoomingRatio","dragTimeout","draggedEventsTolerance","enableCameraMouseRotation","gestureTarget","inertiaDuration","inertiaRatio","zoomDuration","zoomingRatio"],Tf=_f.reduce(function(a,n){return B(B({},a),{},D({},n,Fa[n]))},{});function Qn(a){return a instanceof PointerEvent&&a.pointerType==="touch"}var Ef=(function(a){function n(e,t){var r;return Q(this,n),r=he(this,n,[e,t]),D(r,"enabled",!0),D(r,"draggedEvents",0),D(r,"downStartTime",null),D(r,"lastMouseX",null),D(r,"lastMouseY",null),D(r,"isMouseDown",!1),D(r,"isMoving",!1),D(r,"isPanningStage",!1),D(r,"movingTimeout",null),D(r,"startCameraState",null),D(r,"clicks",0),D(r,"doubleClickTimeout",null),D(r,"isRightMouseDown",!1),D(r,"startRotationAngle",null),D(r,"startCameraAngle",null),D(r,"currentWheelDirection",0),D(r,"lastWheelAnimationId",0),D(r,"settings",Tf),r.handleRightClick=r.handleRightClick.bind(r),r.handleDown=r.handleDown.bind(r),r.handleUp=r.handleUp.bind(r),r.handleMove=r.handleMove.bind(r),r.handleWheel=r.handleWheel.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleEnter=r.handleEnter.bind(r),e.addEventListener("contextmenu",r.handleRightClick,{capture:!1}),e.addEventListener("pointerdown",r.handleDown,{capture:!1}),e.addEventListener("wheel",r.handleWheel,{capture:!1,passive:!1}),e.addEventListener("pointerleave",r.handleLeave,{capture:!1}),e.addEventListener("pointerenter",r.handleEnter,{capture:!1}),document.addEventListener("pointermove",r.handleMove,{capture:!1}),document.addEventListener("pointerup",r.handleUp,{capture:!1}),r}return fe(n,a),J(n,[{key:"kill",value:function(){var t=this.container;t.removeEventListener("contextmenu",this.handleRightClick),t.removeEventListener("pointerdown",this.handleDown),t.removeEventListener("wheel",this.handleWheel),t.removeEventListener("pointerleave",this.handleLeave),t.removeEventListener("pointerenter",this.handleEnter),document.removeEventListener("pointermove",this.handleMove),document.removeEventListener("pointerup",this.handleUp)}},{key:"handleClick",value:function(t){var r=this;if(this.enabled){if(this.clicks++,this.clicks===2)return this.clicks=0,typeof this.doubleClickTimeout=="number"&&(clearTimeout(this.doubleClickTimeout),this.doubleClickTimeout=null),this.handleDoubleClick(t);setTimeout(function(){r.clicks=0,r.doubleClickTimeout=null},this.settings.doubleClickTimeout),this.draggedEvents<this.settings.draggedEventsTolerance&&this.emit("click",lt(t,this.container))}}},{key:"handleRightClick",value:function(t){this.enabled&&(this.settings.enableCameraMouseRotation&&t.preventDefault(),this.emit("rightClick",lt(t,this.container)))}},{key:"handleDoubleClick",value:function(t){if(this.enabled){t.preventDefault(),t.stopPropagation();var r=lt(t,this.container);if(this.emit("doubleClick",r),!r.sigmaDefaultPrevented){var i=this.renderer.getCamera(),o=i.getBoundedRatio(i.getState().ratio/this.settings.doubleClickZoomingRatio);i.animate(this.renderer.getViewportZoomedState(ze(t,this.container),o),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}}},{key:"handleDown",value:function(t){if(!(!this.enabled||Qn(t))){if(t.button===0){this.startCameraState=this.renderer.getCamera().getState();var r=ze(t,this.container),i=r.x,o=r.y;this.lastMouseX=i,this.lastMouseY=o,this.draggedEvents=0,this.downStartTime=Date.now(),this.isMouseDown=!0}if(t.button===2&&this.settings.enableCameraMouseRotation){var s=ze(t,this.container),l=s.x,d=s.y,c=this.container.offsetWidth/2,h=this.container.offsetHeight/2;this.startRotationAngle=Math.atan2(d-h,l-c),this.startCameraAngle=this.renderer.getCamera().getState().angle,this.isRightMouseDown=!0}this.emit("mousedown",lt(t,this.container))}}},{key:"handleUp",value:function(t){var r=this;if(!(!this.enabled||Qn(t)||!this.isMouseDown&&!this.isRightMouseDown)){if(this.isRightMouseDown){this.isRightMouseDown=!1,this.startRotationAngle=null,this.startCameraAngle=null,this.emit("mouseup",lt(t,this.container));return}var i=this.renderer.getCamera();this.isMouseDown=!1,this.isPanningStage&&(this.isPanningStage=!1,this.renderer._setPanning(!1)),typeof this.movingTimeout=="number"&&(clearTimeout(this.movingTimeout),this.movingTimeout=null);var o=ze(t,this.container),s=o.x,l=o.y,d=i.getState(),c=i.getPreviousState();this.isMoving?i.animate({x:d.x+this.settings.inertiaRatio*(d.x-c.x),y:d.y+this.settings.inertiaRatio*(d.y-c.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"}):(this.lastMouseX!==s||this.lastMouseY!==l)&&i.setState({x:d.x,y:d.y}),this.isMoving=!1,setTimeout(function(){var h=r.draggedEvents>0;r.draggedEvents=0;var u=r.renderer.getSetting("hideEdgesOnMove")||r.renderer.getSetting("hideLabelsOnMove");h&&u&&r.renderer.refresh()},0),this.emit("mouseup",lt(t,this.container)),(t.target===this.container||t.composedPath()[0]===this.container)&&this.handleClick(t)}}},{key:"handleMove",value:function(t){var r=this;if(!(!this.enabled||Qn(t))){var i=lt(t,this.container);if(this.emit("mousemovebody",i),(t.target===this.container||t.composedPath()[0]===this.container)&&this.emit("mousemove",i),this.isMouseDown&&this.draggedEvents++,!i.sigmaDefaultPrevented){if(this.isMouseDown){this.isMoving=!0,typeof this.movingTimeout=="number"&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){r.movingTimeout=null,r.isMoving=!1},this.settings.dragTimeout);var o=this.renderer.getCamera(),s=ze(t,this.container),l=s.x,d=s.y,c=this.renderer.viewportToFramedGraph({x:this.lastMouseX,y:this.lastMouseY}),h=this.renderer.viewportToFramedGraph({x:l,y:d}),u=c.x-h.x,f=c.y-h.y,g=o.getState(),m=g.x+u,p=g.y+f;this.isPanningStage||(this.isPanningStage=!0,this.renderer._setPanning(!0)),o.setState({x:m,y:p}),this.lastMouseX=l,this.lastMouseY=d,t.preventDefault(),t.stopPropagation()}if(this.isRightMouseDown){var v=ze(t,this.container),b=v.x,x=v.y,_=this.container.offsetWidth/2,y=this.container.offsetHeight/2,E=Math.atan2(x-y,b-_),T=E-this.startRotationAngle,A=this.renderer.getCamera();A.setState({angle:this.startCameraAngle+T}),t.preventDefault(),t.stopPropagation()}}}}},{key:"handleLeave",value:function(t){Qn(t)||this.emit("mouseleave",lt(t,this.container))}},{key:"handleEnter",value:function(t){Qn(t)||this.emit("mouseenter",lt(t,this.container))}},{key:"handleWheel",value:function(t){var r=this,i=this.renderer.getCamera();if(!(!this.enabled||!i.enabledZooming)){var o=yf(t,this.container);if(this.emit("wheel",o),!o.sigmaDefaultPrevented){var s=this.settings.gestureTarget;if(s!=="page"){if(s==="shared"&&!t.ctrlKey&&!t.metaKey){this.renderer._showGestureHint("wheel");return}var l=al(t);if(l){t.preventDefault(),t.stopPropagation();var d=i.getState().ratio,c=l>0?1/this.settings.zoomingRatio:this.settings.zoomingRatio,h=i.getBoundedRatio(d*c),u=l>0?1:-1,f=Date.now();if(d!==h&&!(this.currentWheelDirection===u&&this.lastWheelTriggerTime&&f-this.lastWheelTriggerTime<this.settings.zoomDuration/5)){var g=++this.lastWheelAnimationId;i.animate(this.renderer.getViewportZoomedState(ze(t,this.container),h),{easing:"quadraticOut",duration:this.settings.zoomDuration}).then(function(){r.lastWheelAnimationId===g&&(r.currentWheelDirection=0)}),this.currentWheelDirection=u,this.lastWheelTriggerTime=f}}}}}}},{key:"setSettings",value:function(t){this.settings=t}}])})(rl),Sf=["dragTimeout","gestureTarget","inertiaDuration","inertiaRatio","doubleClickTimeout","doubleClickZoomingRatio","doubleClickZoomingDuration","tapMoveTolerance"],Af=Sf.reduce(function(a,n){return B(B({},a),{},D({},n,Fa[n]))},{}),wf=(function(a){function n(e,t){var r;return Q(this,n),r=he(this,n,[e,t]),D(r,"enabled",!0),D(r,"isMoving",!1),D(r,"hasMoved",!1),D(r,"isPanningStage",!1),D(r,"isZoomingStage",!1),D(r,"touchMode",0),D(r,"startTouchesPositions",[]),D(r,"lastTouches",[]),D(r,"lastTap",null),D(r,"settings",Af),r.handleStart=r.handleStart.bind(r),r.handleLeave=r.handleLeave.bind(r),r.handleMove=r.handleMove.bind(r),e.addEventListener("touchstart",r.handleStart,{capture:!1}),e.addEventListener("touchcancel",r.handleLeave,{capture:!1}),document.addEventListener("touchend",r.handleLeave,{capture:!1,passive:!1}),document.addEventListener("touchmove",r.handleMove,{capture:!1,passive:!1}),r}return fe(n,a),J(n,[{key:"kill",value:function(){var t=this.container;t.removeEventListener("touchstart",this.handleStart),t.removeEventListener("touchcancel",this.handleLeave),document.removeEventListener("touchend",this.handleLeave),document.removeEventListener("touchmove",this.handleMove)}},{key:"getDimensions",value:function(){return{width:this.container.offsetWidth,height:this.container.offsetHeight}}},{key:"doesCapture",value:function(t){var r=this.settings.gestureTarget;return r==="graph"?!0:r==="page"?!1:t>=2}},{key:"syncStageFlags",value:function(){var t=this.touchMode===1&&this.hasMoved,r=this.touchMode===2;t!==this.isPanningStage&&(this.isPanningStage=t,this.renderer._setPanning(t)),r!==this.isZoomingStage&&(this.isZoomingStage=r,this.renderer._setZooming(r))}},{key:"handleStart",value:function(t){var r=this;if(this.enabled){var i=Za(t.touches);if(this.touchMode=i.length,this.startCameraState=this.renderer.getCamera().getState(),this.startTouchesPositions=i.map(function(f){return ze(f,r.container)}),this.touchMode===2){var o=ne(this.startTouchesPositions,2),s=o[0],l=s.x,d=s.y,c=o[1],h=c.x,u=c.y;this.startTouchesAngle=Math.atan2(u-d,h-l),this.startTouchesDistance=Math.sqrt(Math.pow(h-l,2)+Math.pow(u-d,2))}this.syncStageFlags(),this.emit("touchdown",Zn(t,this.lastTouches,this.container)),this.lastTouches=i,this.lastTouchesPositions=this.startTouchesPositions,t.cancelable&&(this.doesCapture(t.touches.length)||this.renderer._hasNodeDrag())&&t.preventDefault()}}},{key:"handleLeave",value:function(t){if(!(!this.enabled||!this.startTouchesPositions.length)){switch(t.cancelable&&this.doesCapture(this.touchMode)&&t.preventDefault(),this.movingTimeout&&(this.isMoving=!1,clearTimeout(this.movingTimeout)),this.touchMode){case 2:if(t.touches.length===1){this.handleStart(t);break}case 1:if(this.isMoving){var r=this.renderer.getCamera(),i=r.getState(),o=r.getPreviousState();r.animate({x:i.x+this.settings.inertiaRatio*(i.x-o.x),y:i.y+this.settings.inertiaRatio*(i.y-o.y)},{duration:this.settings.inertiaDuration,easing:"quadraticOut"})}this.hasMoved=!1,this.isMoving=!1,this.touchMode=0;break}if(this.syncStageFlags(),this.emit("touchup",Zn(t,this.lastTouches,this.container)),!t.touches.length){var s=ze(this.lastTouches[0],this.container),l=this.startTouchesPositions[0],d=Math.pow(s.x-l.x,2)+Math.pow(s.y-l.y,2);if(!t.touches.length&&d<Math.pow(this.settings.tapMoveTolerance,2))if(this.lastTap&&Date.now()-this.lastTap.time<this.settings.doubleClickTimeout){var c=Zn(t,this.lastTouches,this.container);if(this.emit("doubletap",c),this.lastTap=null,!c.sigmaDefaultPrevented&&this.settings.gestureTarget!=="page"){var h=this.renderer.getCamera(),u=h.getBoundedRatio(h.getState().ratio/this.settings.doubleClickZoomingRatio);h.animate(this.renderer.getViewportZoomedState(s,u),{easing:"quadraticInOut",duration:this.settings.doubleClickZoomingDuration})}}else{var f=Zn(t,this.lastTouches,this.container);this.emit("tap",f),this.lastTap={time:Date.now(),position:f.touches[0]||f.previousTouches[0]}}}this.lastTouches=Za(t.touches),this.startTouchesPositions=[]}}},{key:"handleMove",value:function(t){var r=this;if(!(!this.enabled||!this.startTouchesPositions.length)){var i=this.doesCapture(t.touches.length);i&&t.preventDefault();var o=Za(t.touches),s=o.map(function(U){return ze(U,r.container)}),l=this.lastTouches;this.lastTouches=o,this.lastTouchesPositions=s;var d=Zn(t,l,this.container);if(this.emit("touchmove",d),!d.sigmaDefaultPrevented&&(this.hasMoved||(this.hasMoved=s.some(function(U,Y){var j=r.startTouchesPositions[Y];return j&&(U.x!==j.x||U.y!==j.y)})),!!this.hasMoved)){if(!i){this.settings.gestureTarget==="shared"&&this.renderer._showGestureHint("touch");return}this.isMoving=!0,this.syncStageFlags(),this.movingTimeout&&clearTimeout(this.movingTimeout),this.movingTimeout=window.setTimeout(function(){r.isMoving=!1},this.settings.dragTimeout);var c=this.renderer.getCamera(),h=this.startCameraState,u=this.renderer.getSetting("stagePadding");switch(this.touchMode){case 1:{var f=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0]),g=f.x,m=f.y,p=this.renderer.viewportToFramedGraph(s[0]),v=p.x,b=p.y;c.setState({x:h.x+g-v,y:h.y+m-b});break}case 2:{var x={x:.5,y:.5,angle:0,ratio:1},_=s[0],y=_.x,E=_.y,T=s[1],A=T.x,S=T.y,k=Math.atan2(S-E,A-y)-this.startTouchesAngle,w=Math.hypot(S-E,A-y)/this.startTouchesDistance,R=c.getBoundedRatio(h.ratio/w);x.ratio=R,x.angle=h.angle+k;var C=this.getDimensions(),L=this.renderer.viewportToFramedGraph((this.startTouchesPositions||[])[0],{cameraState:h}),P=Math.min(C.width,C.height)-2*u,z=P/C.width,N=P/C.height,F=R/P,I=y-P/2/z,M=E-P/2/N,H=Tr({x:I,y:M},x.angle);I=H.x,M=H.y,x.x=L.x-I*F,x.y=L.y+M*F,c.setState(x);break}}}}}},{key:"setSettings",value:function(t){this.settings=t}}])})(rl),Rf=(function(){function a(n,e,t,r){Q(this,a),D(this,"pendingNode",null),D(this,"session",null),this.graph=n,this.viewportToGraph=e,this.setNodesState=t,this.emit=r}return J(a,[{key:"start",value:function(e,t,r,i,o){var s=r(e),l=!1;if(this.emit("nodeDragStart",{node:e,allDraggedNodes:s,event:t,preventSigmaDefault:function(){l=!0}}),l)return!1;var d=new Map,c=O(s),h;try{for(c.s();!(h=c.n()).done;){var u=h.value;d.set(u,{x:this.graph.getNodeAttribute(u,i),y:this.graph.getNodeAttribute(u,o)})}}catch(f){c.e(f)}finally{c.f()}return this.session={node:e,allNodes:s,startPosition:this.viewportToGraph(t),startNodePositions:d,xAttr:i,yAttr:o},this.setNodesState(s,{isDragged:!0}),!0}},{key:"applyMove",value:function(e,t){var r=this.session,i=r.allNodes,o=r.startNodePositions,s=r.startPosition,l=r.xAttr,d=r.yAttr,c=this.viewportToGraph(e),h={x:c.x-s.x,y:c.y-s.y},u=O(i),f;try{for(u.s();!(f=u.n()).done;){var g=f.value,m=o.get(g);if(!(!m||!this.graph.hasNode(g))){var p={x:m.x+h.x,y:m.y+h.y};t?this.graph.mergeNodeAttributes(g,t(p,g)):(this.graph.setNodeAttribute(g,l,p.x),this.graph.setNodeAttribute(g,d,p.y))}}}catch(v){u.e(v)}finally{u.f()}}},{key:"end",value:function(){if(this.pendingNode=null,!this.session)return null;var e=this.session,t=e.node,r=e.allNodes;return this.setNodesState(r,{isDragged:!1}),this.session=null,{node:t,allNodes:r}}},{key:"removeNode",value:function(e){e===this.pendingNode&&(this.pendingNode=null),this.session&&(this.session.node===e?(this.setNodesState(this.session.allNodes,{isDragged:!1}),this.session=null):this.session.allNodes.includes(e)&&(this.session.allNodes=this.session.allNodes.filter(function(t){return t!==e}),this.session.startNodePositions.delete(e)))}},{key:"clear",value:function(){this.pendingNode=null,this.session=null}}])})();function Us(a,n){return a<n?"".concat(a,"\0").concat(n):"".concat(n,"\0").concat(a)}var Df=(function(){function a(n,e){Q(this,a),D(this,"groups",new Map),D(this,"edgeToGroupKey",new Map),this.graph=n,this.onGroupChanged=e}return J(a,[{key:"getGroupKey",value:function(e){return Us(this.graph.source(e),this.graph.target(e))}},{key:"sortGroup",value:function(e,t){var r=this,i=t.split("\0")[0];e.sort(function(o,s){var l=r.graph.source(o)===i||!r.graph.isDirected(o)?0:1,d=r.graph.source(s)===i||!r.graph.isDirected(s)?0:1;return l-d})}},{key:"register",value:function(e){var t=this.getGroupKey(e),r=this.groups.get(t);r||(r=[],this.groups.set(t,r)),r.includes(e)||r.push(e),this.edgeToGroupKey.set(e,t),r.length>1&&this.sortGroup(r,t),this.onGroupChanged(r,r.length)}},{key:"unregister",value:function(e){var t=this.edgeToGroupKey.get(e);if(t){this.edgeToGroupKey.delete(e);var r=this.groups.get(t);if(r){var i=r.indexOf(e);i!==-1&&r.splice(i,1),r.length===0?this.groups.delete(t):this.onGroupChanged(r,r.length)}}}},{key:"getGroup",value:function(e){var t,r=this.edgeToGroupKey.get(e);return r?(t=this.groups.get(r))!==null&&t!==void 0?t:[]:[]}},{key:"getSiblings",value:function(e){return this.getGroup(e).filter(function(t){return t!==e})}},{key:"rebuild",value:function(){var e=this;this.groups.clear(),this.edgeToGroupKey.clear(),this.graph.forEachEdge(function(l,d,c,h){var u=Us(c,h),f=e.groups.get(u);f||(f=[],e.groups.set(u,f)),f.push(l),e.edgeToGroupKey.set(l,u)});var t=O(this.groups),r;try{for(t.s();!(r=t.n()).done;){var i=ne(r.value,2),o=i[0],s=i[1];s.length>1&&this.sortGroup(s,o),this.onGroupChanged(s,s.length)}}catch(l){t.e(l)}finally{t.f()}}},{key:"clear",value:function(){this.groups.clear(),this.edgeToGroupKey.clear()}}])})();function Hs(a,n){var e;if(a===!1||a==="extend"||a==="separate")return a;var t=a[n];return t!==void 0?t:(e=a.default)!==null&&e!==void 0?e:!1}function qs(a){return a===!1?!1:a==="extend"||a==="separate"?!0:Object.values(a).some(function(n){return n==="extend"||n==="separate"})}function js(a){return a==="separate"?!0:a===!1||a==="extend"?!1:a.default==="separate"?!0:Object.values(a).includes("separate")}var De={node:{parent:null,eventSuffix:"Node",payloadKey:"node",isEnabled:function(){return!0},writesPickingThisFrame:function(){return!0},setHover:function(n,e,t){return n.setNodeState(e,{isHovered:t})},getCursor:function(n,e){var t;return(t=n.nodeDataCache[e])===null||t===void 0?void 0:t.cursor},isHitValid:function(n,e){var t;return((t=n.nodeDataCache[e])===null||t===void 0?void 0:t.visibility)!=="hidden"}},edge:{parent:null,eventSuffix:"Edge",payloadKey:"edge",isEnabled:function(n){return!!n.settings.enableEdgeEvents},writesPickingThisFrame:function(n){return!!n.settings.enableEdgeEvents},setHover:function(n,e,t){return n.setEdgeState(e,{isHovered:t})},getCursor:function(n,e){var t;return(t=n.edgeDataCache[e])===null||t===void 0?void 0:t.cursor}},nodeLabel:{parent:"node",eventSuffix:"NodeLabel",payloadKey:"node",isEnabled:function(n){return js(n.settings.nodeLabelEvents)},writesPickingThisFrame:function(n){return qs(n.settings.nodeLabelEvents)},setHover:function(n,e,t){return n.setNodeState(e,{isLabelHovered:t})},getCursor:function(n,e){var t;return(t=n.nodeDataCache[e])===null||t===void 0?void 0:t.labelCursor},resolveForVerb:function(n,e,t){var r=Hs(t.settings.nodeLabelEvents,e);return r===!1?null:r==="extend"?{kind:"node",key:n.key}:n}},edgeLabel:{parent:"edge",eventSuffix:"EdgeLabel",payloadKey:"edge",isEnabled:function(n){return js(n.settings.edgeLabelEvents)},writesPickingThisFrame:function(n){return qs(n.settings.edgeLabelEvents)},setHover:function(n,e,t){return n.setEdgeState(e,{isLabelHovered:t})},getCursor:function(n,e){var t;return(t=n.edgeDataCache[e])===null||t===void 0?void 0:t.labelCursor},resolveForVerb:function(n,e,t){var r=Hs(t.settings.edgeLabelEvents,e);return r===!1?null:r==="extend"?{kind:"edge",key:n.key}:n}}},Yt=["node","edge","nodeLabel","edgeLabel"];function Lf(){return{lookup:[null],idsByKind:{node:new Map,edge:new Map,nodeLabel:new Map,edgeLabel:new Map},nextId:1}}function Xt(a,n,e){var t;return(t=a.idsByKind[n].get(e))!==null&&t!==void 0?t:0}function si(a,n){var e=O(Yt),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;if(r===n||De[r].parent===n){var i=O(a.idsByKind[r].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;a.lookup[s]=null}}catch(u){i.e(u)}finally{i.f()}a.idsByKind[r]=new Map}}}catch(u){e.e(u)}finally{e.f()}var l=1,d=O(Yt),c;try{for(d.s();!(c=d.n()).done;){var h=c.value;if(h===n)break;l+=a.idsByKind[h].size}}catch(u){d.e(u)}finally{d.f()}a.nextId=l}function Vs(a,n,e){var t=a.nextId++;return a.idsByKind[n].set(e,t),a.lookup[t]={kind:n,key:e},t}function Cf(a,n){var e=O(Yt),t;try{for(e.s();!(t=e.n()).done;){var r=t.value;if(De[r].parent!==null){var i=O(a.idsByKind[r].values()),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;a.lookup[s]=null}}catch(y){i.e(y)}finally{i.f()}a.idsByKind[r]=new Map}}}catch(y){e.e(y)}finally{e.f()}a.nextId=1;var l=O(Yt),d;try{for(l.s();!(d=l.n()).done;){var c=d.value;if(De[c].parent===null){var h=O(a.idsByKind[c].values()),u;try{for(h.s();!(u=h.n()).done;){var f=u.value;f>=a.nextId&&(a.nextId=f+1)}}catch(y){h.e(y)}finally{h.f()}}}}catch(y){l.e(y)}finally{l.f()}var g=O(Yt),m;try{for(g.s();!(m=g.n()).done;){var p=m.value,v=De[p];if(!(v.parent===null||!v.isEnabled(n))){var b=O(a.idsByKind[v.parent].keys()),x;try{for(b.s();!(x=b.n()).done;){var _=x.value;a.idsByKind[p].set(_,a.nextId),a.lookup[a.nextId]={kind:p,key:_},a.nextId++}}catch(y){b.e(y)}finally{b.f()}}}}catch(y){g.e(y)}finally{g.f()}}function kf(a,n){var e=O(Yt),t;try{for(e.s();!(t=e.n()).done;){var r=t.value,i=a[r],o=n[r];if(i!==o){if(i.size!==o.size)return!1;var s=O(i),l;try{for(s.s();!(l=s.n()).done;){var d=ne(l.value,2),c=d[0],h=d[1];if(o.get(c)!==h)return!1}}catch(u){s.e(u)}finally{s.f()}}}}catch(u){e.e(u)}finally{e.f()}return!0}function Xs(a,n,e){De[n.kind].setHover(a,n.key,e)}function Pf(a,n){return De[n.kind].getCursor(a,n.key)}function Jn(a,n){return"".concat(n).concat(De[a].eventSuffix)}function ea(a,n){return B(B({},n),{},D({},De[a.kind].payloadKey,a.key))}function Ff(a,n,e){var t=De[n.kind].resolveForVerb;return t?t(n,e,a):n}function If(a,n){var e=De[n.kind].isHitValid;return e?e(a,n.key):!0}function li(a){return Yt.filter(function(n){return n===a||De[n].parent===a})}function il(a,n,e){return n&&(n=Ff(a,n,e)),n&&!If(a,n)&&(n=null),n}function di(a,n,e){var t=e==="wheel"?a.stateManager.hovered:a.getHitAtPosition(n);return il(a,t,e)}function Gf(a,n){return!a||!n?a===n:a.kind===n.kind&&a.key===n.key}function ol(a,n,e){var t={event:e,preventSigmaDefault:function(){return e.preventSigmaDefault()}},r=a.dragManager.session,i=r?{kind:"node",key:r.node}:il(a,n,"enter"),o=a.stateManager,s=o.hovered;Gf(s,i)||(s&&(Xs(a,s,!1),a.emit(Jn(s.kind,"leave"),ea(s,t))),o.setHovered(i),i&&(Xs(a,i,!0),a.emit(Jn(i.kind,"enter"),ea(i,t))),a.updateContainerCursor())}function Nf(a,n,e,t){t.handleResize=function(){return a.scheduleRefresh()},window.addEventListener("resize",t.handleResize),t.handleMove=function(i){a.hoverResolver.pointerMoved(jt(i))},t.handleMoveBody=function(i){var o=jt(i),s=a.dragManager;if(s.pendingNode&&!s.session){var l=a.nodeStyleAnalysis,d=l.xAttribute,c=l.yAttribute,h=a.settings;s.start(s.pendingNode,o,h.getDraggedNodes,d||"x",c||"y"),s.pendingNode=null}s.session&&(s.applyMove(o,a.settings.dragPositionToAttributes),a.emit("nodeDrag",{node:s.session.node,allDraggedNodes:s.session.allNodes,event:o}),o.preventSigmaDefault()),a.emit("moveBody",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})},t.handleLeave=function(i){var o=jt(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}};a.hoverResolver.pointerLeft(),ol(a,null,o),a.emit("leaveStage",s)},t.handleEnter=function(i){var o=jt(i);a.emit("enterStage",{event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}})};var r=function(o){return function(s){var l=jt(s),d={event:l,preventSigmaDefault:function(){return l.preventSigmaDefault()}},c=di(a,l,o);if(c){a.emit(Jn(c.kind,o),ea(c,d));return}a.emit("".concat(o,"Stage"),d)}};t.handleClick=r("click"),t.handleRightClick=r("rightClick"),t.handleDoubleClick=r("doubleClick"),t.handleWheel=r("wheel"),t.handleDown=function(i){var o=jt(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=di(a,o,"down");if(l){l.kind==="node"&&a.settings.enableNodeDrag&&(a.dragManager.pendingNode=l.key),a.emit(Jn(l.kind,"down"),ea(l,s));return}a.emit("downStage",s)},t.handleUp=function(i){var o=jt(i),s={event:o,preventSigmaDefault:function(){return o.preventSigmaDefault()}},l=a.dragManager.end();l&&a.emit("nodeDragEnd",B({node:l.node,allDraggedNodes:l.allNodes},s));var d=di(a,o,"up");if(d){a.emit(Jn(d.kind,"up"),ea(d,s));return}a.emit("upStage",s)},n.on("mousemove",t.handleMove),n.on("mousemovebody",t.handleMoveBody),n.on("click",t.handleClick),n.on("rightClick",t.handleRightClick),n.on("doubleClick",t.handleDoubleClick),n.on("wheel",t.handleWheel),n.on("mousedown",t.handleDown),n.on("mouseup",t.handleUp),n.on("mouseleave",t.handleLeave),n.on("mouseenter",t.handleEnter),e.on("touchdown",t.handleDown),e.on("touchdown",t.handleMove),e.on("touchup",t.handleUp),e.on("touchmove",t.handleMove),e.on("tap",t.handleClick),e.on("doubletap",t.handleDoubleClick),e.on("touchmove",t.handleMoveBody)}function zf(a,n){var e=a.graph,t=new Set(["x","y","zIndex","type"]);n.eachNodeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=!o||o.some(function(l){return t.has(l)});a.refresh({partialGraph:{nodes:e.nodes()},skipIndexation:!s,schedule:!0})},n.eachEdgeAttributesUpdatedGraphUpdate=function(r){var i,o=(i=r.hints)===null||i===void 0?void 0:i.attributes,s=o&&["zIndex","type"].some(function(l){return o?.includes(l)});a.refresh({partialGraph:{edges:e.edges()},skipIndexation:!s,schedule:!0})},n.addNodeGraphUpdate=function(r){a.addNode(r.key),a.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},n.updateNodeGraphUpdate=function(r){a.refresh({partialGraph:{nodes:[r.key]},skipIndexation:!1,schedule:!0})},n.dropNodeGraphUpdate=function(r){a.removeNode(r.key),a.refresh({schedule:!0})},n.addEdgeGraphUpdate=function(r){var i=r.key;a.edgeGroups.register(i),a.addEdge(i);var o=a.edgeGroups.getSiblings(i),s=O(o),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;a.addEdge(d)}}catch(c){s.e(c)}finally{s.f()}a.refresh({partialGraph:{edges:[i].concat(V(o))},schedule:!0})},n.updateEdgeGraphUpdate=function(r){a.refresh({partialGraph:{edges:[r.key]},skipIndexation:!1,schedule:!0})},n.dropEdgeGraphUpdate=function(r){var i=r.key,o=a.edgeGroups.getSiblings(i);a.edgeGroups.unregister(i),a.removeEdge(i);var s=O(o),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;a.addEdge(d)}}catch(c){s.e(c)}finally{s.f()}a.refresh({schedule:!0})},n.clearEdgesGraphUpdate=function(){a.clearEdgeState(),a.clearEdgeIndices(),a.refresh({schedule:!0})},n.clearGraphUpdate=function(){a.clearEdgeState(),a.clearNodeState(),a.clearEdgeIndices(),a.clearNodeIndices(),a.refresh({schedule:!0})},e.on("nodeAdded",n.addNodeGraphUpdate),e.on("nodeDropped",n.dropNodeGraphUpdate),e.on("nodeAttributesUpdated",n.updateNodeGraphUpdate),e.on("eachNodeAttributesUpdated",n.eachNodeAttributesUpdatedGraphUpdate),e.on("edgeAdded",n.addEdgeGraphUpdate),e.on("edgeDropped",n.dropEdgeGraphUpdate),e.on("edgeAttributesUpdated",n.updateEdgeGraphUpdate),e.on("eachEdgeAttributesUpdated",n.eachEdgeAttributesUpdatedGraphUpdate),e.on("edgesCleared",n.clearEdgesGraphUpdate),e.on("cleared",n.clearGraphUpdate)}function Mf(a,n){a.removeListener("nodeAdded",n.addNodeGraphUpdate),a.removeListener("nodeDropped",n.dropNodeGraphUpdate),a.removeListener("nodeAttributesUpdated",n.updateNodeGraphUpdate),a.removeListener("eachNodeAttributesUpdated",n.eachNodeAttributesUpdatedGraphUpdate),a.removeListener("edgeAdded",n.addEdgeGraphUpdate),a.removeListener("edgeDropped",n.dropEdgeGraphUpdate),a.removeListener("edgeAttributesUpdated",n.updateEdgeGraphUpdate),a.removeListener("eachEdgeAttributesUpdated",n.eachEdgeAttributesUpdatedGraphUpdate),a.removeListener("edgesCleared",n.clearEdgesGraphUpdate),a.removeListener("cleared",n.clearGraphUpdate)}var Of={x:.5,y:.5,angle:0,ratio:1},Bf=8,$f=.001;function Wf(a){var n=a.coords,e=a.nodeData,t=a.dimensions,r=a.stagePadding,i=a.zoomToSizeRatioFunction,o=a.itemSizesReference,s=a.fitLabels,l=a.nodeLabelBox,d=Object.keys(n);if(!d.length)return a.extent;for(var c=i(1)||1,h=o==="positions",u=t.width,f=t.height,g=a.extent,m=0;m<Bf;m++){for(var p=Pa(g),v={width:g.x[1]-g.x[0]||1,height:g.y[1]-g.y[0]||1},b=Rt(Of,t,v,r),x=Ys(b,p({x:0,y:0}),u,f),_=Ys(b,p({x:1,y:0}),u,f),y=Math.hypot(_.x-x.x,_.y-x.y)||1,E=1/0,T=-1/0,A=1/0,S=-1/0,k=0,w=d.length;k<w;k++){var R=d[k],C=e[R],L=C.size/c*(h?y:1),P=-L,z=L,N=-L,F=L;if(s){var I=l(C,L);I&&(I.minX<P&&(P=I.minX),I.maxX>z&&(z=I.maxX),I.minY<N&&(N=I.minY),I.maxY>F&&(F=I.maxY))}var M=n[R],H=M.x,U=M.y;E=Math.min(E,H+P/y),T=Math.max(T,H+z/y),A=Math.min(A,U-F/y),S=Math.max(S,U-N/y)}var Y={x:[E,T],y:[A,S]},j=Math.max(Y.x[1]-Y.x[0],Y.y[1]-Y.y[0])||1,K=Math.max(Math.abs(Y.x[0]-g.x[0]),Math.abs(Y.x[1]-g.x[1]),Math.abs(Y.y[0]-g.y[0]),Math.abs(Y.y[1]-g.y[1]));if(g=Y,K/j<$f)break}return g}function Ys(a,n,e,t){var r=dn(a,n);return{x:(1+r.x)*e/2,y:(1-r.y)*t/2}}var Uf=typeof navigator<"u"&&/Mac|iP(hone|ad|od)/.test(navigator.platform),Hf=1500,qf=`.sigma-gesture-hint {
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
}`;function Ks(a){var n,e,t=gn("style");t.textContent=a,document.head.appendChild(t);var r=((n=(e=t.sheet)===null||e===void 0?void 0:e.cssRules.length)!==null&&n!==void 0?n:0)>0;return t.remove(),r}var Vt=null;function jf(){return Vt===null&&(Vt=qf,Ks("@scope {}")&&(Vt=`@scope {
`.concat(Vt,`
}`)),Ks("@layer sigma-gesture-hint {}")&&(Vt=`@layer sigma-gesture-hint {
`.concat(Vt,`
}`))),Vt}var Vf=(function(){function a(n){Q(this,a),D(this,"hideTimeout",null),this.styleElement=gn("style"),this.styleElement.textContent=jf(),n.appendChild(this.styleElement),this.element=gn("div",{opacity:"0"},{class:"sigma-gesture-hint"}),n.appendChild(this.element)}return J(a,[{key:"show",value:function(e,t){var r=this,i=e==="touch"?t.sharedGestureTouchMessage:Uf?t.sharedGestureAppleWheelMessage:t.sharedGestureWheelMessage;i&&(this.element.textContent=i,this.element.style.opacity="1",typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.hideTimeout=window.setTimeout(function(){r.hideTimeout=null,r.element.style.opacity="0"},Hf))}},{key:"kill",value:function(){typeof this.hideTimeout=="number"&&clearTimeout(this.hideTimeout),this.styleElement.remove(),this.element.remove()}}])})(),Xf=(function(){function a(n){Q(this,a),D(this,"readBuffer",null),D(this,"fence",null),D(this,"result",new Uint8Array(4)),D(this,"generation",0),D(this,"readGeneration",0),D(this,"lastEvent",null),D(this,"active",!1),D(this,"dirty",!1),D(this,"rafId",null),D(this,"killed",!1),this.options=n}return J(a,[{key:"pointerMoved",value:function(e){this.lastEvent=e,this.active=!0,!this.options.isRenderPending()&&this.request()}},{key:"pointerLeft",value:function(){this.active=!1,this.dirty=!1}},{key:"frameRendered",value:function(){this.request()}},{key:"invalidate",value:function(){this.generation++}},{key:"request",value:function(){if(!(this.killed||!this.active||!this.lastEvent)){if(this.fence){this.dirty=!0;return}this.startRead()}}},{key:"startRead",value:function(){var e=this.options,t=e.gl,r=e.getFrameBuffer,i=e.getPixelRatio,o=e.getDownSizingRatio;this.readGeneration=this.generation;var s=this.lastEvent,l=Er(t,s.x,s.y,i(),o()),d=ne(l,2),c=d[0],h=d[1];this.readBuffer||(this.readBuffer=t.createBuffer()),t.bindFramebuffer(t.FRAMEBUFFER,r()),t.bindBuffer(t.PIXEL_PACK_BUFFER,this.readBuffer),t.bufferData(t.PIXEL_PACK_BUFFER,4,t.STREAM_READ),t.readPixels(c,h,1,1,t.RGBA,t.UNSIGNED_BYTE,0),t.bindBuffer(t.PIXEL_PACK_BUFFER,null),t.bindFramebuffer(t.FRAMEBUFFER,null),this.fence=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),t.flush(),this.schedulePoll(s)}},{key:"schedulePoll",value:function(e){var t=this;this.rafId=requestAnimationFrame(function(){t.rafId=null,t.poll(e)})}},{key:"poll",value:function(e){var t=this.options,r=t.gl,i=t.onIndex;if(!(this.killed||!this.fence)){var o=r.clientWaitSync(this.fence,0,0);if(o===r.TIMEOUT_EXPIRED){this.schedulePoll(e);return}if(r.deleteSync(this.fence),this.fence=null,o!==r.WAIT_FAILED&&this.readGeneration===this.generation){r.bindBuffer(r.PIXEL_PACK_BUFFER,this.readBuffer),r.getBufferSubData(r.PIXEL_PACK_BUFFER,0,this.result),r.bindBuffer(r.PIXEL_PACK_BUFFER,null);var s=ne(this.result,4),l=s[0],d=s[1],c=s[2],h=s[3];this.active&&i(Sr(l,d,c,h),e)}this.dirty&&(this.dirty=!1,this.active&&this.lastEvent&&!this.options.isRenderPending()&&this.startRead())}}},{key:"reset",value:function(){this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,this.fence=null,this.readBuffer=null,this.dirty=!1}},{key:"kill",value:function(){this.killed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null;var e=this.options.gl;this.fence&&e.deleteSync(this.fence),this.fence=null,this.readBuffer&&e.deleteBuffer(this.readBuffer),this.readBuffer=null}}])})(),Zs=(function(){function a(n,e){Q(this,a),this.key=n,this.size=e}return J(a,null,[{key:"compare",value:function(e,t){return e.size>t.size?-1:e.size<t.size||e.key>t.key?1:-1}}])})(),Ka=(function(){function a(){Q(this,a),D(this,"width",0),D(this,"height",0),D(this,"cellSize",0),D(this,"columns",0),D(this,"rows",0),D(this,"cells",{})}return J(a,[{key:"resizeAndClear",value:function(e,t){this.width=e.width,this.height=e.height,this.cellSize=t,this.columns=Math.ceil(e.width/t),this.rows=Math.ceil(e.height/t),this.cells={}}},{key:"getIndex",value:function(e){var t=Math.floor(e.x/this.cellSize),r=Math.floor(e.y/this.cellSize);return r*this.columns+t}},{key:"add",value:function(e,t,r){var i=new Zs(e,t),o=this.getIndex(r),s=this.cells[o];s||(s=[],this.cells[o]=s),s.push(i)}},{key:"organize",value:function(){for(var e in this.cells){var t=this.cells[e];t.sort(Zs.compare)}}},{key:"getLabelsToDisplay",value:function(e,t,r){var i=this.cellSize*this.cellSize,o=i/e/e,s=o*t/i,l=Math.ceil(s),d=[];if(r)for(var c=Math.max(0,Math.floor(r.x1/this.cellSize)),h=Math.min(this.columns-1,Math.floor(r.x2/this.cellSize)),u=Math.max(0,Math.floor(r.y1/this.cellSize)),f=Math.min(this.rows-1,Math.floor(r.y2/this.cellSize)),g=u;g<=f;g++)for(var m=c;m<=h;m++){var p=g*this.columns+m,v=this.cells[p];if(v)for(var b=0;b<Math.min(l,v.length);b++)d.push(v[b].key)}else for(var x in this.cells)for(var _=this.cells[x],y=0;y<Math.min(l,_.length);y++)d.push(_[y].key);return d}}])})();function Yf(a){var n=a.graph,e=a.hoveredNode,t=a.highlightedNodes,r=a.displayedNodeLabels,i=new Set,o=new Set(t);e&&o.add(e);var s=O(o),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;n.hasNode(d)&&n.forEachEdge(d,function(f){i.add(f)})}}catch(f){s.e(f)}finally{s.f()}var c=O(r),h;try{var u=function(){var g=h.value;if(o.has(g))return 1;n.forEachEdge(g,function(m,p,v,b){var x=v===g?b:v;r.has(x)&&i.add(m)})};for(c.s();!(h=c.n()).done;)u()}catch(f){c.e(f)}finally{c.f()}return Array.from(i)}var Tn=150,En=50,Kf={both:0,node:1,label:2},Zf={over:0,above:1,below:2,auto:3},Qs=12,Qf=3,Jf=(function(){function a(n){Q(this,a),D(this,"labelGrid",new Ka),D(this,"edgeAnchorGrid",new Ka),D(this,"displayedNodeLabels",new Set),D(this,"displayedEdgeLabels",new Set),D(this,"edgeLabelCandidates",[]),D(this,"renderedNodeLabels",new Set),D(this,"labelSizeCache",new Map),D(this,"framePassPoints",new Float32Array(0)),D(this,"labelsDirty",!0),this.internals=n}return J(a,[{key:"resetFrame",value:function(){this.displayedNodeLabels=new Set,this.renderedNodeLabels=new Set,this.labelSizeCache.clear()}},{key:"clearEdgeLabels",value:function(){this.displayedEdgeLabels=new Set}},{key:"resetLabelGrid",value:function(){this.labelGrid=new Ka,this.edgeAnchorGrid=new Ka}},{key:"processWebGLLabels",value:function(e){for(var t,r=this.internals,i=r.labelProgram,o=r.primitives,s=r.nodeDataCache,l=(o==null||(t=o.nodes)===null||t===void 0||(t=t.label)===null||t===void 0||(t=t.font)===null||t===void 0?void 0:t.family)||"sans-serif",d=new Map,c=0,h=e.length;c<h;c++){var u=e[c],f=s[u];if(!(f.visibility==="hidden"||!f.label)){var g=f.labelFont||l,m=d.get(g);m?m.push(f.label):d.set(g,[f.label])}}var p=O(d),v;try{for(p.s();!(v=p.n()).done;){var b=ne(v.value,2),x=b[0],_=b[1],y=Ga(x),E=y.family,T=y.weight,A=y.style,S=i.registerFont(E,T,A);i.ensureGlyphsReady(_,S)}}catch(k){p.e(k)}finally{p.f()}}},{key:"measureNodeLabel",value:function(e){var t,r;if(!e.label)return{width:0,height:0,textHeight:0};var i=this.internals,o=i.labelProgram,s=i.primitives,l=(t=e.labelSize)!==null&&t!==void 0?t:14,d=e.labelFont||(s==null||(r=s.nodes)===null||r===void 0||(r=r.label)===null||r===void 0||(r=r.font)===null||r===void 0?void 0:r.family)||"sans-serif",c="".concat(e.label,"|").concat(l,"|").concat(d);if(this.labelSizeCache.has(c))return this.labelSizeCache.get(c);var h=Ga(d),u=h.family,f=h.weight,g=h.style,m=o.registerFont(u,f,g),p=o.measureLabel(e.label,l,m);return this.labelSizeCache.set(c,p),p}},{key:"nodeLabelBox",value:function(e,t){var r,i,o,s,l;if(e.visibility==="hidden"||e.labelVisibility==="hidden")return null;var d=this.measureNodeLabel(e),c=d.width,h=d.height,u=d.textHeight;if(!c)return null;var f=(r=(i=this.internals.primitives)===null||i===void 0||(i=i.nodes)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:mn,g=t+f,m=e.labelBackgroundColor?(o=e.labelBackgroundPadding)!==null&&o!==void 0?o:Yr:0,p=c/2,v=h/2,b=p+m,x=v+m,_=u/2,y=0,E=0;switch((s=e.labelPosition)!==null&&s!==void 0?s:"right"){case"left":y=-(g+p);break;case"above":E=-(g+_);break;case"below":E=g+_;break;case"over":break;default:y=g+p}var T=(l=e.labelAngle)!==null&&l!==void 0?l:0,A=Tr({x:y,y:E},T),S=A.x,k=A.y,w=Math.abs(Math.cos(T)),R=Math.abs(Math.sin(T)),C=w*b+R*x,L=R*b+w*x;return{minX:S-C,maxX:S+C,minY:k-L,maxY:k+L}}},{key:"computeDisplayedNodeLabels",value:function(){var e=this.internals.getCameraState(),t=this.internals.getDimensions(),r=t.width,i=t.height,o=this.internals.viewportToFramedGraph({x:-Tn,y:-En}),s=this.internals.viewportToFramedGraph({x:r+Tn,y:-En}),l=this.internals.viewportToFramedGraph({x:-Tn,y:i+En}),d=this.internals.viewportToFramedGraph({x:r+Tn,y:i+En}),c=Math.min(o.x,s.x,l.x,d.x),h=Math.max(o.x,s.x,l.x,d.x),u=Math.min(o.y,s.y,l.y,d.y),f=Math.max(o.y,s.y,l.y,d.y),g=Rt({x:.5,y:.5,ratio:1,angle:0},{width:r,height:i},this.internals.getGraphDimensions(),this.internals.getStagePadding()),m=function(I){var M=dn(g,I);return{x:(1+M.x)*r/2,y:(1-M.y)*i/2}},p=m({x:c,y:u}),v=m({x:h,y:u}),b=m({x:c,y:f}),x=m({x:h,y:f}),_={x1:Math.min(p.x,v.x,b.x,x.x),y1:Math.min(p.y,v.y,b.y,x.y),x2:Math.max(p.x,v.x,b.x,x.x),y2:Math.max(p.y,v.y,b.y,x.y)},y=this.internals,E=y.settings,T=y.nodeDataCache,A=y.nodesWithForcedLabels,S=this.labelGrid.getLabelsToDisplay(e.ratio,E.labelDensity,_);Or(S,A);for(var k=0,w=S.length;k<w;k++){var R=S[k],C=T[R];if(!this.displayedNodeLabels.has(R)&&!(C.visibility==="hidden"||C.labelVisibility==="hidden")&&C.label&&!(C.x<c||C.x>h||C.y<u||C.y>f)){var L=this.internals.framedGraphToViewport(C),P=L.x,z=L.y,N=this.internals.scaleSize(C.size);!kt(C)&&N<E.labelRenderedSizeThreshold||P<-Tn-N||P>r+Tn+N||z<-En-N||z>i+En+N||this.displayedNodeLabels.add(R)}}}},{key:"buildFramePassPoints",value:function(){var e=this.internals,t=e.nodeDataCache,r=e.nodeDataTexture;if(!r)return{data:this.framePassPoints,count:0};var i=this.displayedNodeLabels.size*3;this.framePassPoints.length<i&&(this.framePassPoints=new Float32Array(i));var o=this.framePassPoints,s=0,l=O(this.displayedNodeLabels),d;try{for(l.s();!(d=l.n()).done;){var c,h,u=d.value,f=t[u];if(f){var g=r.getIndex(u);g<0||(o[s*3]=g,o[s*3+1]=(c=vn[f.labelPosition||pt.labelPosition])!==null&&c!==void 0?c:0,o[s*3+2]=(h=f.labelAngle)!==null&&h!==void 0?h:0,s++)}}}catch(m){l.e(m)}finally{l.f()}return{data:o,count:s}}},{key:"renderWebGLLabels",value:function(e,t){var r=this.internals,i=r.nodeDataCache,o=r.labelProgram,s=r.primitives,l=r.nodeDataTexture,d=[],c=O(this.displayedNodeLabels),h;try{for(c.s();!(h=c.n()).done;){var u=h.value;if(!this.renderedNodeLabels.has(u)){var f=i[u];t&&f.labelDepth!==t||(this.renderedNodeLabels.add(u),d.push(u))}}}catch(Pe){c.e(Pe)}finally{c.f()}if(d.length!==0){if(this.labelsDirty){for(var g,m,p,v=0,b=0,x=d.length;b<x;b++){var _=i[d[b]];v+=_.label.length}o.reallocate(v);for(var y=14,E=(g=s==null||(m=s.nodes)===null||m===void 0||(m=m.label)===null||m===void 0?void 0:m.margin)!==null&&g!==void 0?g:mn,T=pt.labelPosition,A=(s==null||(p=s.nodes)===null||p===void 0||(p=p.label)===null||p===void 0||(p=p.font)===null||p===void 0?void 0:p.family)||"sans-serif",S=new Map,k=0,w=0,R=d.length;w<R;w++){var C,L,P,z,N=d[w],F=i[N],I=F.labelFont||A,M=S.get(I);if(M===void 0){var H=Ga(I),U=H.family,Y=H.weight,j=H.style;M=o.registerFont(U,Y,j),S.set(I,M)}var K={text:F.label,x:F.x,y:F.y,size:(C=F.labelSize)!==null&&C!==void 0?C:y,color:F.labelColor,nodeSize:F.size,margin:E,position:(L=F.labelPosition)!==null&&L!==void 0?L:T,hidden:!1,forceLabel:kt(F),type:"default",zIndex:(P=F.zIndex)!==null&&P!==void 0?P:0,parentType:"node",parentKey:N,fontKey:M,labelAngle:(z=F.labelAngle)!==null&&z!==void 0?z:0,nodeIndex:l.getIndex(N)},Ze=o.processLabel(N,k,K);k+=Ze}o.invalidateBuffers()}o.render(e)}}},{key:"renderBackdrops",value:function(e,t){var r=this.internals,i=r.backdropProgram,o=r.nodeDataCache,s=r.nodesWithBackdrop,l=r.attachmentManager,d=r.pixelRatio,c=r.nodeDataTexture,h=[],u=O(s),f;try{for(u.s();!(f=u.n()).done;){var g,m=f.value,p=o[m];if(!(!p||p.visibility==="hidden")&&!(t&&p.depth!==t)){var v=(g=c?.getIndex(m))!==null&&g!==void 0?g:-1;v<0||h.push({key:m,nodeIndex:v})}}}catch(Nt){u.e(Nt)}finally{u.f()}if(h.length!==0){i.reallocate(h.length);for(var b=0;b<h.length;b++){var x,_,y,E,T,A,S,k,w=h[b],R=w.key,C=w.nodeIndex,L=o[R],P=this.displayedNodeLabels.has(R),z=P?this.measureNodeLabel(L):{width:0,height:0,textHeight:0},N=z.textHeight,F=z.width,I=z.height,M=0,H=0;if(P&&L.labelAttachment&&l){var U=l.getEntry(R,L.labelAttachment);if(U){var Y=L.labelAttachmentPlacement||"below";if(Y==="below"||Y==="above"){var j=U.height/d;I+=j+It,F=Math.max(F,U.width/d),H=Y==="below"?(j+It)/2:-(j+It)/2}else{var K=U.width/d;F+=K+It,I=Math.max(I,U.height/d),M=Y==="right"?(K+It)/2:-(K+It)/2}}}var Ze=L.backdropColor?Dt(L.backdropColor):[255,255,255,255],Pe=L.backdropShadowColor?Dt(L.backdropShadowColor):[0,0,0,128],dt=Ze.map(function(Nt){return Nt/255}),Kt=Pe.map(function(Nt){return Nt/255}),Sn=(x=L.backdropShadowBlur)!==null&&x!==void 0?x:12,An=(_=L.backdropPadding)!==null&&_!==void 0?_:6,wn=L.backdropBorderColor?Dt(L.backdropBorderColor):[0,0,0,0],xl=wn.map(function(Nt){return Nt/255}),_l=(y=L.backdropBorderWidth)!==null&&y!==void 0?y:0,Tl=(E=L.backdropCornerRadius)!==null&&E!==void 0?E:0,gi=(T=L.backdropLabelPadding)!==null&&T!==void 0?T:-1,El=gi<0?An:gi,Sl=(A=Kf[(S=L.backdropArea)!==null&&S!==void 0?S:"both"])!==null&&A!==void 0?A:0,Al={key:R,nodeIndex:C,label:L.label,labelWidth:F,labelHeight:I,textHeight:N,type:"default",position:L.labelPosition||pt.labelPosition,labelAngle:(k=L.labelAngle)!==null&&k!==void 0?k:0,backdropColor:dt,backdropShadowColor:Kt,backdropShadowBlur:Sn,backdropPadding:An,backdropBorderColor:xl,backdropBorderWidth:_l,backdropCornerRadius:Tl,backdropLabelPadding:El,backdropArea:Sl,labelBoxOffset:[M,H]};i.processBackdrop(b,Al)}i.invalidateBuffers(),i.render(e)}}},{key:"renderLabelBackgrounds",value:function(e,t){var r=this.internals,i=r.labelBackgroundProgram,o=r.nodeDataCache,s=r.nodeDataTexture,l=De.nodeLabel.writesPickingThisFrame(this.internals),d=[],c=O(this.displayedNodeLabels),h;try{for(c.s();!(h=c.n()).done;){var u=h.value,f=o[u];!f||f.visibility==="hidden"||t&&f.labelDepth!==t||!l&&!f.labelBackgroundColor||d.push(u)}}catch(C){c.e(C)}finally{c.f()}if(d.length!==0){i.reallocate(d.length);for(var g=0;g<d.length;g++){var m,p,v,b,x=d[g],_=o[x],y=(m=s?.getIndex(x))!==null&&m!==void 0?m:-1;if(!(y<0)){var E=this.measureNodeLabel(_),T=E.width,A=E.height,S=E.textHeight,k=Xt(this.internals.pickingState,"nodeLabel",x)||Xt(this.internals.pickingState,"node",x),w=_.labelBackgroundColor?Xe(_.labelBackgroundColor):Xe("transparent"),R={nodeIndex:y,id:cn(k),color:w,labelWidth:T,labelHeight:A,textHeight:S,positionMode:(p=vn[_.labelPosition||pt.labelPosition])!==null&&p!==void 0?p:0,labelAngle:(v=_.labelAngle)!==null&&v!==void 0?v:0,padding:(b=_.labelBackgroundPadding)!==null&&b!==void 0?b:Yr};i.processLabelBackground(g,R)}}i.invalidateBuffers(),i.render(e)}}},{key:"cacheAttachments",value:function(e){var t=this.internals,r=t.attachmentManager,i=t.pixelRatio,o=t.nodeDataCache,s=t.nodesWithBackdrop,l=t.graph;if(r){var d=O(s),c;try{for(d.s();!(c=d.n()).done;){var h=c.value;if(this.displayedNodeLabels.has(h)){var u=o[h];if(!(!u||u.visibility==="hidden")&&!(e&&u.depth!==e)&&u.labelAttachment){var f=l.getNodeAttributes(h),g=this.measureNodeLabel(u),m=g.width,p=g.height,v={node:h,attributes:f,pixelRatio:i,labelWidth:m,labelHeight:p};r.renderAttachment(h,u.labelAttachment,v)}}}}catch(b){d.e(b)}finally{d.f()}r.regenerateAtlas()}}},{key:"renderAttachments",value:function(e,t){var r=this.internals,i=r.attachmentManager,o=r.attachmentProgram,s=r.nodeDataCache,l=r.nodesWithBackdrop,d=r.pixelRatio,c=r.nodeDataTexture;if(!(!i||!o)){var h=0;o.reallocateAttachments(l.size);var u=O(l),f;try{for(u.s();!(f=u.n()).done;){var g,m,p,v,b=f.value;if(this.displayedNodeLabels.has(b)){var x=s[b];if(!(!x||x.visibility==="hidden")&&!(t&&x.labelDepth!==t)&&x.labelAttachment){var _=i.getEntry(b,x.labelAttachment);if(_){var y=(g=c?.getIndex(b))!==null&&g!==void 0?g:-1;if(!(y<0)){var E=this.measureNodeLabel(x),T=E.width,A=E.height,S=E.textHeight,k=(m=vs[x.labelAttachmentPlacement||"below"])!==null&&m!==void 0?m:0;o.processAttachment(h,{nodeIndex:y,atlasX:_.x,atlasY:_.y,atlasW:_.width,atlasH:_.height,attachWidth:_.width/d,attachHeight:_.height/d,positionMode:(p=vn[x.labelPosition||pt.labelPosition])!==null&&p!==void 0?p:0,attachmentPlacement:k,labelWidth:T,labelHeight:A,textHeight:S,labelAngle:(v=x.labelAngle)!==null&&v!==void 0?v:0}),h++}}}}}}catch(w){u.e(w)}finally{u.f()}h!==0&&(o.reallocateAttachments(h),i.bindTexture(Yn),o.invalidateBuffers(),o.render(e))}}},{key:"computeDisplayedEdgeLabels",value:function(){var e=this.internals,t=e.graph,r=e.stateManager,i=e.settings,o=e.edgesWithForcedLabels,s=r.getHighlightedNodes(),l=i.edgeLabelAnchors==="allNodes"?new Set(this.edgeAnchorGrid.getLabelsToDisplay(this.internals.getCameraState().ratio,i.labelDensity)):this.displayedNodeLabels,d=r.hovered,c=Yf({graph:t,hoveredNode:d?.kind==="node"?d.key:null,displayedNodeLabels:l,highlightedNodes:s});Or(c,o),this.edgeLabelCandidates=c,this.displayedEdgeLabels=new Set}},{key:"filterEdgeLabelsForDepth",value:function(e){for(var t=this.internals,r=t.graph,i=t.nodeDataCache,o=t.edgeDataCache,s=[],l=new Set,d=0,c=this.edgeLabelCandidates.length;d<c;d++){var h=this.edgeLabelCandidates[d];if(!l.has(h)){l.add(h);var u=r.extremities(h),f=i[u[0]],g=i[u[1]],m=o[h];!m||!f||!g||m.visibility==="hidden"||m.labelVisibility==="hidden"||f.visibility==="hidden"||g.visibility==="hidden"||e&&m.labelDepth!==e||m.label&&s.push(h)}}return s}},{key:"renderEdgeLabels",value:function(e,t){var r=this.internals,i=r.graph,o=r.nodeDataCache,s=r.edgeDataCache,l=r.primitives,d=r.edgeLabelProgram,c=r.nodeDataTexture,h=r.edgeDataTexture;if(d){var u=this.filterEdgeLabelsForDepth(t),f=O(u),g;try{for(f.s();!(g=f.n()).done;){var m=g.value;this.displayedEdgeLabels.add(m)}}catch(K){f.e(K)}finally{f.f()}if(u.length!==0){if(this.labelsDirty){var p,v,b=0,x=O(u),_;try{for(x.s();!(_=x.n()).done;){var y=_.value;b+=s[y].label.length}}catch(K){x.e(K)}finally{x.f()}d.reallocate(b);var E=(p=l==null||(v=l.edges)===null||v===void 0||(v=v.label)===null||v===void 0?void 0:v.margin)!==null&&p!==void 0?p:5,T="over",A=0,S=O(u),k;try{for(S.s();!(k=S.n()).done;){var w,R,C=k.value,L=i.extremities(C),P=L[0],z=L[1],N=o[P],F=o[z],I=s[C],M=c.getIndex(P),H=c.getIndex(z),U=h.getIndex(C),Y={text:I.label,x:(N.x+F.x)/2,y:(N.y+F.y)/2,size:Qs,color:I.labelColor,nodeSize:0,nodeIndex:-1,margin:E,position:(w=I.labelPosition)!==null&&w!==void 0?w:T,hidden:!1,forceLabel:kt(I),type:"default",zIndex:(R=I.zIndex)!==null&&R!==void 0?R:0,parentType:"edge",parentKey:C,fontKey:"",labelAngle:0,sourceX:N.x,sourceY:N.y,targetX:F.x,targetY:F.y,sourceSize:N.size,targetSize:F.size,sourceShape:N.shape||"circle",targetShape:F.shape||"circle",edgeSize:I.size,offset:0,edgeAttributes:I,sourceNodeIndex:M,targetNodeIndex:H,edgeIndex:U},j=d.processEdgeLabel(C,A,Y);A+=j}}catch(K){S.e(K)}finally{S.f()}d.invalidateBuffers()}d.render(e)}}}},{key:"renderEdgeLabelBackgrounds",value:function(e,t){var r,i,o=this.internals,s=o.edgeLabelBackgroundProgram,l=o.edgeLabelProgram,d=o.edgeDataCache,c=o.primitives,h=o.edgeDataTexture;if(!(!h||!l||!s)){var u=De.edgeLabel.writesPickingThisFrame(this.internals),f=(r=c==null||(i=c.edges)===null||i===void 0||(i=i.label)===null||i===void 0?void 0:i.margin)!==null&&r!==void 0?r:5,g="over",m=this.filterEdgeLabelsForDepth(t),p=[],v=O(m),b;try{for(v.s();!(b=v.n()).done;){var x=b.value;!u&&!d[x].labelBackgroundColor||p.push(x)}}catch(N){v.e(N)}finally{v.f()}if(p.length!==0){s.reallocate(p.length);for(var _=0;_<p.length;_++){var y,E,T,A=p[_],S=d[A],k=S.label,w=l.measureLabelAtlasWidth(k),R=(y=S.labelPosition)!==null&&y!==void 0?y:g,C=typeof R=="string"&&(E=Zf[R])!==null&&E!==void 0?E:0,L=Xt(this.internals.pickingState,"edgeLabel",A)||Xt(this.internals.pickingState,"edge",A),P=S.labelBackgroundColor?Xe(S.labelBackgroundColor):Xe("transparent"),z={edgeIndex:h.getIndex(A),baseFontSize:Qs,totalTextWidth:w,positionMode:C,margin:f,padding:(T=S.labelBackgroundPadding)!==null&&T!==void 0?T:Qf,color:P,id:cn(L),edgeAttributes:S};s.processEdgeLabelBackground(_,A,z)}s.invalidateBuffers(),s.render(e)}}}}])})(),eg=(function(){function a(n,e,t,r){Q(this,a),D(this,"nodeStates",new Map),D(this,"edgeStates",new Map),D(this,"hovered",null),D(this,"dirtyNodes",new Set),D(this,"dirtyEdges",new Set),D(this,"graphStateChanged",!1),D(this,"graphStateFlagsDirty",!1),this.scheduleRefresh=n,this.customNodeStateDefaults=e,this.customEdgeStateDefaults=t,this.customGraphStateDefaults=r,this.graphState=Pr(r)}return J(a,[{key:"getNodeState",value:function(e){e=""+e;var t=this.nodeStates.get(e);return t||(t=$o(this.customNodeStateDefaults),this.nodeStates.set(e,t)),t}},{key:"getEdgeState",value:function(e){e=""+e;var t=this.edgeStates.get(e);return t||(t=Wo(this.customEdgeStateDefaults),this.edgeStates.set(e,t)),t}},{key:"getGraphState",value:function(){return this.flushGraphStateFlags(),this.graphState}},{key:"getHighlightedNodes",value:function(){var e=new Set,t=O(this.nodeStates),r;try{for(t.s();!(r=t.n()).done;){var i=ne(r.value,2),o=i[0],s=i[1];s.isHighlighted&&e.add(o)}}catch(l){t.e(l)}finally{t.f()}return e}},{key:"setNodeState",value:function(e,t){e=""+e;var r=this.getNodeState(e);if(fn(r,t)){var i=B(B({},r),t);this.nodeStates.set(e,i),this.dirtyNodes.add(e),this.updateHoveredNodeTracking(e,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setEdgeState",value:function(e,t){e=""+e;var r=this.getEdgeState(e);if(fn(r,t)){var i=B(B({},r),t);this.edgeStates.set(e,i),this.dirtyEdges.add(e),this.updateHoveredEdgeTracking(e,r,i),this.graphStateFlagsDirty=!0,this.scheduleRefresh()}}},{key:"setGraphState",value:function(e){if(fn(this.graphState,e)){var t=B(B({},this.graphState),e);t.isIdle=!t.isPanning&&!t.isZooming&&!t.isDragging,this.graphState=t,this.graphStateChanged=!0,this.scheduleRefresh()}}},{key:"setNodesState",value:function(e,t){var r=!1,i=O(e),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getNodeState(s);if(fn(l,t)){var d=B(B({},l),t);this.nodeStates.set(s,d),this.dirtyNodes.add(s),this.updateHoveredNodeTracking(s,l,d),r=!0}}}catch(c){i.e(c)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"setEdgesState",value:function(e,t){var r=!1,i=O(e),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;s=""+s;var l=this.getEdgeState(s);if(fn(l,t)){var d=B(B({},l),t);this.edgeStates.set(s,d),this.dirtyEdges.add(s),this.updateHoveredEdgeTracking(s,l,d),r=!0}}}catch(c){i.e(c)}finally{i.f()}r&&(this.graphStateFlagsDirty=!0,this.scheduleRefresh())}},{key:"removeNode",value:function(e){this.nodeStates.delete(e),this.dirtyNodes.delete(e),this.clearHoveredFor("node",e)}},{key:"removeEdge",value:function(e){this.edgeStates.delete(e),this.dirtyEdges.delete(e),this.clearHoveredFor("edge",e)}},{key:"pruneNodes",value:function(e){var t=O(this.nodeStates.keys()),r;try{for(t.s();!(r=t.n()).done;){var i=r.value;e(i)||this.removeNode(i)}}catch(o){t.e(o)}finally{t.f()}}},{key:"pruneEdges",value:function(e){var t=O(this.edgeStates.keys()),r;try{for(t.s();!(r=t.n()).done;){var i=r.value;e(i)||this.removeEdge(i)}}catch(o){t.e(o)}finally{t.f()}}},{key:"clearNodes",value:function(){this.nodeStates.clear(),this.dirtyNodes.clear(),this.clearHoveredForKinds(li("node"))}},{key:"clearEdges",value:function(){this.edgeStates.clear(),this.dirtyEdges.clear(),this.clearHoveredForKinds(li("edge"))}},{key:"resetGraphState",value:function(){this.graphState=Pr(this.customGraphStateDefaults),this.graphStateChanged=!1,this.graphStateFlagsDirty=!1}},{key:"clearDirtyTracking",value:function(){this.dirtyNodes.clear(),this.dirtyEdges.clear(),this.graphStateChanged=!1}},{key:"setHovered",value:function(e){this.hovered=e}},{key:"clearHoveredFor",value:function(e,t){this.hovered&&this.hovered.key===t&&li(e).includes(this.hovered.kind)&&(this.hovered=null)}},{key:"clearHoveredForKinds",value:function(e){this.hovered&&e.includes(this.hovered.kind)&&(this.hovered=null)}},{key:"updateGraphStateFromNodes",value:function(){var e,t=!1,r=!1,i=!1,o=O(this.nodeStates),s;try{for(o.s();!(s=o.n()).done;){var l=ne(s.value,2),d=l[1];if(d.isHovered&&(t=!0),d.isHighlighted&&(r=!0),d.isDragged&&(i=!0),t&&r&&i)break}}catch(h){o.e(h)}finally{o.f()}!t&&((e=this.hovered)===null||e===void 0?void 0:e.kind)==="edge"&&(t=!0);var c=!this.graphState.isPanning&&!this.graphState.isZooming&&!i;(this.graphState.hasHovered!==t||this.graphState.hasHighlighted!==r||this.graphState.isDragging!==i||this.graphState.isIdle!==c)&&(this.graphStateChanged=!0),this.graphState=B(B({},this.graphState),{},{hasHovered:t,hasHighlighted:r,isDragging:i,isIdle:c})}},{key:"updateGraphStateFromEdges",value:function(){var e,t=((e=this.hovered)===null||e===void 0?void 0:e.kind)==="node";if(!t){var r=O(this.edgeStates),i;try{for(r.s();!(i=r.n()).done;){var o=ne(i.value,2),s=o[1];if(s.isHovered){t=!0;break}}}catch(l){r.e(l)}finally{r.f()}}this.graphState.hasHovered!==t&&(this.graphStateChanged=!0),this.graphState=B(B({},this.graphState),{},{hasHovered:t})}},{key:"flushGraphStateFlags",value:function(){this.graphStateFlagsDirty&&(this.updateGraphStateFromNodes(),this.updateGraphStateFromEdges(),this.graphStateFlagsDirty=!1)}},{key:"updateHoveredNodeTracking",value:function(e,t,r){var i;if(t.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="node"&&this.hovered.key!==e){var s=this.hovered.key,l=this.getNodeState(s);this.nodeStates.set(s,B(B({},l),{},{isHovered:!1})),this.dirtyNodes.add(s)}this.hovered={kind:"node",key:e}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="node"&&this.hovered.key===e&&(this.hovered=null)}},{key:"updateHoveredEdgeTracking",value:function(e,t,r){var i;if(t.isHovered!==r.isHovered)if(r.isHovered){var o;if(((o=this.hovered)===null||o===void 0?void 0:o.kind)==="edge"&&this.hovered.key!==e){var s=this.hovered.key,l=this.getEdgeState(s);this.edgeStates.set(s,B(B({},l),{},{isHovered:!1})),this.dirtyEdges.add(s)}this.hovered={kind:"edge",key:e}}else((i=this.hovered)===null||i===void 0?void 0:i.kind)==="edge"&&this.hovered.key===e&&(this.hovered=null)}}])})(),Js=1,el=2,tl=3,nl=4,tg=(function(a){function n(e,t){var r,i,o,s,l,d=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};Q(this,n),l=he(this,n),D(l,"nodeReducer",null),D(l,"edgeReducer",null),D(l,"stageCanvas",null),D(l,"mouseLayer",null),D(l,"gestureHint",null),D(l,"extraElements",{}),D(l,"webGLContext",null),D(l,"pickingFrameBuffer",null),D(l,"pickingTexture",null),D(l,"pickingDepthBuffer",null),D(l,"activeListeners",{}),D(l,"nodeVariableEntries",[]),D(l,"edgeVariableEntries",[]),D(l,"edgePathsByName",new Map),D(l,"nodeProgramIndex",{}),D(l,"edgeProgramIndex",{}),D(l,"edgeTextureIndexCache",{}),D(l,"nodeGraphCoords",{}),D(l,"nodeExtent",{x:[0,1],y:[0,1]}),D(l,"matrix",Ve()),D(l,"invMatrix",Ve()),D(l,"correctionRatio",1),D(l,"frameId",0),D(l,"customBBox",null),D(l,"gpuTimerExt",void 0),D(l,"activeGpuTimerQuery",null),D(l,"pendingGpuTimerQueries",[]),D(l,"normalizationFunction",Pa({x:[0,1],y:[0,1]})),D(l,"graphToViewportRatio",1),D(l,"pickingState",Lf()),D(l,"prevNodeVisibilities",{}),D(l,"width",0),D(l,"height",0),D(l,"autoRescaleFrozen",!1),D(l,"stylesDeclaration",null),D(l,"resolvedStageStyle",{}),D(l,"renderFrame",null),D(l,"contextLost",!1),D(l,"pendingProcess","full"),D(l,"needToRefreshState",!1),D(l,"checkEdgesEventsFrame",null),D(l,"edgeStyleAnalysis",{dependency:"static",xAttribute:null,yAttribute:null}),D(l,"depthLayers",V(wa)),D(l,"customLayerPrograms",new Map),D(l,"nodeShapeSlug",null),D(l,"sdfAtlas",null),D(l,"depthRanges",{nodes:{},edges:{}}),D(l,"nodeBaseDepth",{}),D(l,"edgeBaseDepth",{});var c=d.primitives,h=d.styles,u=d.settings,f=u===void 0?{}:u,g=d.nodeReducer,m=d.edgeReducer,p=d.customNodeState,v=d.customEdgeState,b=d.customGraphState;l.stateManager=new eg(function(){return l.scheduleStateRefresh()},p,v,b);var x=c??qo;l.stylesDeclaration=h?{nodes:(r=h.nodes)!==null&&r!==void 0?r:Ct.nodes,edges:(i=h.edges)!==null&&i!==void 0?i:Ct.edges,stage:h.stage}:Ct,l.nodeReducer=g??null,l.edgeReducer=m??null;var _=Fr(l.stylesDeclaration.nodes);l.nodeReducer&&(_.dependency="graph-state"),l.edgeStyleAnalysis=Fr(l.stylesDeclaration.edges),l.edgeReducer&&(l.edgeStyleAnalysis.dependency="graph-state"),l.stylesDeclaration.stage&&(l.resolvedStageStyle=Mr(l.stylesDeclaration.stage,l.stateManager.graphState));var y=Zo(f);if(Ia(y),y.enableNodeDrag){var E=_.xAttribute,T=_.yAttribute;if((!E||!T)&&!y.dragPositionToAttributes)throw new Error('Sigma: `enableNodeDrag` is true but position attribute names could not be inferred from styles. Either use attribute bindings for x/y in your node styles (e.g. `x: { attribute: "x" }`), or provide a `dragPositionToAttributes` setting.')}if(Ko(e),!(t instanceof HTMLElement))throw new Error("Sigma: container should be an html element.");l.container=t,l.edgeGroups=new Df(e,function(F,I){for(var M=0;M<F.length;M++){var H=l.stateManager.getEdgeState(F[M]);H.parallelIndex=M,H.parallelCount=I}});var A=new Rf(e,l.viewportToGraph.bind(l),l.setNodesState.bind(l),function(F,I){return l.emit(F,I)});if(l.depthLayers=(o=x.depthLayers)!==null&&o!==void 0?o:V(wa),!(h!=null&&h.nodes)&&!Sa.every(function(F){return l.depthLayers.includes(F)}))throw new Error("Sigma: depthLayers must include ".concat(Sa.join(", ")," for the built-in node styles."));if(!(h!=null&&h.edges)&&!Aa.every(function(F){return l.depthLayers.includes(F)}))throw new Error("Sigma: depthLayers must include ".concat(Aa.join(", ")," for the built-in edge styles."));l.itemBuckets={nodes:new ri(l.depthLayers),edges:new ri(l.depthLayers)},l.initWebGLContext(),l.mouseLayer=gn("div",{position:"absolute",touchAction:"none",userSelect:"none"},{class:"sigma-mouse"}),l.container.appendChild(l.mouseLayer),l.resolvedStageStyle.background&&(l.container.style.backgroundColor=l.resolvedStageStyle.background),l.resolvedStageStyle.cursor&&(l.container.style.cursor=l.resolvedStageStyle.cursor);var S=new Ms(l.webGLContext),k=new ii(l.webGLContext,{channels:1}),w=new Os(l.webGLContext),R=new ii(l.webGLContext,{channels:4}),C=l.webGLContext,L=new Xf({gl:C,getFrameBuffer:function(){return l.pickingFrameBuffer},getPixelRatio:function(){return l.internals.pixelRatio},getDownSizingRatio:function(){return l.internals.settings.pickingDownSizingRatio},isRenderPending:function(){return l.renderFrame!==null},onIndex:function(I,M){var H;return ol(l.internals,(H=l.pickingState.lookup[I])!==null&&H!==void 0?H:null,M)}}),P=l.initPrograms(x,y),z=x==null||(s=x.nodes)===null||s===void 0?void 0:s.labelAttachments,N=null;return z&&Object.keys(z).length>0&&(N=new zs(C,z,function(){return l.scheduleRender()})),l.internals=B(B({nodeDataCache:{},edgeDataCache:{},nodesWithForcedLabels:new Set,nodesWithBackdrop:new Set,edgesWithForcedLabels:new Set,settings:y,primitives:x,pixelRatio:Wn(),graph:e,stateManager:l.stateManager,dragManager:A,hoverResolver:L,nodeStyleAnalysis:_,pickingState:l.pickingState},P),{},{attachmentManager:N,nodeDataTexture:S,nodeFrameTexture:k,edgeDataTexture:w,edgeFrameTexture:R,getDimensions:function(){return l.getDimensions()},getGraphDimensions:function(){return l.getGraphDimensions()},getStagePadding:function(){return l.getStagePadding()},getCameraState:function(){return l.camera.getState()},getHitAtPosition:function(I){return l.getHitAtPosition(I)},setNodeState:function(I,M){return l.setNodeState(I,M)},setEdgeState:function(I,M){return l.setEdgeState(I,M)},updateContainerCursor:function(){return l.updateContainerCursor()},scheduleRefresh:function(){return l.scheduleRefresh()},viewportToFramedGraph:function(I){return l.viewportToFramedGraph(I)},viewportToGraph:function(I){return l.viewportToGraph(I)},framedGraphToViewport:function(I){return l.framedGraphToViewport(I)},scaleSize:function(I){return l.scaleSize(I)},emit:function(I,M){return l.emit(I,M)}}),l.labelRenderer=new Jf(l.internals),l.resize(),l.initializeWebGLLabels(),l.camera=new Ws,l.bindCameraHandlers(),l.mouseCaptor=new Ef(l.mouseLayer,l),l.mouseCaptor.setSettings(l.internals.settings),l.touchCaptor=new wf(l.mouseLayer,l),l.touchCaptor.setSettings(l.internals.settings),l.bindEventHandlers(),l.bindGraphHandlers(),l.handleSettingsUpdate(),l.refresh(),l}return fe(n,a),J(n,[{key:"initializeWebGLLabels",value:function(){this.sdfAtlas=new Ut,this.sdfAtlas.registerFont({family:"sans-serif",weight:"normal",style:"normal"})}},{key:"resetWebGLTexture",value:function(){var t=this.webGLContext;if(!this.pickingFrameBuffer)return this;var r=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),i=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);t.bindFramebuffer(t.FRAMEBUFFER,this.pickingFrameBuffer),this.pickingTexture&&t.deleteTexture(this.pickingTexture);var o=t.createTexture();o&&(t.bindTexture(t.TEXTURE_2D,o),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,r,i,0,t.RGBA,t.UNSIGNED_BYTE,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,o,0),this.pickingTexture=o),this.pickingDepthBuffer&&t.deleteRenderbuffer(this.pickingDepthBuffer);var s=t.createRenderbuffer();return s&&(t.bindRenderbuffer(t.RENDERBUFFER,s),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT16,r,i),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,s),this.pickingDepthBuffer=s),t.bindFramebuffer(t.FRAMEBUFFER,null),this}},{key:"bindCameraHandlers",value:function(){var t=this;return this.activeListeners.camera=function(){t.refreshMatrices(),t.labelRenderer.labelsDirty=!0,t.scheduleRender()},this.activeListeners.cameraAnimationStart=function(r){var i=r.from,o=r.to;i.ratio!==o.ratio&&t.stateManager.setGraphState({isZooming:!0})},this.activeListeners.cameraAnimationEnd=function(){t.stateManager.setGraphState({isZooming:!1})},this.camera.on("updated",this.activeListeners.camera),this.camera.on("animationStart",this.activeListeners.cameraAnimationStart),this.camera.on("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"unbindCameraHandlers",value:function(){return this.camera.removeListener("updated",this.activeListeners.camera),this.camera.removeListener("animationStart",this.activeListeners.cameraAnimationStart),this.camera.removeListener("animationEnd",this.activeListeners.cameraAnimationEnd),this}},{key:"getHitAtPosition",value:function(t){var r;if(this.contextLost)return null;var i=this.webGLContext;i.bindFramebuffer(i.FRAMEBUFFER,this.pickingFrameBuffer);var o=Ao(i,this.pickingFrameBuffer,t.x,t.y,this.internals.pixelRatio,this.internals.settings.pickingDownSizingRatio),s=Sr.apply(void 0,V(o));return(r=this.pickingState.lookup[s])!==null&&r!==void 0?r:null}},{key:"bindEventHandlers",value:function(){return Nf(this.internals,this.mouseCaptor,this.touchCaptor,this.activeListeners),this}},{key:"bindGraphHandlers",value:function(){return zf({graph:this.internals.graph,edgeGroups:this.edgeGroups,addNode:this.addNode.bind(this),updateNode:this.updateNode.bind(this),removeNode:this.removeNode.bind(this),addEdge:this.addEdge.bind(this),updateEdge:this.updateEdge.bind(this),removeEdge:this.removeEdge.bind(this),clearEdgeState:this.clearEdgeState.bind(this),clearNodeState:this.clearNodeState.bind(this),clearEdgeIndices:this.clearEdgeIndices.bind(this),clearNodeIndices:this.clearNodeIndices.bind(this),refresh:this.refresh.bind(this)},this.activeListeners),this}},{key:"unbindGraphHandlers",value:function(){Mf(this.internals.graph,this.activeListeners)}},{key:"getNodeShapeId",value:function(t){return this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&t.shape&&t.shape in this.internals.nodeShapeMap?this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[t.shape]]:Vn(t.shape||"circle")}},{key:"processNodes",value:function(){var t=this,r=this.internals.graph,i=this.internals.settings,o=this.getDimensions(),s=i.autoRescale,l=i.autoRescaleContent,d=this.nodeExtent;if(s===!1){var c=o.width,h=o.height;d={x:[-c/2,c/2],y:[-h/2,h/2]}}else(s!=="once"||!this.autoRescaleFrozen)&&(d=this.computeNodeExtent(),l!=="positions"&&!this.customBBox&&(d=Wf({extent:d,coords:this.nodeGraphCoords,nodeData:this.internals.nodeDataCache,dimensions:o,stagePadding:this.getStagePadding(),zoomToSizeRatioFunction:i.zoomToSizeRatioFunction,itemSizesReference:i.itemSizesReference,fitLabels:l==="labels",nodeLabelBox:function(H,U){return t.labelRenderer.nodeLabelBox(H,U)}})),s==="once"&&(this.autoRescaleFrozen=!0));this.nodeExtent=d,this.normalizationFunction=Pa(this.customBBox||this.nodeExtent);var u=new Ws,f=Rt(u.getState(),o,this.getGraphDimensions(),this.getStagePadding());this.labelRenderer.labelGrid.resizeAndClear(o,i.labelGridCellSize),this.labelRenderer.edgeAnchorGrid.resizeAndClear(o,i.labelGridCellSize);var g=i.renderEdgeLabels&&i.edgeLabelAnchors==="allNodes",m=!1;si(this.pickingState,"node");for(var p=r.nodes(),v=0,b=p.length;v<b;v++){var x=p[v],_=this.internals.nodeDataCache[x],y=this.nodeGraphCoords[x];_.x=y.x,_.y=y.y,this.normalizationFunction.applyTo(_),_.visibility!==this.prevNodeVisibilities[x]&&(m=!0),typeof _.label=="string"&&_.visibility!=="hidden"&&_.labelVisibility!=="hidden"&&this.labelRenderer.labelGrid.add(x,_.size,this.framedGraphToViewport(_,{matrix:f})),g&&_.visibility!=="hidden"&&this.labelRenderer.edgeAnchorGrid.add(x,_.size,this.framedGraphToViewport(_,{matrix:f}))}this.labelRenderer.labelGrid.organize(),this.labelRenderer.edgeAnchorGrid.organize(),this.nodeProgram.reallocate(p.length);var E=0;this.depthRanges.nodes={},this.nodeBaseDepth={};var T=this.internals.nodeDataCache,A=O(this.depthLayers),S;try{for(A.s();!(S=A.n()).done;){var k=S.value,w=this.itemBuckets.nodes.getSorted(k,function(M){return T[M].zIndex});if(w.length!==0){this.depthRanges.nodes[k]=[{offset:E,count:w.length}];var R=O(w),C;try{for(R.s();!(C=R.n()).done;){var L=C.value;this.nodeBaseDepth[L]=k,this.nodeProgram.allocateNode(L),Vs(this.pickingState,"node",L),this.addNodeToProgram(L,E++)}}catch(M){R.e(M)}finally{R.f()}}}}catch(M){A.e(M)}finally{A.f()}this.nodeProgram.invalidateBuffers();for(var P=0,z=p.length;P<z;P++)this.prevNodeVisibilities[p[P]]=this.internals.nodeDataCache[p[P]].visibility;this.labelRenderer.processWebGLLabels(p);var N=O(this.customLayerPrograms.values()),F;try{for(N.s();!(F=N.n()).done;){var I=F.value.program;I.cacheData&&I.cacheData()}}catch(M){N.e(M)}finally{N.f()}return m}},{key:"processEdges",value:function(){var t=this.internals.graph,r=t.edges();this.edgeProgram.reallocate(r.length);var i=0;si(this.pickingState,"edge"),this.depthRanges.edges={},this.edgeBaseDepth={};var o=this.internals.edgeDataCache,s=O(this.depthLayers),l;try{for(s.s();!(l=s.n()).done;){var d=l.value,c=this.itemBuckets.edges.getSorted(d,function(g){return o[g].zIndex});if(c.length!==0){this.depthRanges.edges[d]=[{offset:i,count:c.length}];var h=O(c),u;try{for(h.s();!(u=h.n()).done;){var f=u.value;this.edgeBaseDepth[f]=d,Vs(this.pickingState,"edge",f),this.addEdgeToProgram(f,i++)}}catch(g){h.e(g)}finally{h.f()}}}}catch(g){s.e(g)}finally{s.f()}this.edgeProgram.invalidateBuffers()}},{key:"updateNodeDepthRanges",value:function(t,r,i){var o=this.nodeProgramIndex[t];o!==void 0&&($r(this.depthRanges.nodes,r,o),Wr(this.depthRanges.nodes,i,o))}},{key:"updateEdgeDepthRanges",value:function(t,r,i){var o=this.edgeProgramIndex[t];o!==void 0&&($r(this.depthRanges.edges,r,o),Wr(this.depthRanges.edges,i,o))}},{key:"handleSettingsUpdate",value:function(){var t=this,r=this.internals.settings;return this.camera.minRatio=r.minCameraRatio,this.camera.maxRatio=r.maxCameraRatio,this.camera.enabledZooming=r.enableCameraZooming,this.camera.enabledPanning=r.enableCameraPanning,this.camera.enabledRotation=r.enableCameraRotation,r.cameraPanBoundaries?this.camera.constrainState=function(i){return t.cleanCameraState(i,r.cameraPanBoundaries&&ee(r.cameraPanBoundaries)==="object"?r.cameraPanBoundaries:{})}:this.camera.constrainState=null,this.camera.setState(this.camera.getState()),this.mouseLayer.style.touchAction=r.gestureTarget==="graph"?"none":r.gestureTarget==="shared"?"pan-x pan-y":"auto",r.gestureTarget!=="shared"&&this.gestureHint&&(this.gestureHint.kill(),this.gestureHint=null),this.mouseCaptor.setSettings(this.internals.settings),this.touchCaptor.setSettings(this.internals.settings),this}},{key:"cleanCameraState",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=r.tolerance,o=i===void 0?0:i,s=r.boundaries,l=B({},t),d=s||this.nodeExtent,c=ne(d.x,2),h=c[0],u=c[1],f=ne(d.y,2),g=f[0],m=f[1],p=[this.graphToViewport({x:h,y:g},{cameraState:t}),this.graphToViewport({x:u,y:g},{cameraState:t}),this.graphToViewport({x:h,y:m},{cameraState:t}),this.graphToViewport({x:u,y:m},{cameraState:t})],v=1/0,b=-1/0,x=1/0,_=-1/0;p.forEach(function(L){var P=L.x,z=L.y;v=Math.min(v,P),b=Math.max(b,P),x=Math.min(x,z),_=Math.max(_,z)});var y=b-v,E=_-x,T=this.getDimensions(),A=T.width,S=T.height,k=0,w=0;if(y>=A?b<A-o?k=b-(A-o):v>o&&(k=v-o):b>A+o?k=b-(A+o):v<-o&&(k=v+o),E>=S?_<S-o?w=_-(S-o):x>o&&(w=x-o):_>S+o?w=_-(S+o):x<-o&&(w=x+o),k||w){var R=this.viewportToFramedGraph({x:0,y:0},{cameraState:t}),C=this.viewportToFramedGraph({x:k,y:w},{cameraState:t});k=C.x-R.x,w=C.y-R.y,l.x+=k,l.y+=w}return l}},{key:"refreshMatrices",value:function(){var t=this.camera.getState(),r=this.getDimensions(),i=this.getGraphDimensions(),o=this.getStagePadding();this.matrix=Rt(t,r,i,o),this.invMatrix=Rt(t,r,i,o,!0),this.correctionRatio=_o(this.matrix,t,r),this.graphToViewportRatio=this.getGraphToViewportRatio()}},{key:"processData",value:function(){var t;this.emit("beforeProcess"),(t=this.internals.attachmentManager)===null||t===void 0||t.clear();var r=B({},this.pickingState.idsByKind),i=this.processNodes();(this.pendingProcess==="full"||i)&&this.processEdges(),Cf(this.pickingState,this.internals),kf(r,this.pickingState.idsByKind)||this.internals.hoverResolver.invalidate(),this.pendingProcess="none",this.emit("afterProcess")}},{key:"render",value:function(){var t=this;if(this.contextLost)return this;this.emit("beforeRender");var r=function(){return t.internals.hoverResolver.frameRendered(),t.emit("afterRender"),t};if(this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null),this.resize(),(this.pendingProcess!=="none"||this.needToRefreshState)&&(this.labelRenderer.labelsDirty=!0),this.pendingProcess!=="none"&&this.processData(),this.needToRefreshState&&this.refreshState(),this.needToRefreshState=!1,this.stateManager.clearDirtyTracking(),this.pendingProcess!=="none"&&this.processData(),this.clear(),this.resetWebGLTexture(),!this.internals.graph.order)return r();var i=this.mouseCaptor,o=this.camera.isAnimating()||i.isMoving||i.draggedEvents||i.currentWheelDirection;if(this.refreshMatrices(),this.frameId++,this.internals.settings.renderEdgeLabels&&!this.internals.edgeLabelProgram){var s=this.createEdgeLabelPrograms(),l=s.labelProgram,d=s.labelBackgroundProgram;this.internals.edgeLabelProgram=l,this.internals.edgeLabelBackgroundProgram=d}var c=this.internals.settings.DEBUG_logRenderStats?this.getDebugPrograms():null;c&&c.forEach(function(K){return K.resetDebugStats()}),this.internals.settings.DEBUG_gpuTimerQueries&&this.beginGpuTimerQuery(),this.internals.nodeFrameTexture.ensureCapacity(this.internals.nodeDataTexture.getCapacity()),this.internals.edgeFrameTexture.ensureCapacity(this.internals.edgeDataTexture.getCapacity());var h=this.getRenderParams(),u=De.edge.writesPickingThisFrame(this.internals)?h:B(B({},h),{},{pickingFrameBuffer:null});this.labelRenderer.resetFrame();var f=this.webGLContext,g=Math.ceil(this.width*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio),m=Math.ceil(this.height*this.internals.pixelRatio/this.internals.settings.pickingDownSizingRatio);if(f.bindFramebuffer(f.FRAMEBUFFER,this.pickingFrameBuffer),f.viewport(0,0,g,m),f.clear(f.COLOR_BUFFER_BIT|f.DEPTH_BUFFER_BIT),f.bindFramebuffer(f.FRAMEBUFFER,null),f.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),f.clear(f.COLOR_BUFFER_BIT|f.DEPTH_BUFFER_BIT),this.internals.nodeDataTexture.upload(),this.internals.edgeDataTexture.upload(),this.nodeProgram.uploadLayerTexture(),this.edgeProgram.uploadAttributeTexture(),this.emit("afterTexturesUpload"),this.internals.nodeDataTexture.bind(tl),this.internals.edgeDataTexture.bind(nl),this.edgeFramePass.run(h,this.internals.edgeFrameTexture,this.internals.edgeDataTexture.getHighWaterMark(),this.edgeProgram.getAttributeTexture(),this.nodeProgram.getAttributeTexture()),this.internals.edgeFrameTexture.bind(Js),this.internals.settings.renderLabels){this.labelRenderer.computeDisplayedNodeLabels();var p=this.labelRenderer.buildFramePassPoints(),v=p.data,b=p.count;this.nodeFramePass.run(v,b,this.internals.nodeFrameTexture,h,this.nodeProgram.getAttributeTexture()),this.internals.nodeFrameTexture.bind(el)}this.internals.settings.renderEdgeLabels&&this.labelRenderer.computeDisplayedEdgeLabels();var x=O(this.customLayerPrograms.values()),_;try{for(x.s();!(_=x.n()).done;){var y=_.value.program;y.preRender&&y.preRender(h)}}catch(K){x.e(K)}finally{x.f()}f.bindFramebuffer(f.FRAMEBUFFER,null),f.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio),f.blendFunc(f.ONE,f.ONE_MINUS_SRC_ALPHA);var E=!this.internals.settings.hideLabelsOnMove||!o,T=O(this.depthLayers),A;try{for(T.s();!(A=T.n()).done;){var S=A.value,k=O(this.customLayerPrograms.values()),w;try{for(k.s();!(w=k.n()).done;){var R=w.value;R.depth===S&&R.program.render(h)}}catch(K){k.e(K)}finally{k.f()}var C=this.depthRanges.edges[S];if(C&&(!this.internals.settings.hideEdgesOnMove||!o)){var L=O(C),P;try{for(L.s();!(P=L.n()).done;){var z=P.value,N=z.offset,F=z.count;F>0&&this.edgeProgram.render(u,N,F)}}catch(K){L.e(K)}finally{L.f()}}this.internals.settings.renderEdgeLabels&&E&&(this.labelRenderer.renderEdgeLabelBackgrounds(De.edgeLabel.writesPickingThisFrame(this.internals)?h:B(B({},h),{},{pickingFrameBuffer:null}),S),this.labelRenderer.renderEdgeLabels(h,S)),this.labelRenderer.cacheAttachments(S),this.labelRenderer.renderBackdrops(B(B({},h),{},{pickingFrameBuffer:null}),S);var I=this.depthRanges.nodes[S];if(I){var M=O(I),H;try{for(M.s();!(H=M.n()).done;){var U=H.value,Y=U.offset,j=U.count;j>0&&this.nodeProgram.render(h,Y,j)}}catch(K){M.e(K)}finally{M.f()}}E&&(this.labelRenderer.renderAttachments(B(B({},h),{},{pickingFrameBuffer:null}),S),this.labelRenderer.renderLabelBackgrounds(De.nodeLabel.writesPickingThisFrame(this.internals)?h:B(B({},h),{},{pickingFrameBuffer:null}),S),this.internals.settings.renderLabels&&this.labelRenderer.renderWebGLLabels(h,S))}}catch(K){T.e(K)}finally{T.f()}return this.labelRenderer.labelsDirty=!1,this.internals.settings.DEBUG_displayPickingLayer&&(f.bindFramebuffer(f.READ_FRAMEBUFFER,this.pickingFrameBuffer),f.bindFramebuffer(f.DRAW_FRAMEBUFFER,null),f.blitFramebuffer(0,0,g,m,0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio,f.COLOR_BUFFER_BIT,f.NEAREST)),this.internals.settings.DEBUG_gpuTimerQueries&&this.endGpuTimerQuery(),this.pollGpuTimerQueries(),c&&this.logRenderStats(c),r()}},{key:"getDebugPrograms",value:function(){return[this.nodeProgram,this.edgeProgram,this.internals.labelProgram,this.internals.edgeLabelProgram,this.internals.edgeLabelBackgroundProgram,this.internals.backdropProgram,this.internals.labelBackgroundProgram,this.internals.attachmentProgram].filter(function(t){return t!==null})}},{key:"logRenderStats",value:function(t){var r={},i=O(t),o;try{for(i.s();!(o=i.n()).done;){var s=o.value;r[s.constructor.name]=B({},s.debugStats)}}catch(l){i.e(l)}finally{i.f()}console.log("[sigma] DEBUG_logRenderStats: frame #".concat(this.frameId)),console.table(r)}},{key:"getGpuTimerExtension",value:function(){return this.gpuTimerExt===void 0&&(this.gpuTimerExt=this.webGLContext.getExtension("EXT_disjoint_timer_query_webgl2"),this.gpuTimerExt||console.warn("Sigma: DEBUG_gpuTimerQueries is enabled, but this browser/driver doesn't support EXT_disjoint_timer_query_webgl2.")),this.gpuTimerExt}},{key:"beginGpuTimerQuery",value:function(){var t=this.getGpuTimerExtension();if(t){var r=this.webGLContext,i=r.createQuery();i&&(r.beginQuery(t.TIME_ELAPSED_EXT,i),this.activeGpuTimerQuery=i)}}},{key:"endGpuTimerQuery",value:function(){!this.gpuTimerExt||!this.activeGpuTimerQuery||(this.webGLContext.endQuery(this.gpuTimerExt.TIME_ELAPSED_EXT),this.pendingGpuTimerQueries.push({query:this.activeGpuTimerQuery,frameId:this.frameId}),this.activeGpuTimerQuery=null)}},{key:"pollGpuTimerQueries",value:function(){if(this.pendingGpuTimerQueries.length!==0){var t=this.webGLContext,r=this.gpuTimerExt;if(!r){this.pendingGpuTimerQueries.forEach(function(h){var u=h.query;return t.deleteQuery(u)}),this.pendingGpuTimerQueries=[];return}var i=t.getParameter(r.GPU_DISJOINT_EXT),o=[],s=O(this.pendingGpuTimerQueries),l;try{for(s.s();!(l=s.n()).done;){var d=l.value;if(!t.getQueryParameter(d.query,t.QUERY_RESULT_AVAILABLE)){o.push(d);continue}if(!i){var c=t.getQueryParameter(d.query,t.QUERY_RESULT);console.log("[sigma] DEBUG_gpuTimerQueries: frame #".concat(d.frameId," GPU time = ").concat((c/1e6).toFixed(2),"ms"))}t.deleteQuery(d.query)}}catch(h){s.e(h)}finally{s.f()}this.pendingGpuTimerQueries=o}}},{key:"postEvaluateNode",value:function(t,r,i){var o=t;o.x===void 0&&(o.x=r.x),o.y===void 0&&(o.y=r.y),t.highlighted=i.isHighlighted;for(var s=0,l=this.nodeVariableEntries.length;s<l;s++){var d,c,h=ne(this.nodeVariableEntries[s],2),u=h[0],f=h[1];o[u]=(d=(c=o[u])!==null&&c!==void 0?c:r[u])!==null&&d!==void 0?d:f.default}}},{key:"addNode",value:function(t){var r=this.internals.graph.getNodeAttributes(t),i=this.stateManager.getNodeState(t),o=this.internals.nodeDataCache[t]||{};if(Nr(this.stylesDeclaration.nodes,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateNode(o,r,i),this.nodeReducer){var s=this.nodeReducer(t,o,r,i,this.stateManager.graphState,this.internals.graph);o=B(B({},o),s)}if(typeof o.x!="number"||typeof o.y!="number")throw new Error('Sigma: could not find a valid position (x, y) for node "'.concat(t,'". ')+"Provide coordinates via node attributes, styles, or a nodeReducer.");this.internals.nodeShapeMap?(!o.shape||!(o.shape in this.internals.nodeShapeMap))&&(o.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(o.shape=this.nodeShapeSlug),this.internals.nodeDataCache[t]=o,this.nodeGraphCoords[t]={x:o.x,y:o.y},Wt(this.internals.nodesWithForcedLabels,t,kt(o)),Wt(this.internals.nodesWithBackdrop,t,Br(o)),this.itemBuckets.nodes.set(t,o.depth)}},{key:"updateNode",value:function(t){this.addNode(t);var r=this.internals.nodeDataCache[t];this.normalizationFunction.applyTo(r)}},{key:"removeNode",value:function(t){this.itemBuckets.nodes.remove(t),delete this.internals.nodeDataCache[t],delete this.nodeGraphCoords[t],delete this.nodeProgramIndex[t],this.internals.dragManager.removeNode(t),this.stateManager.removeNode(t),this.internals.nodesWithForcedLabels.delete(t),this.internals.nodesWithBackdrop.delete(t)}},{key:"postEvaluateEdge",value:function(t,r){for(var i=t,o=0,s=this.edgeVariableEntries.length;o<s;o++){var l,d,c=ne(this.edgeVariableEntries[o],2),h=c[0],u=c[1];i[h]=(l=(d=i[h])!==null&&d!==void 0?d:r[h])!==null&&l!==void 0?l:u.default}}},{key:"applyEdgeSpread",value:function(t,r,i){var o;if(!(i.parallelCount<=1)){var s=this.internals.graph.source(t),l=this.internals.graph.target(t),d=s===l,c=d?r.selfLoopPath||r.path:r.parallelPath||r.path,h=c?this.edgePathsByName.get(c):void 0;if(h!=null&&h.spread){var u=(o=r.parallelSpread)!==null&&o!==void 0?o:.25,f=h.spread.compute(i.parallelIndex,i.parallelCount,u);!d&&this.internals.graph.isDirected(t)&&s>l&&(f=-f),r[h.spread.variable]=f}}}},{key:"addEdge",value:function(t){var r=this.internals.graph.getEdgeAttributes(t),i=this.stateManager.getEdgeState(t),o={};if(zr(this.stylesDeclaration.edges,r,i,this.stateManager.graphState,this.internals.graph,o),this.postEvaluateEdge(o,r),this.edgeReducer){var s=this.edgeReducer(t,o,r,i,this.stateManager.graphState,this.internals.graph);o=B(B({},o),s)}this.applyEdgeSpread(t,o,i),this.internals.edgeDataCache[t]=o,Wt(this.internals.edgesWithForcedLabels,t,kt(o)),this.itemBuckets.edges.set(t,o.depth)}},{key:"updateEdge",value:function(t){this.addEdge(t)}},{key:"removeEdge",value:function(t){this.itemBuckets.edges.remove(t),delete this.internals.edgeDataCache[t],delete this.edgeProgramIndex[t],delete this.edgeTextureIndexCache[t],this.internals.edgeDataTexture.free(t),this.stateManager.removeEdge(t),this.internals.edgesWithForcedLabels.delete(t)}},{key:"clearNodeIndices",value:function(){this.labelRenderer.resetLabelGrid(),this.autoRescaleFrozen||(this.nodeExtent={x:[0,1],y:[0,1]}),this.internals.nodeDataCache={},this.nodeGraphCoords={},this.edgeProgramIndex={},this.internals.nodesWithForcedLabels.clear(),this.internals.nodesWithBackdrop.clear(),this.prevNodeVisibilities={},this.itemBuckets.nodes.clearAll(),this.depthRanges.nodes={},this.nodeBaseDepth={}}},{key:"clearEdgeIndices",value:function(){this.internals.edgeDataCache={},this.edgeProgramIndex={},this.edgeTextureIndexCache={},this.internals.edgesWithForcedLabels.clear(),si(this.pickingState,"edge"),this.itemBuckets.edges.clearAll(),this.depthRanges.edges={},this.edgeBaseDepth={},this.edgeGroups.clear()}},{key:"clearIndices",value:function(){this.clearEdgeIndices(),this.clearNodeIndices()}},{key:"clearNodeState",value:function(){this.labelRenderer.resetFrame(),this.internals.nodesWithBackdrop.clear(),this.internals.dragManager.clear(),this.autoRescaleFrozen=!1,this.stateManager.clearNodes()}},{key:"clearEdgeState",value:function(){this.labelRenderer.clearEdgeLabels(),this.stateManager.clearEdges()}},{key:"clearState",value:function(){this.clearEdgeState(),this.clearNodeState(),this.stateManager.resetGraphState()}},{key:"addNodeToProgram",value:function(t,r){var i,o=this.internals.nodeDataCache[t];this.internals.nodeDataTexture.allocate(t),(i=this.internals.nodeDataTexture).updateNode.apply(i,[t,o.x,o.y,o.size,this.getNodeShapeId(o)].concat(V(ka(o)),[o.color]));var s=this.internals.nodeDataTexture.getIndex(t);this.nodeProgram.process(Xt(this.pickingState,"node",t),r,o,s,t),this.nodeProgramIndex[t]=r}},{key:"addEdgeToProgram",value:function(t,r){var i,o,s=this.internals.edgeDataCache[t],l=this.internals.graph.source(t),d=this.internals.graph.target(t),c=this.internals.edgeDataTexture.allocate(t);this.edgeTextureIndexCache[t]=c;var h=l===d,u=!h&&((i=(o=this.stateManager.getEdgeState(t))===null||o===void 0?void 0:o.parallelCount)!==null&&i!==void 0?i:1)>1,f=this.edgeProgram.resolveEdgeIds(s,h,u),g=f.pathId,m=f.headId,p=f.tailId,v=f.headLengthRatio,b=f.tailLengthRatio;this.internals.edgeDataTexture.updateEdge(t,this.internals.nodeDataTexture.getIndex(l),this.internals.nodeDataTexture.getIndex(d),s.size,v,b,g,m,p),this.edgeProgram.process(Xt(this.pickingState,"edge",t),r,this.internals.nodeDataCache[l],this.internals.nodeDataCache[d],s,c),this.edgeProgramIndex[t]=r}},{key:"getRenderParams",value:function(){return{frameId:this.frameId,matrix:this.matrix,invMatrix:this.invMatrix,width:this.width,height:this.height,pixelRatio:this.internals.pixelRatio,zoomRatio:this.camera.ratio,cameraAngle:this.camera.angle,sizeRatio:1/this.scaleSize(),correctionRatio:this.correctionRatio,downSizingRatio:this.internals.settings.pickingDownSizingRatio,minEdgeThickness:this.internals.settings.minEdgeThickness,antiAliasingFeather:this.internals.settings.antiAliasingFeather,nodePickingPadding:this.internals.settings.nodePickingPadding,edgePickingPadding:this.internals.settings.edgePickingPadding,labelPickingPadding:this.internals.settings.labelPickingPadding,nodeDataTextureUnit:tl,nodeDataTextureWidth:this.internals.nodeDataTexture.getTextureWidth(),nodeFrameTextureUnit:el,nodeFrameTextureWidth:this.internals.nodeFrameTexture.getTextureWidth(),edgeDataTextureUnit:nl,edgeDataTextureWidth:this.internals.edgeDataTexture.getTextureWidth(),edgeFrameTextureUnit:Js,edgeFrameTextureWidth:this.internals.edgeFrameTexture.getTextureWidth(),pickingFrameBuffer:this.pickingFrameBuffer,labelPixelSnapping:this.internals.settings.labelPixelSnapping?1:0}}},{key:"getStagePadding",value:function(){var t=this.internals.settings,r=t.stagePadding,i=t.autoRescale;return i&&r||0}},{key:"getLayerElement",value:function(t){if(t==="mouse")return this.mouseLayer;var r=this.extraElements[t];if(!r)throw new Error('Sigma: layer "'.concat(t,'" does not exist'));return r}},{key:"initWebGLContext",value:function(){var t=this,r=this.createWebGLContext("stage");this.stageCanvas=this.extraElements.stage,this.webGLContext=r,this.stageCanvas.addEventListener("webglcontextlost",function(i){t.webGLContext&&(i.preventDefault(),t.contextLost=!0,t.renderFrame&&(cancelAnimationFrame(t.renderFrame),t.renderFrame=null),t.gpuTimerExt=void 0,t.activeGpuTimerQuery=null,t.pendingGpuTimerQueries=[],t.emit("webglContextLost"))}),this.stageCanvas.addEventListener("webglcontextrestored",function(){requestAnimationFrame(function(){t.webGLContext&&!t.webGLContext.isContextLost()&&t.restoreWebGLContext()})}),this.initPickingFramebuffer()}},{key:"initPickingFramebuffer",value:function(){var t=this.webGLContext,r=t.createFramebuffer();if(!r)throw new Error("Sigma: cannot create picking frame buffer");t.bindFramebuffer(t.FRAMEBUFFER,r);var i=t.createTexture();if(!i)throw new Error("Sigma: cannot create picking texture");t.bindTexture(t.TEXTURE_2D,i),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,i,0);var o=t.createRenderbuffer();if(!o)throw new Error("Sigma: cannot create picking depth buffer");if(t.bindRenderbuffer(t.RENDERBUFFER,o),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT16,1,1),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,o),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw new Error("Sigma: picking framebuffer is not complete");t.bindFramebuffer(t.FRAMEBUFFER,null),this.pickingFrameBuffer=r,this.pickingTexture=i,this.pickingDepthBuffer=o}},{key:"initPrograms",value:function(t,r){var i=this,o=this.webGLContext,s=ks(o,this.pickingFrameBuffer,i,t?.nodes,r.antialiasNodes),l=s.nodeProgram,d=s.labelProgram,c=s.backdropProgram,h=s.labelBackgroundProgram,u=s.attachmentProgram,f=s.framePass,g=s.shapeSlug,m=s.shapeNameToIndex,p=s.shapeGlobalIds,v=s.variables;this.nodeProgram=l,this.nodeFramePass=f,this.nodeVariableEntries=Object.entries(v),g&&(this.nodeShapeSlug=g);var b=Ps(o,this.pickingFrameBuffer,i,t?.edges,r.antialiasEdges,t?.nodes),x=b.edgeProgram,_=b.createLabelPrograms,y=b.framePass,E=b.variables,T=b.paths;return this.createEdgeLabelPrograms=_,this.edgeProgram=x,this.edgeFramePass=y,this.edgeVariableEntries=Object.entries(E),this.edgePathsByName=new Map(T.map(function(A){return[A.name,A]})),{labelProgram:d,edgeLabelProgram:null,edgeLabelBackgroundProgram:null,backdropProgram:c,labelBackgroundProgram:h,attachmentProgram:u,nodeShapeMap:m??null,nodeGlobalShapeIds:p??null}}},{key:"restoreWebGLContext",value:function(){var t,r,i,o,s,l=this.internals;this.initPickingFramebuffer(),(t=l.nodeDataTexture)===null||t===void 0||t.restore(),(r=l.nodeFrameTexture)===null||r===void 0||r.restore(),(i=l.edgeDataTexture)===null||i===void 0||i.restore(),(o=l.edgeFrameTexture)===null||o===void 0||o.restore(),(s=l.attachmentManager)===null||s===void 0||s.restore(),l.hoverResolver.reset(),Object.assign(l,this.initPrograms(l.primitives,l.settings));var d=O(this.customLayerPrograms.values()),c;try{for(d.s();!(c=d.n()).done;){var h=c.value;h.program.kill(),h.program=h.factory(this.webGLContext)}}catch(u){d.e(u)}finally{d.f()}this.contextLost=!1,this.emit("webglContextRestored"),this.refresh()}},{key:"createLayer",value:function(t,r){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(this.extraElements[t])throw new Error('Sigma: a layer named "'.concat(t,'" already exists'));var o=gn(r,{position:"absolute"},{class:"sigma-".concat(t)});return i.style&&Object.assign(o.style,i.style),this.extraElements[t]=o,"beforeLayer"in i&&i.beforeLayer?this.getLayerElement(i.beforeLayer).before(o):"afterLayer"in i&&i.afterLayer?this.getLayerElement(i.afterLayer).after(o):this.container.appendChild(o),o}},{key:"createCanvas",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.createLayer(t,"canvas",r)}},{key:"createWebGLContext",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=this.createCanvas(t,r);r.hidden&&i.remove();var o=i.getContext("webgl2",B({preserveDrawingBuffer:!1,antialias:!1,depth:!0},r));if(!o)throw new Error("Sigma: WebGL 2 is not supported by your browser. Please use a modern browser (Chrome 56+, Firefox 51+, Safari 15+, Edge 79+).");return o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o}},{key:"killLayer",value:function(t){if(t==="stage"||t==="mouse")throw new Error('Sigma: cannot kill built-in layer "'.concat(t,'"'));var r=this.extraElements[t];if(!r)throw new Error("Sigma: cannot kill layer ".concat(t,", which does not exist"));return r.remove(),delete this.extraElements[t],this}},{key:"getWebGLContext",value:function(){if(!this.webGLContext)throw new Error("Sigma: WebGL context is not available");return this.webGLContext}},{key:"getNodeDataTexture",value:function(){if(!this.internals.nodeDataTexture)throw new Error("Sigma: node data texture is not available");return this.internals.nodeDataTexture}},{key:"getNormalizationFunction",value:function(){return this.normalizationFunction}},{key:"addCustomLayerProgram",value:function(t,r,i){var o;if(!this.depthLayers.includes(r))throw new Error('Sigma: cannot add custom layer program at depth "'.concat(r,'", ')+"it must be declared in primitives.depthLayers. Current layers: ".concat(this.depthLayers.join(", ")));(o=this.customLayerPrograms.get(t))===null||o===void 0||o.program.kill();var s=i(this.webGLContext);return this.customLayerPrograms.set(t,{depth:r,factory:i,program:s}),s.cacheData&&s.cacheData(),this.scheduleRender(),this}},{key:"removeCustomLayerProgram",value:function(t){var r=this.customLayerPrograms.get(t);return r&&(r.program.kill(),this.customLayerPrograms.delete(t),this.scheduleRender()),this}},{key:"getCamera",value:function(){return this.camera}},{key:"setCamera",value:function(t){return this.camera.cancelAnimation(),this.unbindCameraHandlers(),this.camera=t,this.bindCameraHandlers(),this.scheduleRender(),this}},{key:"getContainer",value:function(){return this.container}},{key:"getGraph",value:function(){return this.internals.graph}},{key:"setGraph",value:function(t){return t===this.internals.graph?this:(this.stateManager.pruneNodes(function(r){return t.hasNode(r)}),this.stateManager.pruneEdges(function(r){return t.hasEdge(r)}),this.unbindGraphHandlers(),this.checkEdgesEventsFrame!==null&&(cancelAnimationFrame(this.checkEdgesEventsFrame),this.checkEdgesEventsFrame=null),this.internals.graph=t,this.autoRescaleFrozen=!1,this.bindGraphHandlers(),this.refresh(),this)}},{key:"getMouseCaptor",value:function(){return this.mouseCaptor}},{key:"getTouchCaptor",value:function(){return this.touchCaptor}},{key:"getDimensions",value:function(){return{width:this.width,height:this.height}}},{key:"getGraphDimensions",value:function(){var t=this.customBBox||this.nodeExtent;return{width:t.x[1]-t.x[0]||1,height:t.y[1]-t.y[0]||1}}},{key:"getNodeDisplayData",value:function(t){var r=this.internals.nodeDataCache[t];return r?Object.assign({},r):void 0}},{key:"getEdgeDisplayData",value:function(t){var r=this.internals.edgeDataCache[t];return r?Object.assign({},r):void 0}},{key:"getNodeState",value:function(t){return this.stateManager.getNodeState(t)}},{key:"getEdgeState",value:function(t){return this.stateManager.getEdgeState(t)}},{key:"getGraphState",value:function(){return this.stateManager.getGraphState()}},{key:"setNodeState",value:function(t,r){return this.stateManager.setNodeState(t,r),this}},{key:"setEdgeState",value:function(t,r){return this.stateManager.setEdgeState(t,r),this}},{key:"setGraphState",value:function(t){return this.stateManager.setGraphState(t),this}},{key:"_setPanning",value:function(t){this.stateManager.setGraphState({isPanning:t})}},{key:"_setZooming",value:function(t){this.stateManager.setGraphState({isZooming:t})}},{key:"_hasNodeDrag",value:function(){var t=this.internals.dragManager;return!!(t.pendingNode||t.session)}},{key:"_showGestureHint",value:function(t){var r=this.internals.settings;r.gestureTarget==="shared"&&(this.gestureHint=this.gestureHint||new Vf(this.container),this.gestureHint.show(t,r))}},{key:"setNodesState",value:function(t,r){return this.stateManager.setNodesState(t,r),this}},{key:"setEdgesState",value:function(t,r){return this.stateManager.setEdgesState(t,r),this}},{key:"updateContainerCursor",value:function(){var t=this.stateManager.hovered,r=this.resolvedStageStyle.cursor||"";this.container.style.cursor=t&&Pf(this.internals,t)||r}},{key:"refreshStageStyle",value:function(){this.resolvedStageStyle=Mr(this.stylesDeclaration.stage,this.stateManager.graphState),this.resolvedStageStyle.background!==void 0&&(this.container.style.backgroundColor=this.resolvedStageStyle.background),this.updateContainerCursor()}},{key:"getNodeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedNodeLabels)}},{key:"getEdgeDisplayedLabels",value:function(){return new Set(this.labelRenderer.displayedEdgeLabels)}},{key:"getSettings",value:function(){return B({},this.internals.settings)}},{key:"getSetting",value:function(t){return this.internals.settings[t]}},{key:"getStyles",value:function(){return B({},this.stylesDeclaration)}},{key:"getPrimitives",value:function(){return B({},this.internals.primitives)}},{key:"setSetting",value:function(t,r){return this.internals.settings[t]=r,Ia(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"updateSetting",value:function(t,r){return this.setSetting(t,r(this.internals.settings[t])),this}},{key:"setSettings",value:function(t){return this.internals.settings=B(B({},this.internals.settings),t),Ia(this.internals.settings),this.handleSettingsUpdate(),this.scheduleRefresh(),this}},{key:"resize",value:function(t){var r=this.width,i=this.height;if(this.width=this.container.offsetWidth,this.height=this.container.offsetHeight,this.internals.pixelRatio=Wn(),this.width===0)if(this.internals.settings.allowInvalidContainer)this.width=1;else throw new Error("Sigma: Container has no width. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(this.height===0)if(this.internals.settings.allowInvalidContainer)this.height=1;else throw new Error("Sigma: Container has no height. You can set the allowInvalidContainer setting to true to stop seeing this error.");if(!t&&r===this.width&&i===this.height)return this;this.labelRenderer.labelsDirty=!0;for(var o=0,s=[this.mouseLayer].concat(V(Object.values(this.extraElements)));o<s.length;o++){var l=s[o];l.style.width=this.width+"px",l.style.height=this.height+"px"}return this.webGLContext&&(this.stageCanvas.setAttribute("width",this.width*this.internals.pixelRatio+"px"),this.stageCanvas.setAttribute("height",this.height*this.internals.pixelRatio+"px"),this.webGLContext.viewport(0,0,this.width*this.internals.pixelRatio,this.height*this.internals.pixelRatio)),this.emit("resize"),this}},{key:"clear",value:function(){return this.emit("beforeClear"),this.webGLContext.bindFramebuffer(WebGLRenderingContext.FRAMEBUFFER,null),this.webGLContext.clear(WebGLRenderingContext.COLOR_BUFFER_BIT),this.emit("afterClear"),this}},{key:"scheduleStateRefresh",value:function(){this.needToRefreshState=!0,this.scheduleRender()}},{key:"refreshState",value:function(){var t=this,r;this.stateManager.flushGraphStateFlags();var i=this.stateManager.graphStateChanged&&this.internals.nodeStyleAnalysis.dependency==="graph-state",o=this.stateManager.graphStateChanged&&this.edgeStyleAnalysis.dependency==="graph-state",s=!1;if(i)this.internals.graph.forEachNode(function(g){t.refreshNodeState(g)&&(s=!0)});else if(this.internals.nodeStyleAnalysis.dependency!=="static"){var l=O(this.stateManager.dirtyNodes),d;try{for(l.s();!(d=l.n()).done;){var c=d.value;this.refreshNodeState(c)&&(s=!0)}}catch(g){l.e(g)}finally{l.f()}}if(o)this.internals.graph.forEachEdge(function(g){t.refreshEdgeState(g)&&(s=!0)});else if(this.edgeStyleAnalysis.dependency!=="static"){var h=O(this.stateManager.dirtyEdges),u;try{for(h.s();!(u=h.n()).done;){var f=u.value;this.refreshEdgeState(f)&&(s=!0)}}catch(g){h.e(g)}finally{h.f()}}this.stateManager.graphStateChanged&&(r=this.stylesDeclaration)!==null&&r!==void 0&&r.stage&&this.refreshStageStyle(),this.stateManager.clearDirtyTracking(),s&&(this.pendingProcess="full")}},{key:"refreshNodeState",value:function(t){var r=this.internals.nodeDataCache[t];if(!r||this.nodeReducer){var i,o,s,l,d=(i=this.internals.nodeDataCache[t])===null||i===void 0?void 0:i.depth,c=(o=this.internals.nodeDataCache[t])===null||o===void 0?void 0:o.zIndex,h=(s=this.internals.nodeDataCache[t])===null||s===void 0?void 0:s.labelAttachment;this.updateNode(t);var u=this.internals.nodeDataCache[t];this.internals.attachmentManager&&u.labelAttachment!==h&&this.internals.attachmentManager.invalidateNode(t);var f;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&u.shape&&u.shape in this.internals.nodeShapeMap?f=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[u.shape]]:f=Vn(u.shape||"circle"),(l=this.internals.nodeDataTexture).updateNode.apply(l,[t,u.x,u.y,u.size,f].concat(V(ka(u)),[u.color])),d&&u.depth!==d&&this.updateNodeDepthRanges(t,d,u.depth);var g=this.nodeProgramIndex[t];return g!==void 0&&(this.addNodeToProgram(t,g),this.nodeProgram.invalidateBuffers()),c!==void 0&&u.zIndex!==c}var m=this.internals.graph.getNodeAttributes(t),p=this.stateManager.getNodeState(t),v=r.size,b=r.shape,x=r.depth,_=r.zIndex,y=r.labelAttachment,E=r.rotationAlignment,T=r.labelRotationAlignment,A=r.color;Nr(this.stylesDeclaration.nodes,m,p,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateNode(r,m,p);var S=this.nodeGraphCoords[t],k=r.x!==S.x||r.y!==S.y;if(k&&(S.x=r.x,S.y=r.y),this.normalizationFunction.applyTo(r),this.internals.nodeShapeMap?(!r.shape||!(r.shape in this.internals.nodeShapeMap))&&(r.shape=Object.keys(this.internals.nodeShapeMap)[0]):this.nodeShapeSlug&&(r.shape=this.nodeShapeSlug),this.internals.attachmentManager&&r.labelAttachment!==y&&this.internals.attachmentManager.invalidateNode(t),Wt(this.internals.nodesWithForcedLabels,t,kt(r)),Wt(this.internals.nodesWithBackdrop,t,Br(r)),k||r.size!==v||r.shape!==b||r.rotationAlignment!==E||r.labelRotationAlignment!==T||r.color!==A){var w,R;this.internals.nodeShapeMap&&this.internals.nodeGlobalShapeIds&&r.shape&&r.shape in this.internals.nodeShapeMap?R=this.internals.nodeGlobalShapeIds[this.internals.nodeShapeMap[r.shape]]:R=Vn(r.shape||"circle"),(w=this.internals.nodeDataTexture).updateNode.apply(w,[t,r.x,r.y,r.size,R].concat(V(ka(r)),[r.color]))}this.itemBuckets.nodes.set(t,r.depth),r.depth!==x&&this.updateNodeDepthRanges(t,x,r.depth);var C=this.nodeProgramIndex[t];return C!==void 0&&(this.addNodeToProgram(t,C),this.nodeProgram.invalidateBuffers()),r.zIndex!==_}},{key:"refreshEdgeState",value:function(t){var r=this.internals.edgeDataCache[t];if(!r||this.edgeReducer){var i=r?.depth,o=r?.zIndex;this.updateEdge(t);var s=this.internals.edgeDataCache[t];i&&s.depth!==i&&this.updateEdgeDepthRanges(t,i,s.depth);var l=this.edgeProgramIndex[t];return l!==void 0&&(this.addEdgeToProgram(t,l),this.edgeProgram.invalidateBuffers()),o!==void 0&&s.zIndex!==o}var d=this.internals.graph.getEdgeAttributes(t),c=this.stateManager.getEdgeState(t),h=r.depth,u=r.zIndex,f=r.size,g=r.path,m=r.selfLoopPath,p=r.parallelPath,v=r.head,b=r.tail;zr(this.stylesDeclaration.edges,d,c,this.stateManager.graphState,this.internals.graph,r),this.postEvaluateEdge(r,d),this.applyEdgeSpread(t,r,c),Wt(this.internals.edgesWithForcedLabels,t,kt(r)),this.itemBuckets.edges.set(t,r.depth),r.depth!==h&&this.updateEdgeDepthRanges(t,h,r.depth);var x=this.edgeProgramIndex[t];if(x!==void 0){var _=r.size!==f||r.path!==g||r.selfLoopPath!==m||r.parallelPath!==p||r.head!==v||r.tail!==b;if(_)this.addEdgeToProgram(t,x),this.edgeProgram.invalidateBuffers();else{var y=this.internals.graph.source(t),E=this.internals.graph.target(t),T=this.internals.nodeDataCache[y],A=this.internals.nodeDataCache[E],S=this.edgeTextureIndexCache[t];this.edgeProgram.process(Xt(this.pickingState,"edge",t),x,T,A,r,S),this.edgeProgram.invalidateBuffers()}}return r.zIndex!==u}},{key:"refresh",value:function(t){var r=this,i=t?.skipIndexation!==void 0?t?.skipIndexation:!1,o=t?.schedule!==void 0?t.schedule:!1,s=!t||!t.partialGraph;if(s)this.clearEdgeIndices(),this.clearNodeIndices(),this.internals.graph.forEachNode(function(T){return r.addNode(T)}),this.edgeGroups.rebuild(),this.internals.graph.forEachEdge(function(T){return r.addEdge(T)}),this.pendingProcess="full";else{for(var l,d,c=((l=t.partialGraph)===null||l===void 0?void 0:l.nodes)||[],h=0,u=c?.length||0;h<u;h++){var f,g,m=""+c[h],p=(f=this.internals.nodeDataCache[m])===null||f===void 0?void 0:f.labelAttachment;if(this.updateNode(m),this.internals.attachmentManager&&((g=this.internals.nodeDataCache[m])!==null&&g!==void 0&&g.labelAttachment||p)&&this.internals.attachmentManager.invalidateNode(m),i){var v=this.nodeProgramIndex[m];if(v===void 0)throw new Error('Sigma: node "'.concat(m,`" can't be repaint`));this.addNodeToProgram(m,v)}}i&&c.length>0&&(this.nodeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0);for(var b=(t==null||(d=t.partialGraph)===null||d===void 0?void 0:d.edges)||[],x=0,_=b.length;x<_;x++){var y=""+b[x];if(this.updateEdge(y),i){var E=this.edgeProgramIndex[y];if(E===void 0)throw new Error('Sigma: edge "'.concat(y,`" can't be repaint`));this.addEdgeToProgram(y,E)}}i&&b.length>0&&(this.edgeProgram.invalidateBuffers(),this.labelRenderer.labelsDirty=!0),!i&&this.pendingProcess!=="full"&&(this.pendingProcess=b.length>0?"full":"nodes")}return o?this.scheduleRender():this.render(),this}},{key:"scheduleRender",value:function(){var t=this;return this.renderFrame||(this.renderFrame=requestAnimationFrame(function(){t.render()})),this}},{key:"scheduleRefresh",value:function(t){return this.refresh(B(B({},t),{},{schedule:!0}))}},{key:"getViewportZoomedState",value:function(t,r){var i=this.camera.getState(),o=i.ratio,s=i.angle,l=i.x,d=i.y,c=this.internals.settings,h=c.minCameraRatio,u=c.maxCameraRatio;typeof u=="number"&&(r=Math.min(r,u)),typeof h=="number"&&(r=Math.max(r,h));var f=r/o,g={x:this.width/2,y:this.height/2},m=this.viewportToFramedGraph(t),p=this.viewportToFramedGraph(g);return{angle:s,x:(m.x-p.x)*(1-f)+l,y:(m.y-p.y)*(1-f)+d,ratio:r}}},{key:"viewRectangle",value:function(){var t=this.viewportToFramedGraph({x:0,y:0}),r=this.viewportToFramedGraph({x:this.width,y:0}),i=this.viewportToFramedGraph({x:0,y:this.height});return{x1:t.x,y1:t.y,x2:r.x,y2:r.y,height:r.y-i.y}}},{key:"framedGraphToViewport",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?Rt(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding()):this.matrix),s=dn(o,t);return{x:(1+s.x)*this.width/2,y:(1-s.y)*this.height/2}}},{key:"viewportToFramedGraph",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=!!r.cameraState||!!r.viewportDimensions||!!r.graphDimensions||!!r.padding,o=r.matrix||(i?Rt(r.cameraState||this.camera.getState(),r.viewportDimensions||this.getDimensions(),r.graphDimensions||this.getGraphDimensions(),r.padding||this.getStagePadding(),!0):this.invMatrix),s=dn(o,{x:t.x/this.width*2-1,y:1-t.y/this.height*2});return isNaN(s.x)&&(s.x=0),isNaN(s.y)&&(s.y=0),s}},{key:"viewportToGraph",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.normalizationFunction.inverse(this.viewportToFramedGraph(t,r))}},{key:"graphToViewport",value:function(t){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return this.framedGraphToViewport(this.normalizationFunction(t),r)}},{key:"graphToFramedGraph",value:function(t){return this.normalizationFunction(t)}},{key:"framedGraphToGraph",value:function(t){return this.normalizationFunction.inverse(t)}},{key:"getGraphToViewportRatio",value:function(){var t={x:0,y:0},r={x:1,y:1},i=Math.sqrt(Math.pow(t.x-r.x,2)+Math.pow(t.y-r.y,2)),o=this.graphToViewport(t),s=this.graphToViewport(r),l=Math.sqrt(Math.pow(o.x-s.x,2)+Math.pow(o.y-s.y,2));return l/i}},{key:"computeNodeExtent",value:function(){var t=this.nodeGraphCoords,r=Object.keys(t);if(!r.length)return{x:[0,1],y:[0,1]};for(var i=1/0,o=-1/0,s=1/0,l=-1/0,d=0,c=r.length;d<c;d++){var h=t[r[d]],u=h.x,f=h.y;u<i&&(i=u),u>o&&(o=u),f<s&&(s=f),f>l&&(l=f)}return{x:[i,o],y:[s,l]}}},{key:"getBBox",value:function(){return this.nodeExtent}},{key:"getCustomBBox",value:function(){return this.customBBox}},{key:"setCustomBBox",value:function(t){return this.customBBox=t,this.scheduleRender(),this}},{key:"kill",value:function(){var t,r,i,o,s;this.emit("kill"),this.removeAllListeners(),this.camera.cancelAnimation(),this.unbindCameraHandlers(),window.removeEventListener("resize",this.activeListeners.handleResize),this.mouseCaptor.kill(),this.touchCaptor.kill(),this.internals.hoverResolver.kill(),this.unbindGraphHandlers(),this.clearIndices(),this.clearState(),this.internals.nodeDataCache={},this.internals.edgeDataCache={},this.renderFrame&&(cancelAnimationFrame(this.renderFrame),this.renderFrame=null);for(var l=this.container;l.firstChild;)l.removeChild(l.firstChild);this.nodeProgram.kill(),this.nodeFramePass.kill(),this.edgeProgram.kill(),this.edgeFramePass.kill(),this.internals.labelProgram.kill(),(t=this.internals.edgeLabelProgram)===null||t===void 0||t.kill(),(r=this.internals.edgeLabelBackgroundProgram)===null||r===void 0||r.kill(),this.internals.backdropProgram.kill(),this.internals.labelBackgroundProgram.kill(),(i=this.internals.attachmentProgram)===null||i===void 0||i.kill(),(o=this.internals.attachmentManager)===null||o===void 0||o.kill(),this.internals.attachmentProgram=null,this.internals.attachmentManager=null;var d=O(this.customLayerPrograms.values()),c;try{for(d.s();!(c=d.n()).done;){var h=c.value.program;h.kill()}}catch(g){d.e(g)}finally{d.f()}if(this.customLayerPrograms.clear(),this.sdfAtlas&&(this.sdfAtlas=null),this.internals.nodeDataTexture&&(this.internals.nodeDataTexture.kill(),this.internals.nodeDataTexture=null),this.internals.nodeFrameTexture&&(this.internals.nodeFrameTexture.kill(),this.internals.nodeFrameTexture=null),this.internals.edgeDataTexture&&(this.internals.edgeDataTexture.kill(),this.internals.edgeDataTexture=null),this.internals.edgeFrameTexture&&(this.internals.edgeFrameTexture.kill(),this.internals.edgeFrameTexture=null),this.webGLContext){var u;(u=this.webGLContext.getExtension("WEBGL_lose_context"))===null||u===void 0||u.loseContext(),this.webGLContext=null}(s=this.gestureHint)===null||s===void 0||s.kill(),this.gestureHint=null,this.mouseLayer.remove();for(var f in this.extraElements)this.extraElements[f].remove();this.extraElements={}}},{key:"scaleSize",value:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:1,r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:this.camera.ratio;return t/this.internals.settings.zoomToSizeRatioFunction(r)*(this.getSetting("itemSizesReference")==="positions"?r*this.graphToViewportRatio:1)}},{key:"getStageCanvas",value:function(){return this.stageCanvas}},{key:"getMouseLayer",value:function(){return this.mouseLayer}}])})(Ca),sl=tg;var Zp=mt(nn());function ll(a,n){return typeof a=="number"?a:(ee(a)==="object"&&a!==null&&"attribute"in a,n)}function cl(a){var n=a??{},e=n.cornerRadius,t=n.rotation,r=ll(e,0),i=ll(t,0),o=`
`.concat(Ua,`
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
`);return{name:"square",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}function dl(a,n){return typeof a=="number"?a:(ee(a)==="object"&&a!==null&&"attribute"in a,n)}function ul(a){var n=a??{},e=n.cornerRadius,t=n.rotation,r=dl(e,0),i=dl(t,0),o=`
`.concat(Ua,`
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
`);return{name:"diamond",glsl:o,uniforms:[{name:"u_cornerRadius",type:"float",value:r},{name:"u_rotation",type:"float",value:i}],inradiusFactor:Math.SQRT1_2}}var ng={lead:"#2a62d4",own:"#0e9a7c",deal:"#c98a0b",partner:"#a3449a",legal:"#d2402f"},fl={PERSON:"#b07a2a",BANK:"#0b6b55",ORGANIZATION:"#2a4c8f",BOND_ISSUE:"#7d8aa0",REGULATOR:"#9b2f22",GOVERNMENT_AGENCY:"#9b2f22"},Qa=[{kind:"bridge",label:"C\u1EA7u n\u1ED1i",help:"M\u1ED9t quan h\u1EC7 n\u1ED1i hai c\u1EE5m kh\xE1c nhau m\xE0 hai b\xEAn kh\xF4ng c\xF3 \u0111\u1ED1i t\xE1c chung: b\u1ECF n\xF3 \u0111i th\xEC hai b\xEAn c\xE1ch nhau r\u1EA5t xa."},{kind:"interlock",label:"Ng\u01B0\u1EDDi k\u1EBFt n\u1ED1i",help:"M\u1ED9t ng\u01B0\u1EDDi gi\u1EEF gh\u1EBF \u1EDF c\xE1c t\u1ED5 ch\u1EE9c thu\u1ED9c nh\u1EEFng c\u1EE5m v\u1ED1n kh\xF4ng li\xEAn h\u1EC7 v\u1EDBi nhau."},{kind:"multiplex",label:"Nhi\u1EC1u m\u1EB7t",help:"Hai t\u1ED5 ch\u1EE9c g\u1EAFn v\u1EDBi nhau theo nhi\u1EC1u c\xE1ch c\xF9ng l\xFAc: s\u1EDF h\u1EEFu, t\xEDn d\u1EE5ng, h\u1EE3p t\xE1c."},{kind:"cycle",label:"S\u1EDF h\u1EEFu v\xF2ng",help:"A s\u1EDF h\u1EEFu B, B (qua c\xE1c b\xEAn kh\xE1c) l\u1EA1i s\u1EDF h\u1EEFu A."}];function ag(a){let n=(i,o)=>`<a href="${ce(i)}" data-id="${G(i)}">${G(o)}</a>`,e=a.kind==="interlock"?n(a.person.node_id,a.person.name):a.nodes.slice(0,4).map(i=>n(i.node_id,ve(i.name,34))).join(a.kind==="cycle"?" \u2192 ":" \xB7 "),t=a.edges.slice(0,3).map(i=>{let o=i.evidence,s=o?na(o.source_url):"";return`<li><div>${Qe(i,{html:!0,link:n})}</div>${o?`<blockquote class="quote fam-${te(i.predicate)}"><p>${G(ve(o.evidence_text,260))}</p>
      <footer><span>${G(Be(o.publisher))}</span>${s?`<span>${G(Se(s))}</span>`:""}
      <a href="${G(o.source_url)}" target="_blank" rel="noopener">\u0110\u1ECDc b\xE0i g\u1ED1c \u2197</a></footer></blockquote>`:""}</li>`}).join(""),r=a.pair||[a.nodes[0]?.node_id,a.nodes.at(-1)?.node_id];return`<article class="card special-card fade-in"><div class="s-title">${e}</div>
    <ul class="s-reasons">${(a.reasons||[]).slice(0,2).map(i=>`<li>${G(i)}</li>`).join("")}</ul>
    <ol class="steps">${t}</ol>${a.edges.length>3?`<p class="small muted">\u2026 v\xE0 ${a.edges.length-3} quan h\u1EC7 kh\xE1c.</p>`:""}
    ${r[0]&&r[1]?`<a class="btn" style="margin-top:10px" href="#/quan-he?a=${encodeURIComponent(r[0])}&b=${encodeURIComponent(r[1])}&auth=1">Xem m\u1ECDi \u0111\u01B0\u1EDDng gi\u1EEFa hai b\xEAn \u2192</a>`:""}
  </article>`}function hl(a){let n=a.members.filter(t=>!Le(t.entity_type)).slice(0,2).map(t=>t.ticker||ve(t.name,22)),e=a.members.find(t=>Le(t.entity_type));return e&&a.members.indexOf(e)===0?`Quanh ${ve(e.name,30)}`:n.length?`Nh\xF3m ${n.join(" \xB7 ")}`:`C\u1EE5m ${a.community}`}function rg(a){let n=Math.max(...a.map(t=>t.n));return`<div class="bars">${[...a].sort((t,r)=>yt.indexOf(te(t.predicate))-yt.indexOf(te(r.predicate))||r.n-t.n).map((t,r)=>`<div class="bar-row fam-${te(t.predicate)}" title="${G(rt[te(t.predicate)].label)}">
    <span>${G(Ie[t.predicate]?.role||t.predicate)}</span>
    <div class="track"><div class="fill" style="width:${t.n/n*100}%;animation-delay:${r*40}ms"></div></div><span class="val num">${Z(t.n)}</span></div>`).join("")}</div>`}function ig(a){let n=a>>>0||1;return()=>(n=n*1664525+1013904223>>>0)/4294967296}function og(a){let n=new se({type:"directed",multi:!1}),e=[...a.nodes].sort((o,s)=>s.incident_edges-o.incident_edges||o.id.localeCompare(s.id)),t=ig(e.length*7919+17),r=new Set(e.slice(0,14).map(o=>o.id));e.forEach((o,s)=>{let l=t()*Math.PI*2,d=10+Math.sqrt(s)*6;n.addNode(o.id,{x:Math.cos(l)*d,y:Math.sin(l)*d,name:o.name,entityType:o.type,label:ve(o.name,30),showLabel:r.has(o.id),color:fl[o.type]||"#6b7686",shape:o.type==="PERSON"?"circle":Le(o.type)?"diamond":"square",baseSize:3+Math.min(12,Math.sqrt(o.incident_edges)*1.6),size:.1})});for(let o of a.edges)!n.hasNode(o.source)||!n.hasNode(o.target)||o.source===o.target||n.hasEdge(o.source,o.target)||n.addEdgeWithKey(o.uid,o.source,o.target,{predicate:o.predicate,color:ng[te(o.predicate)],size:1,hidden:!0});let i={...ci.default.inferSettings(n),barnesHutOptimize:n.order>200,gravity:1.2,scalingRatio:6,slowDown:3};return ci.default.assign(n,{iterations:260,settings:i}),{graph:n,hub:e[0]?.id}}var ui=class{constructor(n,e){this.container=n,this.status=e,this.renderer=null,this.hovered=null}kill(){cancelAnimationFrame(this.frame),this.renderer?.kill(),this.renderer=null}show(n){this.kill();let{graph:e,hub:t}=og(n);this.graph=e;let r=new sl(e,this.container,{primitives:{nodes:{shapes:[On(),cl(),ul()],layers:[Bn()]}},customNodeState:{isActive:!1},customEdgeState:{isActive:!1},customGraphState:{focusing:!1},styles:{nodes:[Ct.nodes,{color:{attribute:"color"},size:{attribute:"size"},shape:{attribute:"shape"},label:{attribute:"label"},labelColor:"#14243b",labelFont:"Be Vietnam Pro",labelSize:12,backdropColor:"rgba(255,255,255,0.92)",backdropCornerRadius:5,backdropBorderColor:"#bfd2e4",backdropBorderWidth:1},{when:(i,o)=>!i.showLabel&&!o.isHovered&&!o.isActive,then:{labelVisibility:"hidden"}},{when:(i,o,s)=>s.focusing&&!o.isActive,then:{opacity:.15,labelVisibility:"hidden"}},{whenState:"isActive",then:{depth:"topNodes"}}],edges:[Ct.edges,{color:{attribute:"color"},size:{attribute:"size"},opacity:.55},{when:(i,o,s)=>s.focusing&&!o.isActive,then:{opacity:.05}},{whenState:"isActive",then:{opacity:1,size:2,depth:"topEdges"}}]},settings:{renderLabels:!0,itemSizesReference:"screen",labelDensity:.6,labelRenderedSizeThreshold:6,enableEdgeEvents:!1,minCameraRatio:.05,maxCameraRatio:4,stagePadding:40}});this.renderer=r,r.on("enterNode",({node:i,event:o})=>{this.focus(i),this.tip(i,o),we(i)}),r.on("leaveNode",()=>{this.focus(null),Et()}),r.on("clickNode",({node:i})=>{Et(),location.hash=ce(i)}),this.reveal(t)}tip(n,e){let t=this.graph.getNodeAttributes(n),r={};this.graph.forEachEdge(n,(o,s)=>{let l=te(s.predicate);r[l]=(r[l]||0)+1});let i=this.container.getBoundingClientRect();aa(`<b>${G(t.name)}</b><div class="tip-sub">${G(Oe[t.entityType]||"")} \xB7 ${this.graph.degree(n)} quan h\u1EC7 trong c\u1EE5m</div>
      <ul>${Object.entries(r).map(([o,s])=>`<li>${G(rt[o].label)}: ${s}</li>`).join("")}</ul><div class="tip-sub">B\u1EA5m \u0111\u1EC3 m\u1EDF h\u1ED3 s\u01A1</div>`,i.left+(e?.x??0),i.top+(e?.y??0))}focus(n){let e=this.renderer,t=this.graph;if(!e)return;let r=new Set(n?[n,...t.neighbors(n)]:[]);t.forEachNode(i=>e.setNodeState(i,{isActive:r.has(i)})),t.forEachEdge((i,o,s,l)=>e.setEdgeState(i,{isActive:!!(n&&(s===n||l===n))})),e.setGraphState({focusing:!!n}),e.refresh({skipIndexation:!0})}reveal(n){let e=this.graph,t=new Map;if(n){t.set(n,0);let h=[n];for(;h.length;){let u=h.shift();for(let f of e.neighbors(u))t.has(f)||(t.set(f,t.get(u)+1),h.push(f))}}let r=Math.max(1,...t.values());e.forEachNode(h=>{t.has(h)||t.set(h,r+1)});let i=()=>{e.forEachNode((h,u)=>e.setNodeAttribute(h,"size",u.baseSize)),e.forEachEdge(h=>e.setEdgeAttribute(h,"hidden",!1))};if($e()){i(),this.status.textContent=`${e.order} th\u1EF1c th\u1EC3 \xB7 ${e.size} quan h\u1EC7`;return}let o=170,s=320,l=(r+1)*o+s+200,d=performance.now(),c=h=>{let u=h-d;e.forEachNode((f,g)=>{let m=Math.min(1,Math.max(0,(u-t.get(f)*o)/s)),p=1-Math.pow(1-m,3),v=Math.max(.1,g.baseSize*p);v!==g.size&&e.setNodeAttribute(f,"size",v)}),e.forEachEdge((f,g,m,p)=>{let v=u>Math.max(t.get(m),t.get(p))*o+s*.6;g.hidden===v&&e.setEdgeAttribute(f,"hidden",!v)}),u<l?this.frame=requestAnimationFrame(c):(i(),this.status.textContent=`${e.order} th\u1EF1c th\u1EC3 \xB7 ${e.size} quan h\u1EC7 \xB7 k\xE9o \u0111\u1EC3 di chuy\u1EC3n, cu\u1ED9n \u0111\u1EC3 ph\xF3ng to`)};this.status.textContent="\u0110ang d\u1EF1ng\u2026",this.frame=requestAnimationFrame(c)}};async function sg(a,n){let e=le(`<div class="page-network"><div class="container">
    <div class="page-head"><div class="eyebrow">To\xE0n c\u1EA3nh m\u1EA1ng</div><h1>M\u1EA1ng doanh nghi\u1EC7p nh\xECn t\u1EEB tr\xEAn cao</h1>
      <p>C\xE1c lo\u1EA1i quan h\u1EC7, nh\u1EEFng th\u1EF1c th\u1EC3 k\u1EBFt n\u1ED1i nhi\u1EC1u nh\u1EA5t, v\xE0 c\xE1c nh\xF3m m\xE0 \u0111\u1ED3 th\u1ECB t\xE1ch ra. Ch\u1ECDn m\u1ED9t nh\xF3m \u0111\u1EC3 xem b\xEAn trong.</p></div>
    <div id="net-body"><div class="card" style="padding:18px"><div class="skel block"></div></div></div>
  </div></div>`);a.append(e),Tt();let t;try{t=await Te.network()}catch(u){return We(),W("#net-body",e).replaceWith(Qt(u.message,()=>location.reload())),{}}if(We(),!e.isConnected)return{};let r=W("#net-body",e),i={};for(let u of t.predicates)i[te(u.predicate)]=(i[te(u.predicate)]||0)+u.n;r.innerHTML=`<section class="section" style="padding-top:8px"><div class="two-col" style="grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:28px">
      <div><div class="section-head"><div><h2>C\xE1c lo\u1EA1i quan h\u1EC7</h2><p>S\u1ED1 quan h\u1EC7 theo t\u1EEBng lo\u1EA1i, nh\xF3m theo m\xE0u.</p></div></div>${rg(t.predicates)}</div>
      <div><div class="section-head"><div><h2>K\u1EBFt n\u1ED1i nhi\u1EC1u nh\u1EA5t</h2><p>X\u1EBFp theo m\u1EE9c \u0111\u01B0\u1EE3c c\xE1c th\u1EF1c th\u1EC3 quan tr\u1ECDng kh\xE1c li\xEAn k\u1EBFt t\u1EDBi (PageRank).</p></div></div>
        <ol class="aside-list" style="counter-reset:none">${t.hubs.slice(0,10).map((u,f)=>`<li><span><span class="muted num" style="display:inline-block;width:22px">${f+1}</span>
          <a href="${ce(u.node_id)}" data-id="${G(u.node_id)}">${G(ve(u.name,40))}</a>${u.ticker?` <span class="ticker">${G(u.ticker)}</span>`:""}</span>
          <span class="muted small num">${Z(u.degree)} quan h\u1EC7</span></li>`).join("")}</ol>
        <p class="small muted" style="margin-top:8px">C\u01A1 quan qu\u1EA3n l\xFD \u0111\u1EE9ng \u0111\u1EA7u v\xEC m\u1ED9t c\u01A1 quan x\u1EED ph\u1EA1t r\u1EA5t nhi\u1EC1u c\xF4ng ty.</p></div>
    </div></section>
    <section class="section"><div class="section-head"><div><h2>C\xE1c nh\xF3m trong m\u1EA1ng</h2>
      <p>Thu\u1EADt to\xE1n ph\xE1t hi\u1EC7n c\u1ED9ng \u0111\u1ED3ng chia m\u1EA1ng th\xE0nh nh\u1EEFng nh\xF3m quan h\u1EC7 d\xE0y \u0111\u1EB7c v\u1EDBi nhau h\u01A1n v\u1EDBi b\xEAn ngo\xE0i, th\u01B0\u1EDDng l\xE0 m\u1ED9t t\u1EADp \u0111o\xE0n c\xF9ng
        c\xF4ng ty con, l\xE3nh \u0111\u1EA1o v\xE0 c\u1ED5 \u0111\xF4ng c\u1EE7a n\xF3.</p></div></div>
      <div class="community-grid" id="communities">${t.communities.map((u,f)=>`<button class="card community-card fade-in" style="animation-delay:${f*30}ms" data-c="${u.community}" aria-pressed="false">
        <div class="c-title">${G(hl(u))}</div>
        <div class="c-meta num">${Z(u.nodes)} th\u1EF1c th\u1EC3 \xB7 ${Z(u.edges)} quan h\u1EC7 trong nh\xF3m</div>
        <div class="c-members">${u.members.slice(0,4).map(g=>G(ve(g.name,28))).join(" \xB7 ")}</div>
        <div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap">${u.top_predicates.map(g=>`<span class="badge plain" style="background:var(--paper);color:var(--ink-2)">
          <span class="dot fam fam-${te(g.predicate)}" style="width:7px;height:7px"></span>${G(Ie[g.predicate]?.role||g.predicate)}</span>`).join("")}</div></button>`).join("")}</div>
      <div class="card net-view" id="net-view" style="margin-top:18px">
        <div class="net-toolbar"><div class="net-caption" id="net-caption">Ch\u1ECDn m\u1ED9t nh\xF3m \u1EDF tr\xEAn</div>
          <div class="net-caption" style="display:flex;gap:12px;font-size:12.5px">${["ORGANIZATION","BANK","PERSON","GOVERNMENT_AGENCY"].map(u=>`<span><span class="dot" style="background:${fl[u]};margin-right:5px;border-radius:${u==="PERSON"?"50%":"2px"}"></span>${G(Oe[u])}</span>`).join("")}</div></div>
        <div class="sigma-container" id="sigma"></div><div class="net-status" id="net-status"></div></div>
    </section>
    <section class="section" id="special"><div class="section-head"><div><h2>Quan h\u1EC7 \u0111\xE1ng ch\xFA \xFD</h2>
      <p>Nh\u1EEFng li\xEAn k\u1EBFt kh\xE1c th\u01B0\u1EDDng m\xE0 c\u1EA5u tr\xFAc m\u1EA1ng l\xE0m l\u1ED9 ra, thay v\xEC quan h\u1EC7 hi\u1EC3n nhi\xEAn trong c\xF9ng m\u1ED9t t\u1EADp \u0111o\xE0n. Ch\u1EC9 d\xF9ng
        quan h\u1EC7 \u0111\u01B0\u1EE3c x\xE1c nh\u1EADn ch\xE9o ho\u1EB7c tr\xEDch b\u1EB1ng lu\u1EADt; c\u1EA1nh kh\xE1c th\u01B0\u1EDDng c\u0169ng l\xE0 lo\u1EA1i d\u1EC5 tr\xEDch sai nh\u1EA5t, n\xEAn h\xE3y \u0111\u1ECDc c\xE2u tr\xEDch d\u1EABn.</p></div></div>
      <div class="tabs" role="tablist" id="special-tabs">${Qa.map((u,f)=>`<button class="tab" role="tab" data-kind="${u.kind}" aria-selected="${f===0}">${G(u.label)}</button>`).join("")}</div>
      <p class="small muted" id="special-help" style="margin:-6px 0 14px"></p>
      <div class="special-grid" id="special-list"></div>
    </section>`,e.addEventListener("mouseover",u=>{let f=u.target.closest("a[data-id]");f&&we(f.dataset.id)});let o=new ui(W("#sigma",e),W("#net-status",e)),s=0;async function l(u,{scroll:f=!0}={}){let g=t.communities.find(p=>p.community===u);de(".community-card",e).forEach(p=>p.setAttribute("aria-pressed",String(Number(p.dataset.c)===u))),W("#net-caption",e).innerHTML=g?`<b>${G(hl(g))}</b> \xB7 ${Z(g.nodes)} th\u1EF1c th\u1EC3${g.nodes>260?", hi\u1EC7n 260 th\u1EF1c th\u1EC3 k\u1EBFt n\u1ED1i nhi\u1EC1u nh\u1EA5t":""}`:"",f&&W("#net-view",e).scrollIntoView({behavior:"smooth",block:"center"});let m=++s;W("#net-status",e).textContent="\u0110ang t\u1EA3i\u2026";try{let p=await Te.community(u,260);if(m!==s||!e.isConnected)return;o.show(p)}catch(p){W("#net-status",e).textContent=p.message}}de(".community-card",e).forEach(u=>u.addEventListener("click",()=>{let f=Number(u.dataset.c);history.replaceState(null,"",`#/mang?c=${f}`),l(f)}));let d=0;async function c(u){let f=Qa.find(p=>p.kind===u)||Qa[0];de("#special-tabs .tab",e).forEach(p=>p.setAttribute("aria-selected",String(p.dataset.kind===f.kind))),W("#special-help",e).textContent=f.help;let g=W("#special-list",e);g.innerHTML='<div class="card" style="height:180px"><div class="skel block"></div></div>'.repeat(2);let m=++d;try{let p=await Me(`/api/special?kind=${f.kind}&include_llm=false`);if(m!==d||!e.isConnected)return;de("#special-tabs .tab",e).forEach(v=>{let b=p.counts?.[v.dataset.kind];v.textContent=`${Qa.find(x=>x.kind===v.dataset.kind).label}${b!=null?` \xB7 ${b}`:""}`}),g.innerHTML=p.items.length?p.items.slice(0,8).map(ag).join(""):'<p class="muted">Kh\xF4ng c\xF3 k\u1EBFt qu\u1EA3.</p>'}catch(p){g.innerHTML=`<p class="muted">Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c: ${G(p.message)}</p>`}}de("#special-tabs .tab",e).forEach(u=>u.addEventListener("click",()=>c(u.dataset.kind))),c(n.special||"bridge"),n.special&&setTimeout(()=>W("#special",e).scrollIntoView({behavior:"smooth"}),300);let h=n.c!=null?Number(n.c):(t.communities.find(u=>!Le(u.members[0]?.entity_type))||t.communities[0])?.community;return h!=null&&l(h,{scroll:n.c!=null&&!n.special}),{unmount(){o.kill(),Et()},update(u){return u.c!=null&&l(Number(u.c)),!0}}}var fi={};Rn(fi,{mount:()=>mg});var ml="vckg.chats.v1",Ja="vckg.chats.current",lg=25,dg='<svg viewBox="0 0 32 32"><path d="M8 22 14 10l5 8 5-6"/></svg>',cg=[{title:"L\xE3nh \u0111\u1EA1o",fam:"lead",items:["Ai l\xE0 ch\u1EE7 t\u1ECBch Vingroup?","Ph\u1EA1m Nh\u1EADt V\u01B0\u1EE3ng \u0111ang gi\u1EEF nh\u1EEFng ch\u1EE9c v\u1EE5 g\xEC?","T\u1ED5ng gi\xE1m \u0111\u1ED1c c\u1EE7a c\xF4ng ty m\u1EB9 c\u1EE7a Vinhomes l\xE0 ai?"]},{title:"S\u1EDF h\u1EEFu v\u1ED1n",fam:"own",items:["Masan s\u1EDF h\u1EEFu c\u1ED5 ph\u1EA7n \u1EDF nh\u1EEFng c\xF4ng ty n\xE0o?","Ai l\xE0 c\u1ED5 \u0111\xF4ng l\u1EDBn c\u1EE7a H\xF2a Ph\xE1t?","C\xF4ng ty con c\u1EE7a FPT g\u1ED3m nh\u1EEFng \u0111\xE2u?"]},{title:"Ph\xE1p l\xFD",fam:"legal",items:["Nh\u1EEFng c\xF4ng ty ch\u1EE9ng kho\xE1n n\xE0o b\u1ECB \u1EE6y ban Ch\u1EE9ng kho\xE1n x\u1EED ph\u1EA1t?","Tr\u01B0\u01A1ng M\u1EF9 Lan b\u1ECB kh\u1EDFi t\u1ED1 v\xEC li\xEAn quan t\u1EDBi \u0111\xE2u?"]},{title:"Quan h\u1EC7 hai b\xEAn",fam:"partner",items:["Vingroup v\xE0 ACB c\xF3 li\xEAn quan g\xEC kh\xF4ng?","So s\xE1nh ban l\xE3nh \u0111\u1EA1o c\u1EE7a ACB v\xE0 MB"]}];function ug(){try{return JSON.parse(localStorage.getItem(ml)||"[]")}catch{return[]}}function gl(a){let n=a.slice(0,lg);for(;;)try{localStorage.setItem(ml,JSON.stringify(n));return}catch{if(n.length<=1)return;n=n.slice(0,-1)}}function hg(a){return{kind:a.kind,entities:a.entities,suggestions:a.suggestions,clarify:a.clarify,refusal:a.refusal,model_used:a.model_used,cached:a.cached,elapsed_ms:a.elapsed_ms,graph:a.graph,sources:(a.sources||[]).map(n=>({...n,evidence:(n.evidence||[]).slice(0,2)}))}}function fg(a){let n=new Map,e=(t,r)=>{t&&r&&r.length>2&&!n.has(r)&&n.set(r,t)};for(let t of a.entities||[])e(t.node_id,t.name);for(let t of a.sources||[])e(t.subject_id,t.subject),e(t.object_id,t.object);for(let t of a.clarify||[])e(t.node_id,t.name);return n}function pl(a,n,e){let t=G(a);if(n.size){let r=[...n.keys()].sort((o,s)=>s.length-o.length).map(o=>G(o).replace(/[.*+?^${}()|[\]\\]/g,"\\$&")),i=new RegExp(`(?<![\\p{L}\\d])(${r.join("|")})(?![\\p{L}\\d])`,"gu");t=t.replace(i,o=>{let s=o.replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'"),l=n.get(s);return!l||e.has(l)?o:(e.add(l),`<a class="ent" href="${ce(l)}" data-id="${G(l)}">${o}</a>`)})}return t=t.replace(/\[(\d+(?:\s*[,;]\s*\d+)*)\]/g,(r,i)=>i.split(/\s*[,;]\s*/).map(o=>`<button class="cite" data-n="${o}" aria-label="Ngu\u1ED3n ${o}">${o}</button>`).join("")),t=t.replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"),t}function gg(a,n){let e=fg(n),t=new Set,r=/Trả lời số thứ tự/.test(a)||(n.clarify||[]).length>0,i=a.split(`
`),o=[],s=[],l=null,d=null,c=()=>{s.length&&o.push(`<p>${s.map(f=>pl(f,e,t)).join("<br>")}</p>`),s=[]},h=()=>{l&&o.push(`<${l.tag}>${l.items.map(f=>`<li>${pl(f,e,t)}</li>`).join("")}</${l.tag}>`),l=null},u=()=>{d&&o.push(`<div class="options">${d.map(f=>`<button data-send="${f.n}" data-label="${G(f.label)}"><b>${f.n}.</b> ${G(f.label)}</button>`).join("")}</div>`),d=null};for(let f of i){let g=f.trimEnd(),m=/^\s*[-•*]\s+(.*)$/.exec(g),p=/^\s*(\d+)[.)]\s+(.*)$/.exec(g);if(!g.trim()){c(),h(),u();continue}if(p&&r){c(),h(),(d||=[]).push({n:p[1],label:p[2]});continue}if(/^Trả lời số thứ tự/.test(g.trim())&&d){u(),o.push(`<p class="small muted">${G(g.trim().replace("Tr\u1EA3 l\u1EDDi s\u1ED1 th\u1EE9 t\u1EF1","B\u1EA5m m\u1ED9t l\u1EF1a ch\u1ECDn ho\u1EB7c tr\u1EA3 l\u1EDDi s\u1ED1 th\u1EE9 t\u1EF1"))}</p>`);continue}if(m||p){c(),u();let v=m?"ul":"ol";(!l||l.tag!==v)&&(h(),l={tag:v,items:[]}),l.items.push(m?m[1]:p[2]);continue}h(),u(),s.push(g)}return c(),h(),u(),o.join("")}function vl(a){return G(a).split(/\n{2,}/).map(n=>`<p>${n.replace(/\n/g,"<br>")}</p>`).join("")}function pg(a,n){let e=a.graph;if(!e||!e.nodes?.length)return null;let t=340,r=230,i=34,o=e.nodes.map(_=>_.x),s=e.nodes.map(_=>_.y),[l,d,c,h]=[Math.min(...o),Math.max(...o),Math.min(...s),Math.max(...s)],u=_=>d===l?t/2:i+(_-l)/(d-l)*(t-2*i),f=_=>h===c?r/2:i*.7+(_-c)/(h-c)*(r-1.4*i),g=new Map(e.nodes.map(_=>[_.node_id,[u(_.x),f(_.y)]])),m=new Map((a.sources||[]).map(_=>[_.edge_uid,_.number])),p=new Set(e.nodes.filter(_=>_.focus).map(_=>_.node_id));[...e.nodes].sort((_,y)=>y.degree-_.degree).slice(0,7).forEach(_=>p.add(_.node_id));let v=e.edges.filter(_=>g.has(_.subject_id)&&g.has(_.object_id)).map((_,y)=>{let[E,T]=g.get(_.subject_id),[A,S]=g.get(_.object_id),k=(E+A)/2+(S-T)*.12,w=(T+S)/2-(A-E)*.12;return`<path class="m-edge fam-${te(_.predicate)}" data-uid="${G(_.edge_uid)}" data-n="${m.get(_.edge_uid)||""}" style="--i:${y}"
      d="M${E.toFixed(1)},${T.toFixed(1)} Q${k.toFixed(1)},${w.toFixed(1)} ${A.toFixed(1)},${S.toFixed(1)}"><title>${G(Ie[_.predicate]?.role||_.predicate)}</title></path>`}).join(""),b=e.nodes.map(_=>{let[y,E]=g.get(_.node_id),T=_.focus?7:3.5+Math.min(3,Math.log2(1+(_.degree||1))/2),A=y>t*.72;return`<g class="m-node ${_.focus?"focus":""}" data-id="${G(_.node_id)}" transform="translate(${y.toFixed(1)},${E.toFixed(1)})"><g>
      <circle r="${T.toFixed(1)}"/>${p.has(_.node_id)?`<text x="${A?-T-4:T+4}" y="3.5" text-anchor="${A?"end":"start"}">${G(ve(_.name,20))}</text>`:""}
      <title>${G(_.name)}</title></g></g>`}).join(""),x=le(`<div class="mini-graph"><svg viewBox="0 0 ${t} ${r}" role="img" aria-label="S\u01A1 \u0111\u1ED3 c\xE1c quan h\u1EC7 \u0111\u01B0\u1EE3c d\u1EABn trong c\xE2u tr\u1EA3 l\u1EDDi">${v}${b}</svg></div>`);return x.play=()=>{$e()||(de(".m-edge",x).forEach((_,y)=>{let E=_.getTotalLength?.()||120;_.style.strokeDasharray=`${E} ${E}`,_.style.strokeDashoffset=`${E}`;let T=_.animate([{strokeDashoffset:E},{strokeDashoffset:0}],{duration:420,delay:200+y*35,fill:"forwards",easing:"ease-out"});T.onfinish=()=>{_.style.strokeDasharray="",_.style.strokeDashoffset="",T.cancel()}}),de(".m-node",x).forEach((_,y)=>{_.firstElementChild.animate([{transform:"scale(.2)",opacity:0},{transform:"scale(1)",opacity:1}],{duration:300,delay:(_.classList.contains("focus")?0:160)+y*18,fill:"backwards",easing:"cubic-bezier(.3,1.4,.5,1)"})}))},x.addEventListener("click",_=>{let y=_.target.closest(".m-node");y&&n(y.dataset.id)}),x}function vg(a){let n={predicate:a.predicate,subject_id:a.subject_id,object_id:a.object_id,subject_name:a.subject,object_name:a.object,factual_status:a.factual_status,superseded_by:a.superseded_by},e=(i,o)=>`<a href="${ce(i)}" data-id="${G(i)}">${G(o)}</a>`,t=(a.evidence||[])[0],r=t?na(t.source_url):"";return`<div class="source-card fam-${te(a.predicate)}" data-n="${a.number}" data-uid="${G(a.edge_uid)}">
    <div class="s-head"><span class="cite" aria-hidden="true">${a.number}</span><div>${Qe(n,{html:!0,link:e})}
      <div class="small muted" style="margin-top:2px">${G(ct(n))} \xB7 ${Z(a.article_count)} b\xE0i</div></div></div>
    ${t?`<blockquote class="quote fam-${te(a.predicate)}"><p>${G(ve(t.evidence_text,320))}</p><footer><span>${G(Be(t.publisher))}</span>
      ${r?`<span>${G(Se(r))}</span>`:""}<a href="${G(t.source_url)}" target="_blank" rel="noopener">\u0110\u1ECDc b\xE0i g\u1ED1c \u2197</a></footer></blockquote>`:""}
  </div>`}async function mg(a,n){let e=le(`<div class="assistant">
    <aside class="conv-list" aria-label="H\u1ED9i tho\u1EA1i">
      <button class="btn primary new" id="new-chat">+ H\u1ED9i tho\u1EA1i m\u1EDBi</button>
      <h3>G\u1EA7n \u0111\xE2y</h3><div class="conv-items" id="conv-items"></div>
    </aside>
    <section class="chat-col">
      <div class="chat-scroll" id="chat-scroll"><div class="chat-inner" id="chat"></div></div>
      <form class="composer" id="composer"><div class="chat-inner">
        <textarea id="input" rows="1" placeholder="H\u1ECFi v\u1EC1 l\xE3nh \u0111\u1EA1o, s\u1EDF h\u1EEFu, giao d\u1ECBch, ph\xE1p l\xFD c\u1EE7a doanh nghi\u1EC7p\u2026" aria-label="C\xE2u h\u1ECFi"></textarea>
        <button class="send" id="send" type="submit" aria-label="G\u1EEDi">${Ee.send}</button></div>
        <div class="hint">Tr\u1EA3 l\u1EDDi d\u1EF1a tr\xEAn \u0111\u1ED3 th\u1ECB d\u1EF1ng t\u1EEB b\xE1o ch\xED, k\xE8m ngu\u1ED3n. C\xF3 th\u1EC3 thi\u1EBFu ho\u1EB7c nh\u1EA7m; h\xE3y \u0111\u1ECDc c\xE2u tr\xEDch d\u1EABn g\u1ED1c.</div>
      </form>
    </section>
    <aside class="evidence-col" aria-label="Ngu\u1ED3n">
      <div class="col-head"><h3>Ngu\u1ED3n c\u1EE7a c\xE2u tr\u1EA3 l\u1EDDi</h3><p id="ev-sub">C\xE1c quan h\u1EC7 trong \u0111\u1ED3 th\u1ECB m\xE0 c\xE2u tr\u1EA3 l\u1EDDi d\u1EF1a v\xE0o.</p></div>
      <div class="evidence-scroll" id="ev-scroll"></div>
    </aside>
  </div>`);a.append(e);let t=W("#chat",e),r=W("#chat-scroll",e),i=W("#input",e),o=W("#send",e),s=W("#ev-scroll",e),l=ug(),d=null,c=null,h=null;function u(){let w=W("#conv-items",e);w.innerHTML=l.length?l.map(R=>`<div class="conv-item" role="button" tabindex="0" data-id="${G(R.id)}" aria-current="${d?.id===R.id}">
      <span title="${G(R.title)}">${G(R.title)}</span><button class="del" data-del="${G(R.id)}" aria-label="X\xF3a h\u1ED9i tho\u1EA1i">\xD7</button></div>`).join(""):'<p class="small muted" style="padding:4px 10px">Ch\u01B0a c\xF3 h\u1ED9i tho\u1EA1i.</p>'}W("#conv-items",e).addEventListener("click",w=>{let R=w.target.closest("[data-del]");if(R){let L=R.dataset.del;l=l.filter(P=>P.id!==L),gl(l),fetch(`/api/chat/${encodeURIComponent(L)}`,{method:"DELETE"}).catch(()=>{}),d?.id===L?m():u();return}let C=w.target.closest(".conv-item");C&&p(C.dataset.id)}),W("#new-chat",e).addEventListener("click",()=>m());function f(){d?.id&&(d.updated=Date.now(),l=[d,...l.filter(w=>w.id!==d.id)],gl(l),localStorage.setItem(Ja,d.id),u())}function g(){t.innerHTML=`<div class="welcome fade-in"><h1>Tr\u1EE3 l\xFD tra c\u1EE9u doanh nghi\u1EC7p</h1>
      <p>H\u1ECFi b\u1EB1ng ti\u1EBFng Vi\u1EC7t v\u1EC1 ai l\xE3nh \u0111\u1EA1o, ai s\u1EDF h\u1EEFu, c\xF4ng ty n\xE0o b\u1ECB x\u1EED ph\u1EA1t, hai b\xEAn li\xEAn quan ra sao. M\u1ED7i c\xE2u tr\u1EA3 l\u1EDDi
        \u0111\xE1nh s\u1ED1 ngu\u1ED3n; b\u1EA5m s\u1ED1 \u0111\u1EC3 xem c\xE2u tr\xEDch d\u1EABn trong b\xE0i b\xE1o.</p>
      <div class="example-grid">${cg.map(w=>`<div class="card example-group"><h3><span class="dot fam fam-${w.fam}"></span>${G(w.title)}</h3>
        ${w.items.map(R=>`<button data-ask="${G(R)}">${G(R)}</button>`).join("")}</div>`).join("")}</div>
      <p class="small muted" style="margin-top:16px">Tr\u1EE3 l\xFD kh\xF4ng \u0111\u01B0a l\u1EDDi khuy\xEAn \u0111\u1EA7u t\u01B0 v\xE0 kh\xF4ng k\u1EBFt lu\u1EADn ai c\xF3 t\u1ED9i: b\u1ECB kh\u1EDFi t\u1ED1 hay b\u1ECB x\u1EED ph\u1EA1t kh\xF4ng \u0111\u1ED3ng ngh\u0129a v\u1EDBi b\u1ECB k\u1EBFt t\u1ED9i.</p></div>`,s.innerHTML='<p class="small muted" style="padding-top:12px">Ngu\u1ED3n s\u1EBD hi\u1EC7n \u1EDF \u0111\xE2y khi c\xF3 c\xE2u tr\u1EA3 l\u1EDDi.</p>'}function m(){c?.abort(),d=null,h=null,localStorage.removeItem(Ja),g(),u(),i.focus()}async function p(w){c?.abort();let R=l.find(L=>L.id===w);if(!R)try{let L=await Me(`/api/chat/${encodeURIComponent(w)}`,{cacheable:!1});R={id:w,title:L.find(P=>P.role==="user")?.text?.slice(0,60)||"H\u1ED9i tho\u1EA1i",updated:Date.now(),messages:L.map(P=>({role:P.role==="user"?"user":"bot",text:P.text,data:{entities:P.entities,clarify:P.clarify}}))}}catch{m();return}d=R,localStorage.setItem(Ja,w),t.replaceChildren();let C=null;for(let L of d.messages)L.role==="user"?v(L.text,!1):C=_(L.text,L.data||{},!1);C&&y(C),u(),r.scrollTop=r.scrollHeight}function v(w,R=!0){W(".welcome",t)?.remove();let C=le('<div class="msg user"><div class="bubble"></div></div>');return W(".bubble",C).textContent=w,R||(C.style.animation="none"),t.append(C),C}function b(){let w=le(`<div class="msg bot"><div class="avatar">${dg}</div><div class="body"><div class="text"><div class="typing"><i></i><i></i><i></i></div></div>
      <div class="meta"></div></div></div>`);return t.append(w),w}function x(w,R,C){w.data=C,W(".text",w).innerHTML=gg(R,C);let L=[];if(C.sources?.length&&L.push(`${C.sources.length} ngu\u1ED3n`),C.model_used===!1&&C.kind&&!C.refusal&&L.push("tr\u1EA3 l\u1EDDi theo m\u1EABu"),C.cached&&L.push("tr\u1EA3 l\u1EDDi \u0111\xE3 l\u01B0u"),W(".meta",w).innerHTML=L.map(P=>`<span>${G(P)}</span>`).join("<span>\xB7</span>")+(C.sources?.length?'<button class="cite" data-show="1" style="width:auto;padding:0 8px">Xem ngu\u1ED3n</button>':""),W(".followups",w)?.remove(),C.suggestions?.length){let P=le(`<div class="followups">${C.suggestions.slice(0,4).map(z=>`<button class="chip" data-ask="${G(z)}">${G(z)}</button>`).join("")}</div>`);W(".body",w).append(P)}}function _(w,R,C=!0){let L=b();return C||(L.style.animation="none"),x(L,w,R),L}function y(w){if(!w?.data)return;h?.classList.remove("selected"),h=w,de(".msg.bot",t).length>1&&w.classList.add("selected");let R=w.data;s.replaceChildren();let C=R.sources||[];W("#ev-sub",e).textContent=C.length?`${C.length} quan h\u1EC7 \u0111\u01B0\u1EE3c d\u1EABn. R\xEA chu\u1ED9t l\xEAn s\u1ED1 trong c\xE2u tr\u1EA3 l\u1EDDi \u0111\u1EC3 t\xF4 s\xE1ng.`:"C\xE2u tr\u1EA3 l\u1EDDi n\xE0y kh\xF4ng d\u1EABn quan h\u1EC7 n\xE0o trong \u0111\u1ED3 th\u1ECB.";let L=pg(R,z=>{location.hash=ce(z)});L&&(s.append(L),L.play()),C.length&&s.append(le(`<div>${C.map(vg).join("")}</div>`)),C.some(z=>te(z.predicate)==="legal")&&s.append(le('<div class="note" style="margin-top:12px">B\u1ECB kh\u1EDFi t\u1ED1, truy t\u1ED1 hay x\u1EED ph\u1EA1t h\xE0nh ch\xEDnh kh\xF4ng \u0111\u1ED3ng ngh\u0129a v\u1EDBi b\u1ECB k\u1EBFt t\u1ED9i.</div>'));let P=[...new Set(C.map(z=>te(z.predicate)))];P.length&&s.prepend(le(`<div class="legend" style="margin:12px 0 4px">${P.map(z=>`<span class="small" style="display:inline-flex;align-items:center;gap:5px;margin-right:10px">
      <span class="dot fam fam-${z}"></span>${G(rt[z].label)}</span>`).join("")}</div>`))}function E(w,R){de(".source-card",s).forEach(L=>L.classList.toggle("on",R&&L.dataset.n===String(w)));let C=W(".mini-graph",s);C&&(C.classList.toggle("dim",R),de(".m-edge",C).forEach(L=>L.classList.toggle("on",R&&L.dataset.n===String(w)))),de(".cite",t).forEach(L=>L.classList.toggle("on",R&&L.dataset.n===String(w)&&L.closest(".msg")===h))}t.addEventListener("click",w=>{let R=w.target.closest("[data-ask]");if(R){A(R.dataset.ask);return}let C=w.target.closest("[data-send]");if(C){A(C.dataset.send,`${C.dataset.send}. ${C.dataset.label}`);return}let L=w.target.closest(".msg.bot"),P=w.target.closest(".cite");L&&L!==h&&y(L),P?.dataset.n&&(W(`.source-card[data-n="${P.dataset.n}"]`,s)?.scrollIntoView({behavior:"smooth",block:"center"}),E(P.dataset.n,!0),setTimeout(()=>E(P.dataset.n,!1),1600))}),t.addEventListener("mouseover",w=>{let R=w.target.closest(".cite[data-n]");R&&R.closest(".msg")===h&&E(R.dataset.n,!0);let C=w.target.closest("a[data-id]");C&&we(C.dataset.id)}),t.addEventListener("mouseout",w=>{w.target.closest(".cite[data-n]")&&E(null,!1)}),s.addEventListener("mouseover",w=>{let R=w.target.closest(".source-card");if(R){let C=W(".mini-graph",s);C&&(C.classList.add("dim"),de(".m-edge",C).forEach(L=>L.classList.toggle("on",L.dataset.uid===R.dataset.uid)))}}),s.addEventListener("mouseleave",()=>E(null,!1));function T(w){c=w,o.innerHTML=w?Ee.stop:Ee.send,o.setAttribute("aria-label",w?"D\u1EEBng":"G\u1EEDi"),o.disabled=!w&&!i.value.trim()}async function A(w,R=null){if(w=w.trim(),!w||c)return;i.value="",S(),v(R||w);let C=b(),L=()=>r.scrollHeight-r.scrollTop-r.clientHeight<140;r.scrollTop=r.scrollHeight;let P=new AbortController;T(P);let z="",N=null,F=W(".text",C);try{await mi({message:w,session_id:d?.id||void 0},(H,U)=>{if(H==="meta")U.entities?.length&&(W(".meta",C).textContent=`\u0110ang tra: ${U.entities.map(Y=>Y.name).slice(0,3).join(", ")}\u2026`);else if(H==="delta"){let Y=L();z+=U.text,F.innerHTML=vl(z),F.classList.add("caret-blink"),Y&&(r.scrollTop=r.scrollHeight)}else if(H==="final")N=U;else if(H==="error")throw new Error(U.message||"C\xF3 l\u1ED7i khi t\u1EA1o c\xE2u tr\u1EA3 l\u1EDDi.")},P.signal)}catch(H){F.classList.remove("caret-blink"),H.name==="AbortError"?F.innerHTML=z?vl(z)+'<p class="small muted">(\u0110\xE3 d\u1EEBng.)</p>':'<p class="small muted">\u0110\xE3 d\u1EEBng.</p>':F.innerHTML=`<p>Kh\xF4ng nh\u1EADn \u0111\u01B0\u1EE3c c\xE2u tr\u1EA3 l\u1EDDi: ${G(H.message)}. Th\u1EED g\u1EEDi l\u1EA1i.</p>`,W(".meta",C).textContent="",T(null);return}if(F.classList.remove("caret-blink"),T(null),!N){F.innerHTML="<p>Kh\xF4ng nh\u1EADn \u0111\u01B0\u1EE3c c\xE2u tr\u1EA3 l\u1EDDi. Th\u1EED g\u1EEDi l\u1EA1i.</p>";return}let I=hg(N),M=L();x(C,N.answer,I),d||(d={id:N.session_id,title:(R||w).slice(0,60),updated:Date.now(),messages:[]}),d.id=N.session_id,d.messages.push({role:"user",text:R||w},{role:"bot",text:N.answer,data:I}),f(),y(C),M&&r.scrollTo({top:r.scrollHeight,behavior:"smooth"})}function S(){i.style.height="auto",i.style.height=`${Math.min(180,i.scrollHeight)}px`,c||(o.disabled=!i.value.trim())}i.addEventListener("input",S),i.addEventListener("keydown",w=>{w.key==="Enter"&&!w.shiftKey&&!w.isComposing&&(w.preventDefault(),A(i.value))}),W("#composer",e).addEventListener("submit",w=>{w.preventDefault(),c?c.abort():A(i.value)}),u();let k=n.s||(n.q?null:localStorage.getItem(Ja));return k?await p(k):g(),S(),n.q?(history.replaceState(null,"","#/tro-ly"),d&&m(),A(n.q)):i.focus(),_t("Tr\u1EE3 l\xFD"),{update(w){return w.q?(history.replaceState(null,"","#/tro-ly"),m(),A(w.q)):w.s&&p(w.s),!0},unmount(){c?.abort()}}}var bl=[{name:"home",match:/^\/?$/,page:sr,nav:"home"},{name:"entity",match:/^\/e\/(.+)$/,page:ur,nav:null},{name:"relation",match:/^\/quan-he$/,page:fr,nav:"relation",title:"Tra quan h\u1EC7"},{name:"network",match:/^\/mang$/,page:hi,nav:"network",title:"To\xE0n c\u1EA3nh m\u1EA1ng"},{name:"assistant",match:/^\/tro-ly$/,page:fi,nav:"assistant",title:"Tr\u1EE3 l\xFD"}],Gt=null;function bg(){let a=location.hash.replace(/^#/,"")||"/",[n,e=""]=a.split("?"),t=Object.fromEntries(new URLSearchParams(e));for(let r of bl){let i=n.match(r.match);if(i)return i[1]&&(t.id=decodeURIComponent(i[1])),{route:r,params:t,key:a}}return{route:bl[0],params:t,key:a}}async function yl(){let{route:a,params:n}=bg();if(Et(),document.querySelectorAll("[data-nav]").forEach(i=>{i.dataset.nav===a.nav?i.setAttribute("aria-current","page"):i.removeAttribute("aria-current")}),document.body.classList.toggle("assistant-mode",a.name==="assistant"),Gt&&Gt.route===a&&Gt.instance?.update&&await Gt.instance.update(n)!==!1)return;Gt?.instance?.unmount?.();let e=document.getElementById("main");e.replaceChildren(),window.scrollTo({top:0,behavior:"instant"}),_t(a.title),Gt={route:a,instance:null};let t=Gt,r=await a.page.mount(e,n);Gt===t?t.instance=r:r?.unmount?.()}function yg(){let a=new URLSearchParams(location.search),n=a.get("view");if(!n&&!a.get("node"))return;let e="#/";n==="relation"&&a.get("a")?e=`#/quan-he?a=${encodeURIComponent(a.get("a"))}${a.get("b")?`&b=${encodeURIComponent(a.get("b"))}`:""}`:n==="ask"&&a.get("q")?e=`#/tro-ly?q=${encodeURIComponent(a.get("q"))}`:n==="special"?e=`#/mang?special=${encodeURIComponent(a.get("kind")||"bridge")}`:a.get("node")?e=`#/e/${encodeURIComponent(a.get("node"))}`:["overview","global","community"].includes(n)&&(e="#/mang"),history.replaceState(null,"",`/${e}`)}function xg(){yg(),Ti();let a=Mt({shortcut:!0});document.getElementById("header-search").append(a),xi(a),window.addEventListener("hashchange",yl),yl()}xg();})();
/*! Bundled license information:

sigma/dist/edge-data-texture-e4fbbc22.esm.js:
  (*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE *)
*/
