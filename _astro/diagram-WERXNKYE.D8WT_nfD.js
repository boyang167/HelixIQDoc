import{p as T}from"./chunk-JWPE2WC7.DAmaGkiX.js";import{s as z}from"./chunk-LLIYRDJW.DRvOkPRh.js";import{b as y}from"./chunk-OWCVCYLK.C4eIKlw3.js";import{d as E,b as F,a as P,j as A,k as W,g as _,s as N,n as L,q as M,l as Y}from"./chunk-QDWOWVBQ.DgdtI9Vy.js";import{_ as k,l as B}from"./d3-selection._rlEhtK3.js";import{p as j}from"./cynefin-EF2NZ3EQ.rBQ05_DC.js";import"./index.BNYvH7S-.js";var I=M.packet,$=class{constructor(){this.packet=[],this.setAccTitle=F,this.getAccTitle=P,this.setDiagramTitle=A,this.getDiagramTitle=W,this.getAccDescription=_,this.setAccDescription=N}static{k(this,"PacketDB")}getConfig(){const t=y({...I,...L().packet});return t.showBits&&(t.paddingY+=10),t}getPacket(){return this.packet}pushWord(t){t.length>0&&this.packet.push(t)}clear(){Y(),this.packet=[]}},O=1e4,q=k((t,e)=>{T(t,e);let r=-1,o=[],i=1;const{bitsPerRow:l}=e.getConfig();for(let{start:a,end:s,bits:d,label:g}of t.blocks){if(a!==void 0&&s!==void 0&&s<a)throw new Error(`Packet block ${a} - ${s} is invalid. End must be greater than start.`);if(a??=r+1,a!==r+1)throw new Error(`Packet block ${a} - ${s??a} is not contiguous. It should start from ${r+1}.`);if(d===0)throw new Error(`Packet block ${a} is invalid. Cannot have a zero bit field.`);for(s??=a+(d??1)-1,d??=s-a+1,r=s,B.debug(`Packet block ${a} - ${r} with label ${g}`);o.length<=l+1&&e.getPacket().length<O;){const[c,p]=G({start:a,end:s,bits:d,label:g},i,l);if(o.push(c),c.end+1===i*l&&(e.pushWord(o),o=[],i++),!p)break;({start:a,end:s,bits:d,label:g}=p)}}e.pushWord(o)},"populate"),G=k((t,e,r)=>{if(t.start===void 0)throw new Error("start should have been set during first phase");if(t.end===void 0)throw new Error("end should have been set during first phase");if(t.start>t.end)throw new Error(`Block start ${t.start} is greater than block end ${t.end}.`);if(t.end+1<=e*r)return[t,void 0];const o=e*r-1,i=e*r;return[{start:t.start,end:o,label:t.label,bits:o-t.start},{start:i,end:t.end,label:t.label,bits:t.end-i}]},"getNextFittingBlock"),C={parser:{yy:void 0},parse:k(async t=>{const e=await j("packet",t),r=C.parser?.yy;if(!(r instanceof $))throw new Error("parser.parser?.yy was not a PacketDB. This is due to a bug within Mermaid, please report this issue at https://github.com/mermaid-js/mermaid/issues.");B.debug(e),q(e,r)},"parse")},H=k((t,e,r,o)=>{const i=o.db,l=i.getConfig(),{rowHeight:a,paddingY:s,bitWidth:d,bitsPerRow:g}=l,c=i.getPacket(),p=i.getDiagramTitle(),b=a+s,n=b*(c.length+1)-(p?0:a),h=d*g+2,f=z(e);f.attr("viewBox",`0 0 ${h} ${n}`),E(f,n,h,l.useMaxWidth);for(const[v,m]of c.entries())K(f,m,v,l);f.append("text").text(p).attr("x",h/2).attr("y",n-b/2).attr("dominant-baseline","middle").attr("text-anchor","middle").attr("class","packetTitle")},"draw"),K=k((t,e,r,{rowHeight:o,paddingX:i,paddingY:l,bitWidth:a,bitsPerRow:s,showBits:d,bitOrder:g})=>{const c=t.append("g"),p=r*(o+l)+l,b=g==="descending";for(const n of e){const h=n.end-n.start+1,f=n.start%s,m=(b?s-f-h:f)*a+1,u=h*a-i;if(c.append("rect").attr("x",m).attr("y",p).attr("width",u).attr("height",o).attr("class","packetBlock"),c.append("text").attr("x",m+u/2).attr("y",p+o/2).attr("class","packetLabel").attr("dominant-baseline","middle").attr("text-anchor","middle").text(n.label),!d)continue;const[S,D]=b?[n.end,n.start]:[n.start,n.end],w=h===1,x=p-2;c.append("text").attr("x",m+(w?u/2:0)).attr("y",x).attr("class","packetByte start").attr("dominant-baseline","auto").attr("text-anchor",w?"middle":"start").text(S),w||c.append("text").attr("x",m+u).attr("y",x).attr("class","packetByte end").attr("dominant-baseline","auto").attr("text-anchor","end").text(D)}},"drawWord"),U={draw:H},X={byteFontSize:"10px",startByteColor:"black",endByteColor:"black",labelColor:"black",labelFontSize:"12px",titleColor:"black",titleFontSize:"14px",blockStrokeColor:"black",blockStrokeWidth:"1",blockFillColor:"#efefef"},J=k(({packet:t}={})=>{const e=y(X,t);return`
	.packetByte {
		font-size: ${e.byteFontSize};
	}
	.packetByte.start {
		fill: ${e.startByteColor};
	}
	.packetByte.end {
		fill: ${e.endByteColor};
	}
	.packetLabel {
		fill: ${e.labelColor};
		font-size: ${e.labelFontSize};
	}
	.packetTitle {
		fill: ${e.titleColor};
		font-size: ${e.titleFontSize};
	}
	.packetBlock {
		stroke: ${e.blockStrokeColor};
		stroke-width: ${e.blockStrokeWidth};
		fill: ${e.blockFillColor};
	}
	`},"styles"),rt={parser:C,get db(){return new $},renderer:U,styles:J};export{rt as diagram};
