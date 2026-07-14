(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,83830,a=>{"use strict";var e=a.i(43476),t=a.i(932),i=a.i(91715),n=a.i(55906),r=a.i(47753),l=a.i(57688),s=a.i(71645);function o(a){let i,n,r=(0,t.c)(26),{block:o,onImageClick:d}=a,p=(0,s.useRef)(null);if(r[0]!==o.type?(i=()=>{"text"===o.type&&p.current&&p.current.querySelectorAll("img").forEach(m)},r[0]=o.type,r[1]=i):i=r[1],r[2]!==o?(n=[o],r[2]=o,r[3]=n):n=r[3],(0,s.useEffect)(i,n),"image"===o.type){let a,t,i,n;r[4]!==o.alt||r[5]!==o.src||r[6]!==d?(a=()=>d({src:o.src,alt:o.alt}),r[4]=o.alt,r[5]=o.src,r[6]=d,r[7]=a):a=r[7];let s=o.alt||"Tutorial Image";return r[8]!==o.src||r[9]!==s?(t=(0,e.jsx)("div",{className:"relative w-full h-64 sm:h-80",children:(0,e.jsx)(l.default,{src:o.src,alt:s,fill:!0})}),r[8]=o.src,r[9]=s,r[10]=t):t=r[10],r[11]!==o.alt?(i=o.alt&&(0,e.jsx)("p",{className:"p-2 text-center text-xs text-gray-500 dark:text-slate-200 italic ",children:o.alt}),r[11]=o.alt,r[12]=i):i=r[12],r[13]!==a||r[14]!==t||r[15]!==i?(n=(0,e.jsxs)("div",{className:"rounded-lg overflow-hidden cursor-zoom-in transition-all ",onClick:a,children:[t,i]}),r[13]=a,r[14]=t,r[15]=i,r[16]=n):n=r[16],n}if("text"===o.type){let a,t,i;return r[17]!==d?(a=a=>{"IMG"===a.target.tagName&&d({src:a.target.getAttribute("src"),alt:a.target.alt})},r[17]=d,r[18]=a):a=r[18],r[19]!==o.content?(t={__html:o.content},r[19]=o.content,r[20]=t):t=r[20],r[21]!==a||r[22]!==t?(i=(0,e.jsx)("div",{ref:p,className:"prose prose-slate max-w-none text-slate-600 dark:text-slate-200 leading-relaxed mb-4 [&_img]:cursor-zoom-in [&_img]:rounded-md [&_img]:border [&_img]:border-gray-200 [&_img]:shadow-sm hover:[&_img]:shadow-md [&_img]:transition-all [&_img]:dark:border-slate-700",onClick:a,dangerouslySetInnerHTML:t}),r[21]=a,r[22]=t,r[23]=i):i=r[23],i}if("video"===o.type){let a;return r[24]!==o.src?(a=(0,e.jsx)("div",{className:"aspect-video w-full my-6 rounded-lg overflow-hidden shadow-sm border border-gray-200",children:(0,e.jsx)("iframe",{className:"w-full h-full",src:o.src,title:"Video tutorial",allow:"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",allowFullScreen:!0})}),r[24]=o.src,r[25]=a):a=r[25],a}return null}function m(a){let e=a.getAttribute("alt");if(e&&!a.nextElementSibling?.classList?.contains("generated-caption")){let t=document.createElement("p");t.innerText=e,t.className="p-2 text-center text-xs text-gray-500 dark:text-slate-300 italic generated-caption",a.parentNode&&a.parentNode.insertBefore(t,a.nextSibling)}}function d(a){let i,n,r,l,o,m,d,p,u,g,c,k,b,h,x,y,v,w=(0,t.c)(41),{src:f,alt:T,onClose:j}=a,[S,P]=(0,s.useState)(1);w[0]===Symbol.for("react.memo_cache_sentinel")?(i={x:0,y:0},w[0]=i):i=w[0];let[D,C]=(0,s.useState)(i),[B,L]=(0,s.useState)(!1);w[1]===Symbol.for("react.memo_cache_sentinel")?(n={x:0,y:0},w[1]=n):n=w[1];let N=(0,s.useRef)(n),M=(0,s.useRef)(!1);w[2]!==j?(r=()=>{let a=a=>{"Escape"===a.key&&j()};return window.addEventListener("keydown",a),document.body.style.overflow="hidden",()=>{window.removeEventListener("keydown",a),document.body.style.overflow="auto"}},l=[j],w[2]=j,w[3]=r,w[4]=l):(r=w[3],l=w[4]),(0,s.useEffect)(r,l),w[5]!==S?(o=a=>{a.stopPropagation();let e=S+.1*(a.deltaY<0?1:-1)*S;P(e=Math.min(Math.max(1,e),5)),1===e&&C({x:0,y:0})},w[5]=S,w[6]=o):o=w[6];let A=o;w[7]!==S?(m=a=>{a.stopPropagation(),M.current||(1===S?P(2.5):(P(1),C({x:0,y:0})))},w[7]=S,w[8]=m):m=w[8];let K=m;w[9]!==D||w[10]!==S?(d=a=>{S<=1||(a.preventDefault(),a.stopPropagation(),L(!0),M.current=!1,N.current={x:a.clientX-D.x,y:a.clientY-D.y})},w[9]=D,w[10]=S,w[11]=d):d=w[11];let E=d;w[12]!==B||w[13]!==S?(p=a=>{B&&!(S<=1)&&(a.preventDefault(),M.current=!0,C({x:a.clientX-N.current.x,y:a.clientY-N.current.y}))},w[12]=B,w[13]=S,w[14]=p):p=w[14];let R=p;w[15]===Symbol.for("react.memo_cache_sentinel")?(u=()=>{L(!1)},w[15]=u):u=w[15];let H=u;if(!f)return null;w[16]===Symbol.for("react.memo_cache_sentinel")?(g={zIndex:9999},w[16]=g):g=w[16],w[17]!==j?(c=a=>{a.stopPropagation(),j()},w[17]=j,w[18]=c):c=w[18],w[19]===Symbol.for("react.memo_cache_sentinel")?(k=(0,e.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 24 24",strokeWidth:2.5,stroke:"currentColor",className:"w-8 h-8",children:(0,e.jsx)("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M6 18L18 6M6 6l12 12"})}),w[19]=k):k=w[19],w[20]!==c?(b=(0,e.jsx)("button",{onClick:c,className:"absolute top-4 right-4 z-50 text-white/80 hover:text-white bg-black/40 hover:bg-black/60 rounded-full p-2 transition-colors cursor-pointer",title:"Close (Esc)",children:k}),w[20]=c,w[21]=b):b=w[21];let G=`translate(${D.x}px, ${D.y}px) scale(${S})`,I=1===S?"zoom-in":B?"grabbing":"grab",U=B?"none":"transform 0.1s ease-out";w[22]!==G||w[23]!==I||w[24]!==U?(h={transform:G,cursor:I,transition:U},w[22]=G,w[23]=I,w[24]=U,w[25]=h):h=w[25],w[26]!==T||w[27]!==K||w[28]!==E||w[29]!==f||w[30]!==h?(x=(0,e.jsx)("div",{className:"relative w-full h-full flex items-center justify-center p-4",children:(0,e.jsx)("img",{src:f,alt:T,onMouseDown:E,onClick:K,style:h,className:"max-w-full max-h-screen object-contain shadow-2xl rounded-md select-none",draggable:!1})}),w[26]=T,w[27]=K,w[28]=E,w[29]=f,w[30]=h,w[31]=x):x=w[31];let V=1===S?"Scroll or Click to Zoom":"Drag to Move • Click to Reset";return w[32]!==V?(y=(0,e.jsx)("div",{className:"absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/60 text-white px-4 py-1.5 rounded-full text-sm pointer-events-none backdrop-blur-md select-none border border-white/10",children:V}),w[32]=V,w[33]=y):y=w[33],w[34]!==A||w[35]!==j||w[36]!==R||w[37]!==b||w[38]!==x||w[39]!==y?(v=(0,e.jsxs)("div",{style:g,className:"fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center overflow-hidden animate-in fade-in duration-200",onClick:j,onWheel:A,onMouseUp:H,onMouseLeave:H,onMouseMove:R,children:[b,x,y]}),w[34]=A,w[35]=j,w[36]=R,w[37]=b,w[38]=x,w[39]=y,w[40]=v):v=w[40],v}var p=a.i(9021),u=a.i(80064),g=a.i(74780),c=a.i(42554);let k=g.StyleSheet.create({page:{paddingTop:35,paddingBottom:65,paddingHorizontal:35,fontFamily:"Helvetica",fontSize:10,color:"#334155"},header:{marginBottom:20,borderBottomWidth:2,borderBottomStyle:"solid",borderBottomColor:"#0284c7",paddingBottom:10},headerTitle:{fontSize:20,color:"#0284c7",textTransform:"uppercase",fontWeight:"bold",textAlign:"center"},section:{marginBottom:15},topicTitle:{fontSize:14,fontWeight:"bold",color:"#0f172a",marginBottom:8,marginTop:10,backgroundColor:"#f1f5f9",padding:6,borderRadius:4},contentBlock:{marginBottom:8},subTopicTitle:{fontSize:12,fontWeight:"bold",color:"#334155",marginTop:8,marginBottom:4,marginLeft:15},subContentBlock:{marginBottom:6,marginLeft:15},subSubTopicTitle:{fontSize:11,fontWeight:"bold",color:"#475569",marginTop:6,marginBottom:2,marginLeft:30},subSubContentBlock:{marginBottom:4,marginLeft:30},paragraph:{marginBottom:6,textAlign:"justify",lineHeight:1},listContainer:{marginLeft:14,marginBottom:4},listItem:{flexDirection:"row",marginBottom:1},bulletBox:{width:18,alignItems:"flex-end",marginRight:6},bulletText:{fontSize:10,fontWeight:"bold",lineHeight:1.5},listItemContent:{flex:1,lineHeight:1.5},bold:{fontFamily:"Helvetica-Bold"},italic:{fontFamily:"Helvetica-Oblique"},boldItalic:{fontFamily:"Helvetica-BoldOblique"},link:{color:"#2563eb",textDecoration:"underline"},textXs:{fontSize:8},textSm:{fontSize:9},textBase:{fontSize:10},textLg:{fontSize:12},textXl:{fontSize:14},text2xl:{fontSize:18},text3xl:{fontSize:24},text4xl:{fontSize:30},text5xl:{fontSize:36},textRed500:{color:"#ef4444"},textGreen400:{color:"#05df72"},textBlue500:{color:"#3b82f6"},textOrange400:{color:"#fb923c"},textGray500:{color:"#6b7280"},imageContainer:{marginVertical:10,alignItems:"center"},image:{width:"100%",maxHeight:300,objectFit:"contain",borderWidth:1,borderStyle:"solid",borderColor:"#e2e8f0"},imageCaption:{fontSize:8,color:"#64748b",fontStyle:"italic",marginTop:4,textAlign:"center"},videoBox:{padding:8,backgroundColor:"#f1f5f9",borderWidth:1,borderStyle:"dashed",borderColor:"#94a3b8",borderRadius:4,alignItems:"center",justifyContent:"center",marginBottom:10},videoText:{fontFamily:"Helvetica-Bold",fontSize:10,color:"#0f172a",textAlign:"center"},pageNumber:{position:"absolute",fontSize:9,bottom:20,left:0,right:0,textAlign:"center",color:"#94a3b8"}}),b=a=>a?a.includes("text-xs")?k.textXs:a.includes("text-sm")?k.textSm:a.includes("text-base")?k.textBase:a.includes("text-lg")?k.textLg:a.includes("text-xl")?k.textXl:a.includes("text-2xl")?k.text2xl:a.includes("text-3xl")?k.text3xl:a.includes("text-4xl")?k.text4xl:a.includes("text-5xl")?k.text5xl:{}:{},h=a=>a?a.includes("text-red-500")?k.textRed500:a.includes("text-green-400")?k.textGreen400:a.includes("text-green-400")?k.textGreen600:a.includes("text-blue-500")||a.includes("text-blue-400")?k.textBlue500:a.includes("text-orange-400")?k.textOrange400:a.includes("text-gray-500")?k.textGray500:{}:{},x=a=>Array.from(a).map((a,t)=>{if("#text"===a.nodeName)return(0,e.jsx)(c.Text,{children:a.textContent},t);let i="";a.getAttribute&&(i=a.getAttribute("class")||"");let n="STRONG"===a.nodeName||"B"===a.nodeName||i.includes("font-bold"),r="EM"===a.nodeName||"I"===a.nodeName||i.includes("italic"),l=i.includes("underline"),s="A"===a.nodeName,o=b(i),m=h(i),d=[];if(Object.keys(o).length>0&&d.push(o),Object.keys(m).length>0&&d.push(m),n&&r?d.push(k.boldItalic):n?d.push(k.bold):r&&d.push(k.italic),l&&d.push({textDecoration:"underline"}),s){let i=a.getAttribute("href");return(0,e.jsx)(c.Link,{src:i,style:[k.link,...d],children:x(a.childNodes)},t)}return a.childNodes&&a.childNodes.length>0?(0,e.jsx)(c.Text,{style:d,children:x(a.childNodes)},t):(0,e.jsx)(c.Text,{style:d,children:a.textContent},t)}),y=(a,t=!1)=>a.map((a,i)=>{if("P"===a.nodeName){let n="";a.getAttribute&&(n=a.getAttribute("class")||"");let r=n.includes("font-bold"),l=n.includes("underline"),s=b(n),o=h(n),m=t?{...k.paragraph,marginBottom:0}:k.paragraph,d=[r?k.bold:{},l?{textDecoration:"underline"}:{},s,o];return(0,e.jsx)(c.View,{style:m,children:(0,e.jsx)(c.Text,{style:d,children:x(a.childNodes)})},i)}if(["STRONG","B","EM","I","SPAN","U"].includes(a.nodeName)){let n=t?{...k.paragraph,marginBottom:0}:k.paragraph;return(0,e.jsx)(c.View,{style:n,children:(0,e.jsx)(c.Text,{children:x([a])})},i)}if("UL"===a.nodeName||"OL"===a.nodeName){let n="";a.getAttribute&&(n=a.getAttribute("class")||""),!n&&a.className&&"string"==typeof a.className&&(n=a.className);let r="OL"===a.nodeName||n.includes("list-decimal")||n.includes("list-[lower-alpha]")||n.includes("list-lower-alpha"),l=n.includes("list-[lower-alpha]")||n.includes("list-lower-alpha"),s=Array.from(a.children),o=t?{...k.listContainer,marginBottom:0,marginTop:0}:k.listContainer;return(0,e.jsx)(c.View,{style:o,children:s.map((a,t)=>{let i="•";return r&&(i=l?`${String.fromCharCode(97+t)}.`:`${t+1}.`),(0,e.jsxs)(c.View,{style:k.listItem,children:[(0,e.jsx)(c.View,{style:k.bulletBox,children:(0,e.jsx)(c.Text,{style:k.bulletText,children:i})}),(0,e.jsx)(c.View,{style:k.listItemContent,children:y(Array.from(a.childNodes),!0)})]},t)})},i)}if("DIV"===a.nodeName){let n=a.querySelector("img");if(n){let t=n.getAttribute("src"),r=n.getAttribute("alt")||"",l=t.startsWith("/")&&1?`${window.location.origin}${t}`:t,s=null,o=a.getAttribute("style");if(o){let a=o.match(/width:\s*([^;]+)/i);a&&(s=a[1].trim())}return(0,e.jsxs)(c.View,{style:k.imageContainer,wrap:!1,children:[(0,e.jsx)(c.Image,{src:l,style:[k.image,s?{width:s}:{}],alt:r}),r&&(0,e.jsx)(c.Text,{style:k.imageCaption,children:r})]},i)}return(0,e.jsx)(c.View,{children:y(Array.from(a.childNodes),t)},i)}if("IMG"===a.nodeName){let t=a.getAttribute("src"),n=a.getAttribute("alt")||"",r=t.startsWith("/")&&1?`${window.location.origin}${t}`:t;return(0,e.jsxs)(c.View,{style:k.imageContainer,wrap:!1,children:[(0,e.jsx)(c.Image,{src:r,style:k.image,alt:n}),n&&(0,e.jsx)(c.Text,{style:k.imageCaption,children:n})]},i)}if("IFRAME"===a.nodeName)return(0,e.jsx)(c.View,{style:k.videoBox,wrap:!1,children:(0,e.jsx)(c.Text,{style:k.videoText,children:"Video hanya bisa dilihat di website"})},i);if("#text"===a.nodeName&&a.textContent.trim()){let n=t?{...k.paragraph,marginBottom:0}:k.paragraph;return(0,e.jsx)(c.Text,{style:n,children:a.textContent},i)}return null}),v=a=>{let i,n,r,l=(0,t.c)(6),{htmlContent:s}=a;if(l[0]!==s){let a=Array.from(new DOMParser().parseFromString(s,"text/html").body.childNodes);i=c.View,n=y(a),l[0]=s,l[1]=i,l[2]=n}else i=l[1],n=l[2];return l[3]!==i||l[4]!==n?(r=(0,e.jsx)(i,{children:n}),l[3]=i,l[4]=n,l[5]=r):r=l[5],r},w=a=>{let i=(0,t.c)(11),{block:n}=a;if("text"===n.type){let a;return i[0]!==n.content?(a=(0,e.jsx)(v,{htmlContent:n.content}),i[0]=n.content,i[1]=a):a=i[1],a}if("image"===n.type){let a,t,r,l=n.src.startsWith("/")&&1?`${window.location.origin}${n.src}`:n.src,s=n.alt||"Tutorial Image";return i[2]!==l||i[3]!==s?(a=(0,e.jsx)(c.Image,{src:l,style:k.image,alt:s}),i[2]=l,i[3]=s,i[4]=a):a=i[4],i[5]!==n.alt?(t=n.alt&&(0,e.jsx)(c.Text,{style:k.imageCaption,children:n.alt}),i[5]=n.alt,i[6]=t):t=i[6],i[7]!==a||i[8]!==t?(r=(0,e.jsxs)(c.View,{style:k.imageContainer,wrap:!1,children:[a,t]}),i[7]=a,i[8]=t,i[9]=r):r=i[9],r}if("video"===n.type){let a;return i[10]===Symbol.for("react.memo_cache_sentinel")?(a=(0,e.jsx)(c.View,{style:k.videoBox,wrap:!1,children:(0,e.jsx)(c.Text,{style:k.videoText,children:"Video hanya bisa dilihat di website"})}),i[10]=a):a=i[10],a}return null},f=a=>{let i,n,r=(0,t.c)(7),{category:l,topics:s}=a;if(r[0]!==l||r[1]!==s){let a;r[3]!==l?(a=(a,t)=>{let i=`${t+1}.`;return(0,e.jsxs)(c.Page,{size:"A4",style:k.page,children:[(0,e.jsx)(c.View,{style:k.header,fixed:!0,children:(0,e.jsxs)(c.Text,{style:k.headerTitle,children:["User Guide: ",l]})}),(0,e.jsxs)(c.View,{style:k.section,children:[(0,e.jsxs)(c.Text,{style:k.topicTitle,children:[i," ",a.title]}),(0,e.jsx)(c.View,{style:k.contentBlock,children:a.blocks?.map(T)}),a.subTopics?.map((a,t)=>{let n=`${i}${t+1}.`;return(0,e.jsxs)(c.View,{style:k.subContentBlock,children:[(0,e.jsxs)(c.Text,{style:k.subTopicTitle,children:[n," ",a.title]}),a.blocks?.map(j),a.subSubTopics?.map((a,t)=>{let i=`${n}${t+1}.`;return(0,e.jsxs)(c.View,{style:k.subSubContentBlock,children:[(0,e.jsxs)(c.Text,{style:k.subSubTopicTitle,children:[i," ",a.title]}),a.blocks?.map(S)]},a.id)})]},a.id)})]}),(0,e.jsx)(c.Text,{style:k.pageNumber,render:P,fixed:!0})]},a.id)},r[3]=l,r[4]=a):a=r[4],i=s.map(a),r[0]=l,r[1]=s,r[2]=i}else i=r[2];return r[5]!==i?(n=(0,e.jsx)(c.Document,{children:i}),r[5]=i,r[6]=n):n=r[6],n};function T(a,t){return(0,e.jsx)(w,{block:a},t)}function j(a,t){return(0,e.jsx)(w,{block:a},t)}function S(a,t){return(0,e.jsx)(w,{block:a},t)}function P(a){let{pageNumber:e,totalPages:t}=a;return`${e} / ${t}`}let D=[{id:"planner-intro",category:"planner",title:"Pembukaan",blocks:[{type:"text",content:`<p><em>Transportation Management System </em> (TMS) adalah solusi untuk memudahkan pengelolaan transportasi di perusahaan. Berikut ini adalah beberapa manfaat untuk <em>planner</em> saat menggunakan TMS:</p>
        <ul <ul class="list-decimal pl-5 space-y-2 mt-2">
          <li>
              <p class="font-bold">Optimasi Rute & Penjadwalan</p>
              <p>Sistem membantu merencanakan rute dan jadwal terbaik untuk menghemat waktu dan biaya bahan bakar.</p>
          </li>
          <li>
              <p class="font-bold">Monitoring Status Pengiriman</p>
              <p>Dapat melihat status pengiriman secara <em>real-time</em> sehingga mudah mengatur prioritas dan merespons kendala di lapangan.</p>
          </li>
          <li>
              <p class="font-bold">Kemudahan Koordinasi</p>
              <p>Semua data (<em>driver</em>, kendaraan, rute, pelanggan) terpusat di satu <em>dashboard</em> sehingga komunikasi dan pengelolaan lebih efisien.</p>
          </li>
        </ul>`},{type:"text",content:`<p>TMS di Pangan Lestari menggunakan <strong>MileApp</strong>. Berikut ini cara untuk masuk dan pengaturan awal di aplikasi TMS:</p>
        <ul class="list-decimal pl-5 space-y-2 mt-2">
          <li>
            <p class="font-bold underline mb-2">Masuk (<em>Login</em>)</p>     
            <p>Untuk mengakses aplikasi, <em>planner</em> harus masuk ke dalam aplikasi terlebih dahulu. Berikut caranya:</p>     
            <ol class="list-[lower-alpha] pl-5 space-y-2 mt-2">
              <li>
                <p>Buka tautan berikut: <a href="https://web.mile.app/login" target="_blank"  class='underline text-blue-400'>https://web.mile.app/login</a>
                </p>
              </li>
              <li>
                <p>Masukkan surel dan kata sandi yang sudah diberikan oleh admin. Jika belum ada, <strong>silahkan hubungi admin</strong>.</p>
                <div style="margin-top: 10px; margin-bottom: 10px; width: 55%;" class="mx-auto">
                    <img src="/images/tutorial/planner/login.png" alt="Tampilan Login" style="width: 100%; border-radius: 4px;" />
                </div>
              </li>
            </ol>
          </li>
          <li>
            <p class="font-bold underline mb-2">Pengaturan (<em>Setting</em>)</p>         
            <p>Bahasa yang digunakan dalam aplikasi ini dapat diubah sesuai dengan kebutuhan. </p>
            <p class='underline mb-2'>Perhatikan video berikut ini:</p>
            <div style="margin-top: 10px; margin-bottom: 10px;">
              <iframe 
                width="100%" 
                height="450" 
                src="https://www.youtube.com/embed/kV_hDSno59A" 
                title="YouTube video player" 
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
              </iframe>
            </div>
            <p>Berikut ini penjelasannya:</p>
            <ol class="list-[lower-alpha] pl-5 space-y-2 mt-2">
              <li>
                <p>Tekan ikon profil di pojok kanan atas. Lalu, pilih <em>Profile</em>.</p>
                <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                    <img src="/images/tutorial/planner/setting-1.png" alt="Pengaturan Profil" style="width: 100%; border-radius: 4px;" />
                </div>
              </li>
              <li>
                <p>Pada bagian Bahasa (<em>Language</em>), pilih bahasa yang diinginkan. Lalu tekan tombol Simpan (<em>Save</em>)</p>
                <div style="margin-top: 10px; margin-bottom: 10px; width: 55%;" class="mx-auto">
                    <img src="/images/tutorial/planner/setting-2.png" alt="Pilih Bahasa" style="width: 100%; border-radius: 4px;" />
                </div>
              </li>
            </ol>
          </li>
        </ul>
        `}]},{id:"task-management",category:"planner",title:"Tugas (Task)",blocks:[{type:"text",content:'<p><strong>Menu Tugas</strong> (<em>Task</em>) adalah pusat kendali untuk mengelola tugas, mulai dari penambahan tugas secara manual sampai dengan export laporan task. Selain itu, pada halaman ini bisa memantau tugas yang sedang berjalan (<span class="italic">real-time</span>).</p>'},{type:"image",src:"/images/tutorial/planner/task-menu.png",alt:"Menu Tugas"},{type:"text",content:`<p>Berikut ini penjelasannya:</p>
          <ol class="list-decimal pl-5 space-y-2 mt-2">
            <li>
                <p class="font-bold">Menu <em>Task</em></p>
                <p>Menu untuk mengelola tugas seperti menambah, menyunting, dan menghapus.</p>
            </li>
            <li>
                <p class="font-bold">Submodul <em>Tracking</em></p>
                <p>Menu untuk memonitor task dan lokasi tiap <em>driver</em> (<em>driver</em>) secara <em>real-time</em>.</p>
            </li>
            <li>
                <p class="font-bold">Submodul <em>Schedule</em></p>
                <p>Menu untuk mengelola jadwal pengiriman.</p>
            </li>
            <li>
                <p class="font-bold">Submodul <em>Gallery</em> </p>
                <p>Menu untuk melihat <em>Proof of Delivery</em> (POD) berupa foto yang sudah dilakukan oleh <em>driver</em>.</p>
            </li>
            <li>
                <p class="font-bold">Daftar Hub</p>
                <p>Daftar hub yang aktif</p>
            </li>           
            <li>
                <p class="font-bold">Filter</p>
                <p>Filter tugas berdasarkan status, nama <em>assignee</em>, nama alur (<em>flow</em>), tanggal mulai dan selesai tugas, serta filter manual.</p>
            </li>
            <li>
                <p class="font-bold"><em>New Task</em></p>
                <p>Tombol untuk membuat tugas baru secara manual.</p>
            </li>
            <li>
                <p class="font-bold"><em>Export Task</em></p>
                <p>Tombol untuk <em>export</em> laporan task dalam bentuk excel.</p>
            </li>
            <li>
                <p class="font-bold"><em>Action Task</em></p>
                <p>Tombol untuk mengelola tugas secara bersamaan.</p>
            </li>
            <li>
                <p class="font-bold">Kolom <em>Flow</em></p>
                <p>Kolom berisikan alur yang digunakan untuk tugas.</p>
            </li>
            <li>
                <p class="font-bold">Kolom <em>Title</em></p>
                <p>Kolom berisikan nama <em>customer</em>, id <em>customer</em>, dan id lokasi.</p>
            </li>
            <li>
                <p class="font-bold">Kolom <em>Content</em></p>
                <p>Kolom berisikan nomor faktur.</p>
            </li>
            <li>
                <p class="font-bold">Kolom Label</p>
                <p>Kolom berisikan status pengiriman.</p>
            </li>
            <li>
                <p class="font-bold">Kolom <em>Start Time</em></p>
                <p>Kolom berisikan tanggal tugas bisa dikerjakan.</p>
            </li>
            <li>
                <p class="font-bold">Kolom Status</p>
                <p>Kolom berisikan status tugas.</p>
            </li>
            <li>
                <p class="font-bold">Kolom <em>Assignee</em></p>
                <p>Kolom berisikan data <em>driver</em> yang akan menjalankan tugas.</p>
            </li>
            <li>
                <p class="font-bold">Kolom <em>Action</em></p>
                <p>Kolom berisikan tombol untuk mengelola tugas.</p>
            </li>            
          </ol>`}],subTopics:[{id:"task-create",title:"Buat Tugas",blocks:[{type:"text",content:"<p>Pada bagian ini akan dijelaskan cara untuk membuat tugas baru. Penambahan tugas baru di <strong>MileApp</strong> dapat dilakukan dengan dua cara, yaitu <em>import</em> file Excel dari <strong>Acumatica</strong> dan <em>input</em> manual. Berikut ini penjelasan untuk masing-masing cara penambahan tugas baru</p>"},{type:"text",content:`<p class='font-bold text-2xl underline mb-2'><em>Import</em> dari Acumatica</p>
            <p>Penambahan tugas baru dapat dilakukan dengan menggunakan <em>import</em> file Excel dari <strong>Acumatica</strong>.</p>
            <p class='underline mb-2'>Perhatikan video berikut ini:</p>
                <div style="margin-top: 10px; margin-bottom: 10px;">
                  <iframe 
                    width="100%" 
                    height="450" 
                    src="https://www.youtube.com/embed/g7rEVfviOQ8" 
                    title="YouTube video player" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                  </iframe>
                </div>
                <p>Berikut ini penjelasannya:</p>
                <ul class="list-decimal pl-5 space-y-2 mt-2">
                <li>
                  <p>Buka menu <span class='italic underline'>Order Template TMS Report</span> di <strong>Acumatica</strong>.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 50%;" class="mx-auto">
                      <img src="/images/tutorial/planner/acumatica-1.png" alt="Order Template TMS Report" style="width: 100%; border-radius: 4px;" />
                  </div>
                </li>
                <li>
                  <p>Sesuaikan filter yang diperlukan, yaitu lokasi cabang, tanggal mulai, tanggal selesai, gudang, dan tipe penyimpanan. Lalu tekan tombol <em>Run Report</em>.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 80%;" class="mx-auto">
                      <img src="/images/tutorial/planner/acumatica-2.png" alt="Pengaturan Laporan" style="width: 100%; border-radius: 4px;" />
                  </div>
                </li>
                <li>
                  <p>Tekan tombol <em>Export</em>, lalu pilih Excel. Tunggu hingga proses unduh selesai.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                      <img src="/images/tutorial/planner/acumatica-3.png" alt="Unduh Laporan" style="width: 100%; border-radius: 4px;" />
                  </div>
                </li>
                <li>
                  <p style="margin-bottom: 15px;">Berdasarkan hasil file excel tersebut, periksa tiap kolom yang tersedia untuk memastikan tidak ada data yang kosong. Data yang kosong dapat <strong>diisikan sementara</strong> oleh <em>planner</em> dan <strong>harus dilaporkan</strong> supaya master data  dapat diperbarui.</p>
                  <div style="width: 100%;" class="mx-auto">
                      <img 
                          src="/images/tutorial/planner/acumatica-4.png" 
                          alt="Periksa Data" 
                          style="width: 100%; border-radius: 4px; border: 1px solid #e2e8f0;" 
                      />
                  </div>
              </li>
              </ul>
              <p class="my-2">Setelah selesai di-<em>export</em>, maka data itu harus diunggah ke dalam <strong>MileApp</strong>.</p>
              <p class='underline mb-2'>Perhatikan video berikut ini:</p>
              <div style="margin-bottom: 15px;">
                <iframe 
                  width="100%" 
                  height="450" 
                  src="https://www.youtube.com/embed/hZM4vlAiVEw" 
                  title="Tutorial Cek Data Kosong" 
                  frameborder="0" 
                  allowfullscreen
                  style="border-radius: 8px;">
                </iframe>
              </div>
              <p>Berikut ini penjelasannya:</p>     
              <ul class="list-decimal pl-5 space-y-2 mt-2">
                <li>            
                  <p>Di <strong>MileApp</strong>, tekan menu <span class='italic underline'>Custom Upload Delivery</span>.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 60%;" class="mx-auto">
                      <img src="/images/tutorial/planner/cud-1.png" alt="Custom Upload Delivery" style="width: 100%; border-radius: 4px;" />
                  </div>
                </li>
                <li>
                  <p>Di menu ini, pilih hub sesuai lokasi cabang, pilih alur <span class = 'italic'>Delivery</span>, lalu unggah file Excel yang sudah di-<em>export</em>.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                      <img src="/images/tutorial/planner/cud-2.png" alt="Pengaturan" style="width: 100%; border-radius: 4px;" />
                  </div>
                </li>
                <li>
                  <p>Tekan tombol <em>Upload</em> dan tunggu sampai prosesnya selesai. Setelah itu, muncul tabel dari hasil pemrosesan. Jika masih ada kesalahan pada data yang diunggah, maka <strong>lakukan perbaikan</strong> pada file Excel yang digunakan, lalu <strong>unggah ulang</strong> file Excel yang sudah diperbaiki.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 90%;" class="mx-auto">
                      <img src="/images/tutorial/planner/cud-3.png" alt="Unggah Data" style="width: 100%; border-radius: 4px;" />
                  </div>
                </li>
                <li>
                  <p>Tekan tombol <em>Submit</em> dan tunggu sampai prosesnya selesai. Setelah itu, akan muncul notifikasi bahwa data telah berhasil ataupun gagal diunggah.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 90%;" class="mx-auto">
                      <img src="/images/tutorial/planner/cud-4.png" alt="Submit Data" style="width: 100%; border-radius: 4px;" />
                  </div>
                </li>
              </ul>
              `},{type:"text",content:`<p class='font-bold text-2xl underline mb-2'>Input Manual</p>
            <p>Selain menggunakan <em>import</em> file Excel dari <strong>Acumatica</strong>, penambahan tugas baru dapat dilakukan dengan cara <em>input</em> manual. Proses ini hanya dilakukan <strong>jika dibutuhkan</strong>, sehingga <em>planner</em> tetap mengutamakan penggunaan <em>import</em> file Excel.</p>
            <p class='underline mb-2'>Perhatikan video berikut ini:</p>
                <div style="margin-top: 10px; margin-bottom: 10px;">
                  <iframe 
                    width="100%" 
                    height="450" 
                    src="https://www.youtube.com/embed/YDcbmhUpZlg" 
                    title="YouTube video player" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                  </iframe>
                </div>
                <p>Berikut ini penjelasannya:</p>
                <ul class="list-decimal pl-5 space-y-2 mt-2">
                <li>
                  <p>Tekan tombol <em>New</em>.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                      <img src="/images/tutorial/planner/add-task-1.png" alt="Tombol New" style="width: 100%; border-radius: 4px;" />
                  </div>
                </li>
                <li>
                  <p>Isikan semua data pada kolom yang tersedia. Kolom dengan bertanda bintang (<span class='font-bold text-red-500'>*</span>) <strong>wajib diisikan</strong>. Lalu, tekan tombol <em>Submit</em>. </p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 60%;" class="mx-auto">
                      <img src="/images/tutorial/planner/add-task-2.png" alt="Jendela Tambah Tugas" style="width: 100%; border-radius: 4px;" />
                  </div>
                </li>
              </ul>
              `}]},{id:"task-action",title:"Kelola Tugas",blocks:[{type:"text",content:'<p>Pada bagian ini akan dijelaskan cara untuk mengelola tugas, mulai dari melihat (<span class="italic">view</span>), mengubah (<span class="italic">edit</span>), menghapus (<span class="italic">delete</span>), serta melakukan (<span class="italic">do</span>) tugas. Tombol aksi ini bisa dilakukan per tugas dan secara massal. Berikut ini penjelasan untuk masing-masing pengelolaan.</p>'},{type:"text",content:`<p class='font-bold text-2xl underline mb-2'>Kelola Per Tugas</p>
            <p>Setiap baris tugas yang sudah tersimpan dapat dikelola oleh <em>planner</em> dengan menggunakan beberapa tombol aksi (<em>action</em>).</p>
            <p class='underline mb-2'>Perhatikan video berikut ini:</p>
              <div style="margin-top: 10px; margin-bottom: 10px;">
                <iframe 
                  width="100%" 
                  height="450" 
                  src="https://www.youtube.com/embed/sbLs5Do8J3Q" 
                  title="YouTube video player" 
                  frameborder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowfullscreen>
                </iframe>
              </div>
            `},{type:"text",content:`
            <ul class="list-decimal pl-5 space-y-2 mt-2 section-list">
              <li>
                <p class="section-title font-bold underline mb-2">Lihat Tugas (<em>View Task</em>)</p>     
                <p>Melalui tombol <em>View</em>, pengguna dapat melihat informasi lengkap terkait tugas yang dipilih. Berikut caranya:</p>     
                <ol class="list-[lower-alpha] pl-5 space-y-2 mt-2">
                  <li>
                    <p>Tekan tombol <em>View Task</em> (nomor 1).</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                        <img src="/images/tutorial/planner/action.png" alt="Lokasi Tombol View" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Saat muncul jendela <em>View Task</em>, terdapat informasi lengkap yang terkait dengan tugas tersebut.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 90%;" class="mx-auto">
                        <img src="/images/tutorial/planner/action-view.png" alt="Jendela View" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>  
                </ol>
              </li>
              <li>
                <p class="section-title font-bold underline mb-2">Sunting Tugas (<em>Edit Task</em>)</p>     
                <p>Melalui tombol <em>Edit</em>, <em>planner</em> dapat mengubah informasi pada tugas yang dipilih. Tombol <em>Edit Task</em> hanya muncul pada tugas dengan status <span class='font-bold italic'>Unassigned</span> atau <span class='font-bold italic'>Ongoing</span>. Berikut caranya:</p>      
                <ol class="list-[lower-alpha] pl-5 space-y-2 mt-2">
                  <li>
                    <p>Tekan tombol <em>Edit</em> (nomor 2).</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                        <img src="/images/tutorial/planner/action.png" alt="Lokasi Tombol Edit" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Saat muncul jendela <em>Edit Task</em>, lakuakan perubahan sesuai kebutuhan. Kolom dengan bertanda bintang (<span class='font-bold text-red-500'>*</span>) <strong>wajib diisikan</strong>. Tekan tombol <em>Submit</em> untuk menyimpan perubahan dan tekan tombol <em>Cancel</em> untuk membatalkan. </p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 60%;" class="mx-auto">
                        <img src="/images/tutorial/planner/action-edit.png" alt="Jendela Edit" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                </ol>
              </li>
              <li>
                <p class="section-title font-bold underline mb-2">Hapus Tugas (<em>Delete Task</em>)</p>     
                <p>Melalui tombol <em>Delete</em>, pengguna dapat menghapus tugas yang dipilih. Tombol <em>Delete Task</em> hanya muncul pada tugas dengan status <span class='font-bold italic'>Unassigned</span> atau <span class='font-bold italic'>Ongoing</span>. Berikut caranya:</p>      
                <ol class="list-[lower-alpha] pl-5 space-y-2 mt-2">
                  <li>
                    <p>Tekan tombol <em>Delete Task</em> (nomor 3).</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                        <img src="/images/tutorial/planner/action.png" alt="Lokasi Tombol Delete" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Muncul jendela konfirmasi. Tekan tombol <em>Delete</em> untuk menghapus data dan tekan tombol <em>Cancel</em> untuk membatalkan. Tugas yang sudah terhapus <strong>tidak dapat dikembalikan</strong>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 60%;" class="mx-auto">
                        <img src="/images/tutorial/planner/action-delete.png" alt="Konfirmasi Delete" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                </ol>
              </li>
              <li>
                <p class="section-title font-bold underline mb-2">Lakukan Tugas (<em>Do Task</em>)</p>     
                <p>Melalui tombol <em>Do Task</em>, pengguna dapat memulai dan menjalankan tugas yang dipilih. Tombol <em>Do Task</em> hanya muncul jika <em>planner</em> <strong>menambahkan nama akunnya</strong> pada tugas tersebut. Aksi ini digunakan saat ingin menyelesaikan tugas yang sudah diberikan kepada <em>driver</em> tanpa harus menggunakan akun dari <em>driver</em> tersebut. Berikut caranya:</p>      
                <ol class="list-[lower-alpha] pl-5 space-y-2 mt-2">
                  <li>
                    <p>Tekan tombol <em>Do Task</em> (nomor 4).</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                        <img src="/images/tutorial/planner/action.png" alt="Lokasi Tombol Do" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Setelah ditekan, maka akan muncul jendela <em>Do Task</em>. Kerjakan tugas tersebut dengan mengisikan kolom yang tersedia sesuai dengan alur yang digunakan hingga selesai.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 60%;" class="mx-auto">
                        <img src="/images/tutorial/planner/action-do.png" alt="Jendela Do Task" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                </ol>
              </li>
            </ul>`},{type:"text",content:`<p class='font-bold text-2xl underline mb-2'>Kelola Massal</p>
            <p>Aksi untuk tugas yang tersedia dapat dilakukan secara massal (<em>bulk</em>). Aksi ini hanya bisa dilakukan pada task dengan status<span class='font-bold italic'>Unassigned</span> atau <span class='font-bold italic'>Ongoing</span>.</p>
            <p class='underline mb-2'>Perhatikan video berikut ini:</p>
              <div style="margin-top: 10px; margin-bottom: 10px;">
                <iframe 
                  width="100%" 
                  height="450" 
                  src="https://www.youtube.com/embed/H9-5XqYDpXY" 
                  title="YouTube video player" 
                  frameborder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowfullscreen>
                </iframe>
              </div>
            `},{type:"text",content:`
            <ul class="list-decimal pl-5 space-y-2 mt-2 section-list">
              <li>
                <p class="section-title font-bold underline mb-2">Sunting Waktu (<em>Edit Time</em>)</p>     
                <p>Melalui tombol <em>Edit Time</em>, <em>planner</em> dapat mengubah waktu aktif dan selesainya dari tugas yang dipilih secara bersamaan. Berikut caranya:</p>     
                <ol class="list-[lower-alpha] pl-5 space-y-2 mt-2">
                  <li>
                    <p>Pilih tugas yang ingin diubah waktunya, lalu tekan tombol <em>Action</em>. Tekan tombol <em>Edit Time</em> (nomor 3).</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                        <img src="/images/tutorial/planner/action-bulk.png" alt="Lokasi Tombol Edit Time" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Saat muncul jendela <em>Edit Time</em>, lakukan perubahan jam mulai dan selesai sebagai rentang waktu aktifnya tugas tersebut. Tekan tombol <em>Submit</em> untuk menyimpan perubahan dan tekan tombol <em>Cancel</em> untuk membatalkan.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 70%;" class="mx-auto">
                        <img src="/images/tutorial/planner/bulk-time.png" alt="Jendela Edit Time" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                </ol>
              </li>
              <li>
                <p class="section-title font-bold underline mb-2">Tugaskan (<em>Assign</em>)</p>     
                <p>Melalui tombol <em>Assign</em>, <em>planner</em> dapat mengubah akun yang menangani tugas yang dipilih secara bersamaan. Berikut caranya:</p>     
                <ol class="list-[lower-alpha] pl-5 space-y-2 mt-2">
                  <li>
                    <p>Pilih tugas yang ingin diberikan, lalu tekan tombol <em>Action</em>. Tekan tombol <em>Assign</em> (nomor 4).</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                        <img src="/images/tutorial/planner/action-bulk.png" alt="Lokasi Tombol Assign" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Saat muncul jendela <em>Assign Task</em>, pilih nama akun yang akan menangani tugas tersebut, umumnya adalah akun <em>driver</em>. Tekan tombol <em>Submit</em> untuk menyimpan perubahan dan tekan tombol <em>Cancel</em> untuk membatalkan.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 70%;" class="mx-auto">
                        <img src="/images/tutorial/planner/bulk-assign.png" alt="Jendela Assign" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                </ol>
              </li>
              <li>
                <p class="section-title font-bold underline mb-2">Batalkan Tugas (<em>Unassign</em>)</p>     
                <p>Melalui tombol <em>Unassign</em>, <em>planner</em> dapat membatalkan tugas yang sudah diterima oleh <em>driver</em> secara bersamaan. Berikut caranya:</p>     
                <ol class="list-[lower-alpha] pl-5 space-y-2 mt-2">
                  <li>
                    <p>Pilih tugas yang ingin dibatalkan tugasnya, lalu tekan tombol <em>Action</em>. Tekan tombol <em>Unassign</em> (nomor 5).</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                        <img src="/images/tutorial/planner/action-bulk.png" alt="Lokasi Tombol Unassign" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Muncul jendela konfirmasi. Tekan tombol <em>Unassign</em> untuk membatalkan tugas dan tekan tombol <em>Cancel</em> untuk membatalkan.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 70%;" class="mx-auto">
                        <img src="/images/tutorial/planner/bulk-unassign.png" alt="Konfirmasi Unassign" style="width: 100%; border-radius: 4px;" />
                    </div>  
                  </li>
                </ol>
              </li>
              <li>
                <p class="section-title font-bold underline mb-2">Hapus (<em>Delete</em>)</p>     
                <p>Melalui tombol <em>Delete</em>, <em>planner</em> dapat menghapus tugas yang dipilih secara bersamaan. Berikut caranya:</p>     
                <ol class="list-[lower-alpha] pl-5 space-y-2 mt-2">
                  <li>
                    <p>Pilih tugas yang ingin dihapus, lalu tekan tombol <em>Action</em>. Tekan tombol <em>Delete</em> (nomor 6).</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                        <img src="/images/tutorial/planner/action-bulk.png" alt="Lokasi Tombol Delete" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Muncul jendela konfirmasi. Tekan tombol <em>Delete</em> untuk membatalkan tugas dan tekan tombol <em>Cancel</em> untuk membatalkan. Tugas yang sudah terhapus <strong>tidak dapat dikembalikan</strong>.</p> 
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 70%;" class="mx-auto">
                        <img src="/images/tutorial/planner/bulk-delete.png" alt="Konfirmasi Delete" style="width: 100%; border-radius: 4px;" />
                    </div>  
                  </li>
                </ol>
              </li>
            </ul>`}]},{id:"task-export",title:"Export Tugas",blocks:[{type:"text",content:"<p>Pada bagian ini akan dijelaskan cara untuk melakukan <em>export</em> tugas. Terdapat 2 cara untuk melakukan <em>export</em> tugas, yaitu <em>export</em> di menu Tugas dan <em>export</em> di menu <em>Import/Export</em>. Berikut ini penjelasan untuk masing-masing cara <em>export</em> tugas.</p>"},{type:"text",content:`
            <p class='font-bold text-2xl underline mb-2'>Menu Tugas</p>
            <p>Semua tugas yang telah ditambahkan di dalam <strong>MileApp</strong> dapat di-<em>export</em> dalam format Excel.</p>
            <p class='underline mb-2'>Perhatikan video berikut ini:</p>
                <div style="margin-top: 10px; margin-bottom: 10px;">
                  <iframe 
                    width="100%" 
                    height="450" 
                    src="https://www.youtube.com/embed/0G41UxEgcX0" 
                    title="YouTube video player" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                  </iframe>
                </div>
                <p>Berikut ini penjelasannya:</p>
                <ul class="list-decimal pl-5 space-y-2 mt-2">
                <li>
                  <p>Pada menu Tugas, berikan filter sesuai kebutuhan untuk menampilkan tugas yang ingin di-<em>export</em>. Tekan tombol <em>Export</em>, lalu tekan tombol <em>Export Task</em>. Tunggu hingga proses selesai.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                      <img src="/images/tutorial/planner/export-task-1.png" alt="Export di Menu Tugas" style="width: 100%; border-radius: 4px;" />
                  </div>
                </li>
                <li>
                  <p>Saat proses selesai, tekan tombol menu <em>Import/Export</em>. Pilih submenu <em>Data Export</em>. Tekan ikon unduh. Tunggu hingga proses selesai.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                      <img src="/images/tutorial/planner/export-task-2.png" alt="Unduh File" style="width: 100%; border-radius: 4px;" />
                  </div>
                </li>
              </ul>
              `},{type:"text",content:`<p class='font-bold text-2xl underline mb-2'>Menu <em>Import/Export</em></p>
            <p>Selain melalui menu Tugas, tugas-tugas tersebut dapat di-<em>export</em> melalui menu <em>Import/Export</em>.</p>
            <p class='underline mb-2'>Perhatikan video berikut ini:</p>
                <div style="margin-top: 10px; margin-bottom: 10px;">
                  <iframe 
                    width="100%" 
                    height="450" 
                    src="https://www.youtube.com/embed/Osp5zpVAHKc" 
                    title="YouTube video player" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                  </iframe>
                </div>
                <p>Berikut ini penjelasannya:</p>
                <ul class="list-decimal pl-5 space-y-2 mt-2">
                <li>
                  <p>Pada menu <em>Import/Export</em>, pilih submenu <em>Data Export</em>, lalu tekan tombol <em>New</em>.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                      <img src="/images/tutorial/planner/export-task-3.png" alt="Export di Menu Import/Export" style="width: 100%; border-radius: 4px;" />
                  </div>
                </li>
                <li>
                  <p>Pada jendela <em>Data Export</em>, di bagian tipe pilih <strong>Task/Tugas</strong> , pilih rentang tanggal tugas, dan pilih lokasi cabang. Di bagian detail, untuk tipe <em>export</em> pilih <strong>All Data</strong>, pilih alur dan status yang diinginkan, serta aktifkan semua detail data. Tekan tombol <em>Submit</em> untuk menyimpan perubahan dan tekan tombol <em>Cancel</em> untuk membatalkan. Tunggu hingga proses selesai.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 60%;" class="mx-auto">
                      <img src="/images/tutorial/planner/export-task-4.png" alt="Jendela Data Export" style="width: 100%; border-radius: 4px;" />
                  </div>
                </li>
                <li>
                  <p>Tekan ikon unduh. Tunggu hingga proses selesai.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                      <img src="/images/tutorial/planner/export-task-5.png" alt="Unduh File" style="width: 100%; border-radius: 4px;" />
                  </div>
                </li>
              </ul>
              `}]},{id:"task-tracking",title:"Lacak Tugas",blocks:[{type:"text",content:`<p>Pada bagian ini akan dijelaskan mengenai pelacakan (<em>tracking</em>) tugas, yaitu untuk memonitor tugas, mempermudah pemantauan lokasi <em>driver</em> terkini, tugas yang sedang berjalan atau sudah selesai, informasi jarak yang ditempuh, hingga perkiraan waktu tiba (ETA) dan waktu berangkat (ETD). Menu <strong>Pelacakan</strong> dapat dilihat pada menu <strong>Tugas</strong>. Selain itu, Berikut ini penjelasan untuk masing-masing aksi.</p>
            <p class='underline mb-2'>Perhatikan video berikut ini:</p>
            `},{type:"text",content:`
              <div style="margin-top: 10px; margin-bottom: 10px;">
                <iframe 
                  width="100%" 
                  height="450" 
                  src="https://www.youtube.com/embed/jGJg7hYGimM" 
                  title="YouTube video player" 
                  frameborder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowfullscreen>
                </iframe>
              </div>
              <p>Pada menu pelacakan akan muncul data pengguna, total jumlah tugas yang sedang berjalan dan sudah selesai, waktu dan jarak pengiriman. <em>Planner</em> dapat melakukan filter berdasarkan tanggal pengiriman atau nama <em>driver</em> yang menerima tugas. Selain itu, ditampilkan pula lokasi tiap <em>driver</em> secara <em>real-time</em>.</p>
              <div style="margin-top: 10px; margin-bottom: 10px; width: 85%;" class="mx-auto">
                  <img src="/images/tutorial/planner/tracking-1.png" alt="Tampilan Umum" style="width: 100%; border-radius: 4px;" />
              </div>
              `},{type:"text",content:`
              <p>Saat dipilih salah satu <em>driver</em>, akan muncul detail tugas dan lokasi <em>driver</em> tersebut. Untuk tugas yang sedang berjalan ditandai ikon berwarna <span class='text-orange-400'>oranye</span> dan tugas yang sudah selesai ditandai ikon berwarna <span class='text-green-400'>hijau</span>. Saat ikon-ikon tersebut ditekan, maka akan memunculkan detail dari tugas tersebut.</p>
              <div style="margin-top: 10px; margin-bottom: 10px; width: 85%;" class="mx-auto">
                  <img src="/images/tutorial/planner/tracking-2.png" alt="Tampilan Detail" style="width: 100%; border-radius: 4px;" />
              </div>
              `},{type:"text",content:`
              <p>Pada bagian kanan layar terdapat daftar tugas yang harus dikerjakan oleh <em>driver</em> tersebut. Ditampilkan pula urutan prediksi dan urutan aktualisasi untuk tiap tugasnya.</p>
              <div style="margin-top: 10px; margin-bottom: 10px; width: 85%;" class="mx-auto">
                  <img src="/images/tutorial/planner/tracking-3.png" alt="Daftar Tugas" style="width: 100%; border-radius: 4px;" />
              </div>
              `}]}]},{id:"routing",category:"planner",title:"Rute (Routing)",blocks:[{type:"text",content:"<p><strong>Menu Rute</strong> (<em>Routing</em>) adalah menu yang yang memungkinkan untuk melakukan perencanaan rute paling efisien untuk pengguna lapangan, baik dari segi jalur yang dilewati maupun jumlah kendaraan yang digunakan.</p>"},{type:"text",content:`<p>Di menu ini terdapat beberapa submenu untuk membantu memperoleh hasil perencanaan yang efisien dan optimal, yaitu submenu <strong>Kunjungan</strong> (<em>Visit</em>), <strong>Konfigurasi</strong> (<em>Configuration</em>), dan <strong>Hasil</strong> (<em>Result</em>)</p>
        <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
            <img src="/images/tutorial/planner/route-visit-1.png" alt="Submodul Visit" style="width: 100%; border-radius: 4px;" />
        </div>
        <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
            <img src="/images/tutorial/planner/route-conf-1.png" alt="Submodul Configuration" style="width: 100%; border-radius: 4px;" />
        </div>
        <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
            <img src="/images/tutorial/planner/route-result-1.png" alt="Submodul Result" style="width: 100%; border-radius: 4px;" />
        </div>
        `}],subTopics:[{id:"routing-visit",title:"Submenu Kunjungan",blocks:[{type:"text",content:`<p>Pada bagian ini akan dijelaskan mengenai submenu <strong>Kunjungan</strong> (<em>Visit</em>) yang digunakan sebagai pengaturan untuk tugas yang aktif pada tanggal terpilih.</p>
            <p class='underline mb-2'>Perhatikan video berikut ini:</p>`},{type:"text",content:`
              <div style="margin-top: 10px; margin-bottom: 10px;">
                <iframe 
                  width="100%" 
                  height="450" 
                  src="https://www.youtube.com/embed/A9v8--HmaTE" 
                  title="YouTube video player" 
                  frameborder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowfullscreen>
                </iframe>
              </div>
              <p>Di dalam submenu ini, ditampilkan daftar tugas yang aktif pada tanggal terpilih. <em>Planner</em> dapat melakukan filter di kolom pencarian berdasarkan nama pelanggan, id pelanggan, atau nomor faktur. Tugas-tugas tersebut dapat dinonaktifkan supaya tidak terbawa proses <em>routing</em>. Tugas yang sudah melalui proses <em>routing</em>, akan bertanda <u>truk biru</u> dengan keterangan pelat nomor kendaraan yang membawa. <em>Planner</em> dapat melihat persebaran tugas untuk memeriksa bahwa tugas tersebut berada di lokasi yang sewajarnya. Tekan tombol Optimalisasi (<em>Optimize</em>) untuk melakukan proses <em>routing</em>.</p>
              <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                  <img src="/images/tutorial/planner/route-visit-2.png" alt="Submodul Kunjungan" style="width: 100%; border-radius: 4px;" />
              </div>
            `},{type:"text",content:`
              <p>Selain filter di kolom pencarian, filter dapat dilakukan berdasarkan status tugas (<em>Unassigned</em> atau <em>Ongoing</em>), tanggal mulai, alur, dan <em>tag</em> yang digunakan dalam tugas.</p>
              <div style="margin-top: 10px; margin-bottom: 10px; width: 45%;" class="mx-auto">
                  <img src="/images/tutorial/planner/route-visit-3.png" alt="Filter Kunjungan" style="width: 100%; border-radius: 4px;" />
              </div>
            `},{type:"text",content:`
              <p>Saat menekan salah satu tugas, akan muncul detail dari tugas tersebut, yaitu nama tugas, alamat pelanggan, titik koordinat pelanggan, jam operasional pelanggan, lama kunjungan, <em>tag</em>, pengelompokan kunjungan, prioritas, tonase, dan volume barang. Data-data tersebut dapat diubah oleh <em>planner</em>, namun hanya bersifat <strong>sementara</strong>.</p>
              <div style="margin-top: 10px; margin-bottom: 10px; width: 45%;" class="mx-auto">
                  <img src="/images/tutorial/planner/route-visit-4.png" alt="Detail Tugas" style="width: 100%; border-radius: 4px;" />
              </div>
            `}]},{id:"routing-configuration",title:"Submenu Konfigurasi",blocks:[{type:"text",content:`
            <p>Pada bagian ini akan dijelaskan mengenai submenu <strong>Konfigurasi</strong> (<em>Configuration</em>) yang digunakan untuk pemilihan kendaraan dan parameter untuk menghitung rute terbaik. </p>
            <p>Semua parameter dan kendaraan yang digunakan dapat <u>diubah-ubah</u> sesuai kebutuhan untuk membandingkan antar hasilnya, sehingga proses optimalisasi ini dapat dilakukan <u>sebanyak mungkin</u> sampai menemukan hasil yang paling optimal untuk digunakan.</p>
            <p class='underline mb-2'>Perhatikan video berikut ini:</p>
            `},{type:"text",content:`
                <div style="margin-top: 10px; margin-bottom: 10px;">
                  <iframe 
                    width="100%" 
                    height="450" 
                    src="https://www.youtube.com/embed/GFM50wOW2VY" 
                    title="YouTube video player" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                  </iframe>
                </div>
                <p>Di dalam submenu ini akan dibagi menjadi beberapa bagian, yaitu pengaturan kendaraan, kecepatan, restriksi, dan <em>cross docking</em>, parameter <em>routing</em>, serta <em>geotagging</em>. </p>
                <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                    <img src="/images/tutorial/planner/route-conf-2.png" alt="Submodul Konfigurasi" style="width: 100%; border-radius: 4px;" />
                </div>
              `},{type:"text",content:`
              <ul class="list-decimal pl-5 space-y-2 mt-2 section-list">
                <li>
                  <p class="section-title font-bold underline mb-2">Pengaturan Kendaraan</p>           
                    <p>Di dalam bagian ini ditampilkan daftar kendaraan yang tersedia. Kolom pencarian berdasarkan pelat nomor kendaraan atau <em>tag</em> yang dimiliki tiap kendaraan. <em>Planner</em> hanya dapat mengubah status (aktif/non-aktif) pada kendaraan yang akan digunakan dalam proses pengiriman. <strong> Untuk menghapus atau mengubah detail kendaraan, harap hubungi admin</strong>. Kendaraan yang sudah melalui proses <em>routing</em>, akan bertanda <u>box biru</u> dengan keterangan jumlah tugas yang dikerjakan.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 45%;" class="mx-auto">
                        <img src="/images/tutorial/planner/route-conf-3.png" alt="Pengaturan Kendaraan" style="width: 100%; border-radius: 4px;" />
                    </div>
                </li>
                <li>
                  <p class='section-title font-bold underline mb-2'>Pengaturan Kecepatan, Restriksi, dan <em>Cross Docking</em></p>             
                  <p>Di dalam bagian ini ditampilkan pengaturan kecepatan, restriksi/batasan, serta <em>cross docking</em> yang digunakan dalam proses <em>routing</em>. Pengaturan yang digunakan saat ini (seperti di gambar) adalah pengaturan <em>default</em>, namun dapat diubah sesuai kebutuhan. <strong> Untuk mengubah pengaturan ini, harap konfirmasi dengan admin</strong>. </p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 50%;" class="mx-auto">
                      <img src="/images/tutorial/planner/route-conf-4.png" alt="Pengaturan Kecepatan, Restriksi, dan Cross Docking" style="width: 100%; border-radius: 4px;" />
                  </div>
                </li>
                <li>
                  <p class='section-title font-bold underline mb-2'>Pengaturan Parameter</p>             
                  <p>Di dalam bagian ini ditampilkan pengaturan paramater yang dapat diatur untuk memperoleh rute terbaik. Sesuaikan konfigurasi ini sesuai kebutuhan.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 80%;" class="mx-auto">
                    <img src="/images/tutorial/planner/route-conf-5.png" alt="Pengaturan Kecepatan, Restriksi, dan Cross Docking" style="width: 100%; border-radius: 4px;" />
                  </div>
                  <p>Berikut penjelasan untuk masing-masing parameter:</p>
                  <ol class="list-decimal pl-5 space-y-2 mt-2">
                    <li>
                      <p class="font-bold">Gunakan Semua Kendaraan</p>
                      <p>Gunakan Semua Kendaraan (<em>Use All Vehicle</em>) yaitu saat diaktifkan, <em>routing</em> akan menggunakan semua kendaraan yang tersedia daripada meminimalisir penggunaan jumlah kendaraan.</p>
                    </li>                
                    <li>
                      <p class="font-bold">Multi Perjalanan</p>
                      <p>Multi Perjalanan (<em>Multi Trip</em>) yaitu saat diaktifkan,  kendaraan akan diperbolehkan untuk kembali ke hub utama untuk mengatur ulang kapasitas kendaraan. Hal ini memungkinkan setiap kendaraan melakukan lebih dari satu perjalanan dalam sehari.</p>
                    </li>                
                    <li>
                      <p class="font-bold">Kembali ke Hub</p>
                      <p>Kembali ke Hub (<em>Return to Hub</em>) yaitu saat diaktifkan, maka akan ditambahkan hub di akhir perjalanan, sehingga kendaraan harus kembali ke hub sebelum waktu kerja berakhir.</p>
                    </li>                
                    <li>
                      <p class="font-bold">Penggabungan Otomatis</p>
                      <p>Penggabungan Otomatis (<em>Auto Merge</em>) yaitu saat diaktifkan,  setiap kali ada lebih dari satu tugas dengan koordinat latitude dan longitude yang sama akan dianggap sebagai satu tugas supaya tugas tersebut bisa dibawa oleh kendaraan yang sama.</p>
                    </li>                
                    <li>
                      <p class="font-bold">Pemisahan Otomatis</p>
                      <p>Pemisahan Otomatis (<em>Auto Split</em>) yaitu saat diaktifkan, setiap kali ada tugas dengan kapasitas melebihi kapasitas maksimum kendaraan terpilih, sistem akan membagi tugas tersebut menjadi dua atau lebih supaya dapat dimuat ke satu atau lebih kendaraan. Pemisahannya dapat dilakukan melalui dua cara, yaitu:</p>
                      <ol class="list-[lower-alpha] pl-5 space-y-2 mt-2">
                        <li>
                          <p class="font-bold">Pemisahan dengan Kapasitas yang Sama</p>
                          <p>Pemisahan dengan Kapasitas yang Sama (<em>Split Capacity Equally</em>) yaitu distribusi kelebihan muatan dari tugas akan dibagi ke kendaraan secara merata untuk tiap kendaraannya.</p>
                        </li>
                        <li>
                          <p class="font-bold">Memaksimalkan Kapasitas Kendaraan</p>
                          <p>Memaksimalkan Kapasitas Kendaraan (<em>Maximize Vehicle Capacity</em>) yaitu distribusi kelebihan muatan dari tugas akan dibagi ke satu kendaraan hingga mencapai kapasitas maksimalnya, lalu sisanya akan dimuat ke kendaraan lain, dan begitu seterusnya.</p>
                        </li>
                      </ol> 
                    </li>                
                    <li>
                      <p class="font-bold">Pengelompokkan</p>
                      <p>Pemisahan Otomatis (<em>Clustering</em>) yaitu saat diaktifkan, hasil optimalisasi akan meminimalisir terjadinya tumpang tindih area antar kendaraan. Pengelompokkan dapat menjadi dua cara, yaitu:</p>
                      <ol class="list-[lower-alpha] pl-5 space-y-2 mt-2">
                        <li>
                          <p class="font-bold">Minimalkan Tumpah Tindih</p>
                          <p>Minimalkan Tumpah Tindih (<em>Minimum overlap</em>) yaitu hasil optimalisasi akan meminimalisir tumpang tindih antara rute kendaraan berbeda.</p>
                        </li>
                        <li>
                          <p class="font-bold">Memaksimalkan Kapasitas Kendaraan</p>
                          <p>Memaksimalkan Kapasitas Kendaraan(<em>No overlap</em>) yaitu hasil optimalisasi akan mencegah terjadinya tumpah tindih antar rute kendaraan berbeda, tetapi akan menggunakan lebih banyak kendaraan.</p>
                        </li>
                      </ol> 
                    </li>
                    <li>
                      <p class="font-bold">Hindari Jalan Tol</p>
                      <p>Hindari Jalan Tol (<em>Avoid Toll Roads</em>) yaitu saat diaktifkan, maka rute pengiriman akan menghindari penggunaan jalan bebas hambatan (tol).</p>
                    </li>                
                    <li>
                      <p class="font-bold">Ganjil Genap</p>
                      <p>Ganjil Genap (<em>Odd Even</em>) yaitu saat diaktifkan, maka akan menerapkan aturan ganjil genap pada rute pengiriman. Pilih tanggal pengiriman saat menerapkan parameter ini.</p>
                    </li>                
                  </ol>
                </li>
                <li>
                  <p class='section-title font-bold underline mb-2 italic'>Geotagging</p>             
                  <p>Di dalam bagian ini ditampilkan pengaturan <em>geotagging</em> yang memungkinkan untuk menetapkan <em>tag</em> berdasarkan area geografis. <em>Planner</em> dapat menambahkan dan mengubah lokasi dari <em>tag</em> tersebut. <strong>Untuk menghapus <em>tag</em> yang sudah ada, harap hubungi admin.</strong></p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 60%;" class="mx-auto">
                      <img src="/images/tutorial/planner/route-conf-6.png" alt="Pengaturan Geotagging" style="width: 100%; border-radius: 4px;" />
                  </div>
                  <p>Saat ingin membuat <em>tag</em> baru, masukkan nama <em>tag</em> dan tekan tombol yang tersedia, lalu muncul jendela penambahan <em>geotagging</em>. Tentukan area yang dibutuhkan, lalu tekan tombol <em>Submit</em> untuk menyimpan, tekan tombol <em>Reset</em> untuk mengulangi, dan tekan tombol <em>Cancel</em> untuk membatalkan.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                      <img src="/images/tutorial/planner/route-conf-7.png" alt="Tambah Area Geotagging" style="width: 100%; border-radius: 4px;" />
                  </div>
                  <p>Setelah <em>tag</em> berhasil terbuat, tambahkan <em>geotagging</em> tersebut di kendaraan yang diinginkan. <strong>Harap hubungi admin.</strong></p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                      <img src="/images/tutorial/planner/route-conf-8.png" alt="Tambah Geotagging di Kendaraan" style="width: 100%; border-radius: 4px;" />
                  </div>
                </li>
              </ul>
              `}]},{id:"routing-result",title:"Submenu Hasil",blocks:[{type:"text",content:`<p>Pada bagian ini akan dijelaskan mengenai submenu <strong>Hasil</strong> (<em>Result</em>) yang digunakan untuk menampilkan hasil optimalisasi <em>routing</em>. Setiap hasilnya dapat bervariasi berdasarkan pengaturan setiap tugas, kendaraan, dan konfigurasi yang digunakan.</p>
            <p class='underline mb-2'>Perhatikan video berikut ini:</p>`},{type:"text",content:`
              <div style="margin-top: 10px; margin-bottom: 10px;">
                <iframe 
                  width="100%" 
                  height="450" 
                  src="https://www.youtube.com/embed/A9v8--HmaTE" 
                  title="YouTube video player" 
                  frameborder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowfullscreen>
                </iframe>
              </div>
              <p>Di dalam submenu ini, ditampilkan daftar hasil optimalisasi saat <em>planner</em> menekan tombol <em>Optimize</em> di submenu <strong>Kunjungan</strong> atau <strong>Konfigurasi</strong>. Terdapat persebaran tugas, rangkuman secara keselurahan, detail tugas untuk tiap kendaraan, serta riwayat perubahaannya. Hasil optimalisasi yang terbaik harus ditugaskan (<em>dispatch</em>) supaya <em>driver</em> dapat mengerjakannya. Selain itu, hasil ini dapat di-<em>export</em> dalam bentuk Excel.</p>
              <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                  <img src="/images/tutorial/planner/route-result-2.png" alt="Submodul Hasil" style="width: 100%; border-radius: 4px;" />
              </div>
              `},{type:"text",content:`
              <p class=" font-bold text-2xl underline mb-2 italic">Gantt Chart</p>  
              <p>Selain dalam bentuk rangkuman dan detail, hasil optimalisasi dapat ditampilkan dalam bentuk <em>Gantt Chart</em>. <em>Gantt Chart</em> ini berfungsi untuk menampilkan jadwal pekerjaan dalam bentuk <em>timeline</em> supaya mudah melihat urutan, durasi, dan ketergantungan tugas.</p>
              <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                  <img src="/images/tutorial/planner/route-result-13.png" alt="Detail Tugas" style="width: 100%; border-radius: 4px;" />
              </div>
              `},{type:"text",content:`
              <p class=" font-bold text-2xl underline mb-2">Detail Tugas</p>  
              <p>Saat salah satu kendaraan ditekan, maka akan muncul detail dari tugas-tugas yang akan akan dikerjakan oleh kendaraan tersebut. Terdapat informasi kendaraan, rangkuman serta detail tugasnya. Tiap tugas memiliki tombol aksi yang bisa digunakan oleh <em>planner</em>, yaitu tombol ubah (<em>edit</em>), pindah (<em>move</em>), dan riwayat (<em>history</em>).</p>
              <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                  <img src="/images/tutorial/planner/route-result-3.png" alt="Detail Tugas" style="width: 100%; border-radius: 4px;" />
              </div>
              `},{type:"text",content:`
            <ul class="list-decimal pl-5 space-y-2 mt-2 section-list">
              <li>
                <p class="section-title font-bold underline mb-2">Sunting Tugas (<em>Edit Task</em>)</p>   
                <p>Saat terdapat detail tugas yang ingin diperbaiki di dalam hasil optimalisasi yang dipilih untuk di-<em>dispatch</em>, maka tugas tersebut dapat diubah detailnya dengan cara: </p>
                <ol class="list-[lower-alpha] pl-5 space-y-2 mt-2">
                  <li>
                  <p>Tekan tombol <em>Edit Task</em> (nomor 1) pada tugas yang ingin diubah.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 70%;" class="mx-auto">
                      <img src="/images/tutorial/planner/route-result-4.png" alt="Aksi Tugas" style="width: 100%; border-radius: 4px;" />
                  </div>
                  </li>
                  <li>
                  <p>Ubah detail tugas sesuai kebutuhan. Tekan tombol <em>Submit</em> untuk menyimpan perubahan dan tekan tombol <em>Cancel</em> untuk membatalkan. <strong>Tiap perubahaan yang dilakukan hanya berlaku di hasil optimalisasi tersebut</strong>.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 60%;" class="mx-auto">
                      <img src="/images/tutorial/planner/route-result-5.png" alt="Sunting Tugas (Edit Task)" style="width: 100%; border-radius: 4px;" />
                  </div>
                  </li>
                </ol> 
              </li>    
              <li>
                <p class="section-title font-bold underline mb-2">Pindah Tugas (<em>Move Task</em>)</p>   
                <p>Jika terdapat tugas yang dianggap tidak optimal jika dibawa oleh kendaraan tertentu (jarak antar tugas terlalu jauh, atau lain sebagainya), maka tugas tersebut dapat dipindahkan ke kendaraan lainnya dengan cara:</p>
                <ol class="list-[lower-alpha] pl-5 space-y-2 mt-2">
                  <li>
                  <p>Tekan tombol <em>Move Task</em> (nomor 2) pada tugas yang ingin dipindahkan.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 70%;" class="mx-auto">
                      <img src="/images/tutorial/planner/route-result-4.png" alt="Aksi Tugas" style="width: 100%; border-radius: 4px;" />
                  </div>
                  </li>
                  <li>
                  <p>Pilih kendaraan penerima. Tekan tombol <em>Submit</em> untuk menyimpan perubahan dan tekan tombol <em>Cancel</em> untuk membatalkan.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 60%;" class="mx-auto">
                      <img src="/images/tutorial/planner/route-result-6.png" alt="Pindah Tugas (Move Task)" style="width: 100%; border-radius: 4px;" />
                  </div>
                  </li>
                  <li>
                    <p>Perpindahan ini tetap bisa dilakukan meskipun tonase dan volume barang yang diterima oleh kendaraan penerima sudah melebihi kapasitas maksimalnya. Sehingga, <em>planner</em> harus <u>mempertimbangkan kemampuan</u> dari kendaraan tersebut serta harus bisa memperkirakan kalau tipe kendaraan penerima <u>bisa melewati rute</u> untuk menuju lokasi pelanggan.</p>
                  </li>
                </ol> 
              </li>   
              <li>
                <p class="section-title font-bold underline mb-2">Riwayat Tugas (<em>Task History</em>)</p>   
                <p>Semua perubahaan yang terjadi secara spesifik pada tugas tersebut dapat dilihat dalam riwayat tugas, dengan cara:</p>
                <ol class="list-[lower-alpha] pl-5 space-y-2 mt-2">
                  <li>
                  <p>Tekan tombol <em>History Task</em> (nomor 3) pada tugas yang ingin dilihat.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 70%;" class="mx-auto">
                      <img src="/images/tutorial/planner/route-result-4.png" alt="Aksi Tugas" style="width: 100%; border-radius: 4px;" />
                  </div>
                  </li>
                  <li>
                  <p>Semua perubahaan yang berkaitan dengan tugas tersebut di dalam hasil optimalisasi dapat dilihat di riwayat tugas.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 55%;" class="mx-auto">
                      <img src="/images/tutorial/planner/route-result-7.png" alt="Riwayat Tugas (Task History)" style="width: 100%; border-radius: 4px;" />
                  </div>
                  </li>
                </ol> 
              </li>  
            </ul>
              `},{type:"text",content:`
              <p class=" font-bold text-2xl underline mb-2">Tugas Tidak Terbawa (<em>Dropped Tasks</em>)</p>  
              <p>Jika terdapat tugas yang tidak memenuhi kriteria yang sudah ditentukan sebelumnya (<em>tag</em> kendaraan tidak cocok, tonase atau volume barang melebihi batasan, atau melebihi jam operasional pelanggan), maka tugas tersebut akan termasuk ke kelompok tugas “Tidak Terbawa” (<em>Dropped</em>).</p>
              <p>Tugas yang tidak terbawa ini dapat dipindahkan manual ke kendaraan yang tersedia dengan cara yang sama seperti pindah tugas pada bagian <em>Move Task</em>.</p>
              <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                  <img src="/images/tutorial/planner/route-result-8.png" alt="Tugas Tidak Terbawa (Dropped Tasks)" style="width: 100%; border-radius: 4px;" />
              </div>
              
            `},{type:"text",content:`
              <p class=" font-bold text-2xl underline mb-2">Tukar Kendaraan (<em>Switch Vehicle</em>)</p>    
              <p>Jika semua tugas yang diterima oleh satu kendaraan perlu ditukarkan dengan kendaraan lain, maka <em>planner</em> dapat menggunakan tombol aksi <em>Switch</em>, dengan cara:</p>
              <ol class="list-[lower-alpha] pl-5 space-y-2 mt-2">
                <li>
                  <p>Tekan tombol <em>Switch</em> di sebelah kiri nama kendaraan yang ingin ditukarkan.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                      <img src="/images/tutorial/planner/route-result-9.png" alt="Tukar Kendaraan (Switch Vehicle) - 1" style="width: 100%; border-radius: 4px;" />
                  </div>
                </li>
                <li>
                  <p>Pilih kendaraan yang ingin ditukarkan. Pastikan untuk kedua kendaraan tersebut memiliki kapasitas yang cukup untuk menampung tugas yang ditukarkan.Tekan tombol <em>Submit</em> untuk menyimpan perubahan dan tekan tombol <em>Cancel</em> untuk membatalkan.</p>
                  <div style="margin-top: 10px; margin-bottom: 10px; width: 60%;" class="mx-auto">
                      <img src="/images/tutorial/planner/route-result-10.png" alt="Tukar Kendaraan (Switch Vehicle) - 2" style="width: 100%; border-radius: 4px;" />
                  </div>
                </li>
              </ol>
            `},{type:"text",content:`
              <p class=" font-bold text-2xl underline mb-2">Riwayat</p>  
              <p>Tombol riwayat menampilkan semua perubahan yang pernah dilakukan <em>planner</em> pada tugas dan kendaraan dalam hasil optimalisasi yang dipilih.</p>
              <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                  <img src="/images/tutorial/planner/route-result-14.png" alt="History - 1" style="width: 100%; border-radius: 4px;" />
              </div>
              `},{type:"text",content:`
              <p>Di dalam jendela riwayat, <em>planner</em> dapat melihat semua riwayat serta dapat melakukan pembatalan (<em>reset</em>) perubahan yang telah dilakukan. <em>Reset</em> ini dapat dilakukan secara satu per satu pada versi terpilih atau secara keseluruhan. Hasil optimalisasi yang sudah di-<em>reset</em> <strong>tidak dapat dikembalikan.</strong></p>
              <div style="margin-top: 10px; margin-bottom: 10px; width: 70%;" class="mx-auto">
                  <img src="/images/tutorial/planner/route-result-15.png" alt="History - 2" style="width: 100%; border-radius: 4px;" />
              </div>
              `},{type:"text",content:`
              <p class=" font-bold text-2xl underline mb-2">Tugaskan (<em>Dispatch</em>)</p>    
              <p>Saat dirasa puas dengan hasil optimalisasinya, maka <em>planner</em> dapat melakukan proses <em>dispatch</em>, yaitu proses penugasan ke masing-masing <em>driver</em> berdasarkan dengan hasil optimalisasi. <strong>Pastikan memilih hasil yang tepat untuk di-<em>dispatch</em></strong>.</p>
              <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                  <img src="/images/tutorial/planner/route-result-11.png" alt="Tugaskan (Dispatch)" style="width: 100%; border-radius: 4px;" />
              </div>
              <p>Setelah proses <em>dispatch</em> telah selesai, maka akan muncul keterangan dan <em>planner</em> <strong>harus mengubah</strong> judul hasil optimalisasi tersebut sesuai dengan tanggal pengiriman untuk mempermudah dalam pencarian.</p>
              <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                  <img src="/images/tutorial/planner/route-result-12.png" alt="Keterangan dan Ubah Judul" style="width: 100%; border-radius: 4px;" />
              </div>
            `}]}]},{id:"route-transaction",category:"planner",title:"Route Transaction",blocks:[{type:"text",content:`<p>Setelah <em>planner</em> berhasil melakukan <em>dispatch</em>, langkah selanjutnya yaitu membuat <strong class='italic'>Route Transaction</strong> (RK) di <strong>Acumatica</strong> berdasarkan hasil optimalisasi tersebut.</p>
        <p class='underline mb-2'>Perhatikan video berikut ini:</p>
        <div style="margin-top: 10px; margin-bottom: 10px;">
            <iframe 
            width="100%" 
            height="450" 
            src="https://www.youtube.com/embed/tbBObQWUnuM" 
            title="YouTube video player" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowfullscreen>
            </iframe>
        </div>
        <p>Berikut ini penjelasannya: </p>
        <ul class="list-decimal pl-5 space-y-2 mt-2">
            <li>
                <p>Setelah melakukan <em>dispatch</em>, lakukan <em>export</em> untuk hasil optimalisasinya.</p>
                <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                    <img src="/images/tutorial/planner/rk-1.png" alt="Routing Transaction - 1" style="width: 100%; border-radius: 4px;" />
                </div>
            </li>
            <li>
                <p>Di <strong>Acumatica</strong>, buka halaman <strong class='italic'>Route Transaction</strong> (RK).</p>
                <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                    <img src="/images/tutorial/planner/rk-2.png" alt="Routing Transaction - 2" style="width: 100%; border-radius: 4px;" />
                </div>
            </li>
            <li>
                <p>Tambahkan data <em>routing</em> berdasarkan hasil <em>export</em> tersebut. Cari pelat nomor kendaraan serta nomor fakturnya.</p>
                <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                    <img src="/images/tutorial/planner/rk-3.png" alt="Routing Transaction - 3" style="width: 100%; border-radius: 4px;" />
                </div>
            </li>
            <li>
                <p>Lakukan prosesnya sampai selesai dan ulangi untuk semua kendaraan.</p>
                <div style="margin-top: 10px; margin-bottom: 10px; width: 100%;" class="mx-auto">
                    <img src="/images/tutorial/planner/rk-4.png" alt="Routing Transaction - 4" style="width: 100%; border-radius: 4px;" />
                </div>
            </li>
        </ul>
        `}]},{id:"driver-intro",category:"driver",title:"Pembukaan",blocks:[{type:"text",content:`<p><em>Transportation Management System</em> (TMS) adalah solusi untuk memudahkan pengelolaan transportasi di perusahaan. Berikut ini adalah beberapa manfaat untuk <em>driver</em> saat menggunakan TMS:</p>
        <ul class="list-disc pl-5 space-y-2 mt-2">
          <li>
            <p class="font-bold">Navigasi Otomatis</p>
            <p>Terintegrasi dengan aplikasi maps untuk panduan rute tercepat dan terdekat dari lokasi.</p>
          </li>
          <li>
            <p class="font-bold">Update Tugas <em>Real-time</em></p>
            <p>Menerima dan memperbarui status pengiriman langsung dari aplikasi, tanpa perlu komunikasi manual.</p>
          </li>
          <li>
            <p class="font-bold">Upload Bukti Pengiriman (POD)</p>
            <p>Dapat langsung mengunggah bukti pengiriman dari HP, mengurangi penggunaan kertas dan mempercepat validasi pengiriman.</p>
          </li>
        </ul>`},{type:"text",content:`
          <p>TMS di Pangan Lestari menggunakan <strong>MileApp</strong>. Berikut ini cara untuk masuk di aplikasi TMS:</p>
          <ul class="list-decimal pl-5 space-y-2 mt-2">
          <li>
            <p>Unduh aplikasi MileApp di <em>Google Play Store</em> atau <em>App Store</em> dengan nama <strong>MileApp Field</strong>.</p>
            <div style="margin-top: 10px; margin-bottom: 10px; width: 60%;" class="mx-auto">
                <img src="/images/tutorial/driver/download.png" alt="Download MileApp" style="width: 100%; border-radius: 4px;" />
            </div>
          </li>
          <li>
            <p>Setelah diunduh, pastikan GPS di perangkat <em>smartphone</em> sudah aktif.</p>
            <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                <img src="/images/tutorial/driver/location.png" alt="Pengaturan Lokasi (GPS)" style="width: 100%; border-radius: 4px;" />
            </div>
          </li>
          <li>
            <p>Buka aplikasinya dan pastikan menggunakan versi terbaru. Lalu, masukkan surel dan kata sandi yang sudah diberikan oleh admin.</p>
            <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                <img src="/images/tutorial/driver/login.png" alt="Login" style="width: 100%; border-radius: 4px;" />
            </div>
          </li>
        </ul>`}]},{id:"driver-start-trip",category:"driver",title:"Mulai Perjalanan",blocks:[{type:"text",content:`<p>Hal pertama yang harus dilakukan oleh <em>driver</em> setelah berhasil masuk ke aplikasi adalah mencatat waktu awal pekerjaan yang digunakan sebagai acuan awal untuk menghitung lama waktu pekerjaannya. Selain itu, <em>driver</em> perlu melakukan sinkronisasi data agar seluruh informasi perjalanan dan tugas dapat diperbarui dan tersimpan dengan benar.</p>
        <p class='underline mb-2'>Perhatikan video berikut ini:</p>
        <div style="margin-top: 10px; margin-bottom: 10px;">
          <iframe 
            width="100%" 
            height="450" 
            src="https://www.youtube.com/embed/1W1_uPXAi5k" 
            title="YouTube video player" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowfullscreen>
          </iframe>
        </div>
        `},{type:"text",content:`
          <p>Berikut ini penjelasannya:</p>
          <ul class="list-decimal pl-5 space-y-2 mt-2">
          <li>
            <p>Saat berhasil masuk ke aplikasi, muncul jendela <strong>Mulai Perjalanan</strong> (<em>Start Trip</em>) untuk mencatat waktu awal pekerjaan. <em>Driver</em> harus dalam <strong>radius 500 meter</strong> dari gudang untuk dapat memulai perjalanan. Tekan tombol Mulai (<em>Start</em>) dan untuk memulai perjalanan.</p>
            <div style="margin-top: 10px; margin-bottom: 10px; width: 30%;" class="mx-auto">
                <img src="/images/tutorial/driver/start-trip-1.png" alt="Memulai Perjalanan - 1" style="width: 100%; border-radius: 4px;" />
            </div>
          </li>
          <li>
            <p>Saat proses berhasil, akan muncul konfirmasi bahwa perjalanan telah dimulai. Tekan tombol Selesai (<em>Done</em>) untuk masuk ke dalam menu Tugas (<em>Task</em>).</p>
            <div style="margin-top: 10px; margin-bottom: 10px; width: 30%;" class="mx-auto">
                <img src="/images/tutorial/driver/start-trip-2.png" alt="Memulai Perjalanan - 2" style="width: 100%; border-radius: 4px;" />
            </div>
          </li>
          <li>
            <p><strong>Lakukan</strong> sinkronisasi data (<em>synchronize data</em>) untuk menyamakan/menyelaraskan konfigurasi dan tugas yang diberikan oleh admin. Sinkronisasi data dapat dilakukan di menu Tugas dan menu Pengaturan.</p>
            <p>Untuk menu Tugas, <em>driver</em> menggeser layar ke arah bawah (<em>swipe down</em>), sedangkan untuk menu Pengaturan, tekan tombol Sinkronisasi Data.</p></p>
            <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                <img src="/images/tutorial/driver/sync-data-1.png" alt="Sinkronisasi Data di menu Tugas" style="width: 100%; border-radius: 4px;" />
            </div>
            <div style="margin-top: 10px; margin-bottom: 10px; width: 30%;" class="mx-auto">
                <img src="/images/tutorial/driver/sync-data-2.png" alt="Sinkronisasi Data di menu Pengaturan" style="width: 100%; border-radius: 4px;" />
            </div>
          </li>
        </ul>`}]},{id:"driver-task",category:"driver",title:"Tugas (Task)",blocks:[{type:"text",content:`
        <p><strong>Menu Tugas</strong> (<em>Task</em>) adalah menu utama untuk mengerjakan semua tugas yang telah diberikan oleh admin.</p>
        <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
            <img src="/images/tutorial/driver/task-menu-1.png" alt="Menu Tugas" style="width: 100%; border-radius: 4px;" />
        </div>
        <p>Berikut ini penjelasannya:</p>
        `},{type:"text",content:`
            <p class=" font-bold text-2xl underline mb-2">Tombol Aksi</p>  
            <p>Di dalam menu Tugas, terdapat beberapa tombol yang dapat digunakan untuk mempermudah pengiriman, yaitu tombol pencarian, peta, dan optimalisasi rute. Berikut penjelasannya:</p> 
            <ul class="list-disc pl-5 space-y-2 mt-2">
              <li>
                <p>Tombol pencarian, untuk melakukan filter berdasarkan nama pelanggan atau id pelanggan.</p>
              </li>
              <li>
                <p>Tombol peta, untuk menampilkan semua titik lokasi pengantaran yang telah ditentukan oleh admin. Hal ini dapat digunakan untuk melihat rute yang dilalui <em>driver</em>.</p>
              </li>
              <li>
                <p>Tombol optimalisasi rute, untuk melakukan perhitungan dan penyesuaian kembali urutan tugas yang harus dikerjakan dari titik terdekat dari <em>driver</em> saat <em>driver</em> menekan tombol tersebut.</p>
              </li>
            </ul>
        `},{type:"text",content:`
            <p class=" font-bold text-2xl underline mb-2">Submenu Kategori</p>  
            <p>Setiap tugas yang tersedia akan dikelompokkan berdasarkan status dari tugas tersebut, yaitu tugas yang sedang berjalan (<em>Ongoing</em>) dan tugas selesai (<em>Done</em>). Berikut penjelasannya:</p> 
            <ul class="list-decimal pl-5 space-y-2 mt-2">
              <li>
                <p class="font-bold">Kategori Berjalan (<em>Ongoing</em>)</p>
                <p>Tugas yang sedang berjalan (<em>ongoing</em>) dan harus dikerjakan oleh <em>driver</em> tersebut akan tersimpan di submenu ini. Di dalam submenu ini, terdapat keterangan menganai jenis alur, waktu pengiriman dimulai, nama pelanggan dan id pelanggan, nomor faktur, serta perkiraan waktu tiba (ETA) di lokasi dan waktu keluar (ETD) dari lokasi tersebut. <u>Memungkinkan untuk beberapa tugas tidak memiliki ETA dan ETD</u>.</p>
              </li>
              <li>
                <p class="font-bold">Kategori Selesai (<em>Done</em>)</p>
                <p>Tugas yang sudah selesai dikerjakan (<em>done</em>) oleh <em>driver</em> akan tersimpan di submenu ini. Tugas yang tersimpan dengan benar akan bertanda centang berwarna <strong>hijau</strong>. Jika terdapat tugas dengan tanda centang berwarna <strong>abu-abu</strong> atau <strong>merah</strong>, maka proses penyimpanan data sedang mengalami masalah karena <strong>koneksi internet</strong>. Untuk mengatasinya, <em>driver</em> dapat mengganti koneksi internet lalu lakukan sinkronisasi data.</p>
                <div style="margin-top: 10px; margin-bottom: 10px; width: 50%;" class="mx-auto">
                    <img src="/images/tutorial/driver/task-menu-2.png" alt="Kategori Selesai Gagal" style="width: 100%; border-radius: 4px;" />
                </div>
              </li>
            </ul>
        `}],subTopics:[{id:"task-do",title:"Lakukan Tugas",blocks:[{type:"text",content:`
            <p>Pada bagian ini akan dijelaskan cara untuk mengerjakan tugas yang sudah diterima. Pengerjaan tugas <strong>harus</strong> dilakukan secara berurutan dari <strong>atas ke bawah.</strong></p>
            <p class='underline mb-2'>Perhatikan video berikut ini:</p>
            <div style="margin-top: 10px; margin-bottom: 10px;">
              <iframe 
                width="100%" 
                height="450" 
                src="https://www.youtube.com/embed/tAuvtUgzKss" 
                title="YouTube video player" 
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
              </iframe>
            </div>
            <p>Berikut ini penjelasannya:</p>
            `},{type:"text",content:`
            <p class=" font-bold text-2xl underline mb-2">Halaman Informasi Utama</p>  
            <p>Halaman 1 adalah halaman <strong>Informasi Utama</strong>. Dalam halaman ini terdapat beberapa informasi umum terkait pengiriman. </p>
            <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                <img src="/images/tutorial/driver/general-info-1.png" alt="Halaman Informasi Utama" style="width: 100%; border-radius: 4px;" />
            </div>
            <p>Berikut ini penjelasan untuk masing-masing informasi serta alur pengerjaannya: </p>
            <ul class="list-decimal pl-5 space-y-2 mt-2">
                <li>
                    <p><span class='italic font-bold'>Order ID</span> berisikan nomor faktur. Di dalamnya bisa tercantum beberapa nomor faktur untuk satu tugas pengiriman.</p>
                </li>
                <li>
                    <p><span class='italic font-bold'>Customer Name</span> berisikan nama pelanggan.</p>
                </li>
                <li>
                    <p><span class='italic font-bold'>Volume</span> berisikan besar total volume barang.</p>
                </li>
                <li>
                    <p><span class='italic font-bold'>Weight</span> berisikan besar total tonase barang.</p>
                </li>
                <li>
                    <p><span class='italic font-bold'>Address</span> berisikan alamat pengiriman. Alamat dapat dilihat melalui aplikasi maps dengan menekan ikon maps.</p>
                </li>
                <li>
                    <p><strong>Longlat</strong> berisikan titik koordinat dari alamat pengiriman. Titik koordinat dapat dilihat melalui aplikasi maps dengan menekan ikon maps.</p>
                </li>
                <li>
                    <p><span class='italic font-bold'>Open Time</span> berisikan waktu minimal pelanggan untuk dapat menerima barang.</p>
                </li>
                <li>
                    <p><span class='italic font-bold'>Close Time</span> berisikan waktu maksimal pelanggan untuk dapat menerima barang.</p>
                </li>
                <li>
                    <p>Tombol <strong>Klik Jika Sudah Sampai</strong> dapat di tekan saat <em>driver</em> sudah sampai di lokasi pelanggan. Terdapat 2 ketentuan yang harus dipahami, yaitu: </p>
                    <ol class="list-disc pl-5 space-y-2 mt-2">
                        <li>
                            <p>Saat terdapat pelanggan yang maka <u>mengharuskan</u> untuk mengambil nomor antrian, maka <em>driver</em> cukup tekan tombol <strong>Klik Jika Sudah Sampai</strong> tanpa perlu melanjutkan proses tekan tombol <strong>Lanjut</strong> (<em>Next</em>). Tombol <strong>Lanjut</strong> ditekan saat nomor antrian selesai dan akan melakukan bongkar muatan barang.</p>
                        </li>
                        <li>
                            <p>Saat terdapat pelanggan yang <u>tidak mengharuskan</u> untuk antri dan dapat langsung bongkar muatan barang, maka <em>driver</em> tekan tombol <strong>Klik Jika Sudah Sampai</strong> dan tombol <strong>Lanjut</strong></p>
                        </li>
                    </ol>
                </li>
            </ul>
            <p>Tujuan dari menyelesaikan halaman 1 adalah untuk mendapatkan data <span class='italic underline'>visit time</span> (durasi waktu bongkar muatan barang di lokasi pelanggan) secara akurat.</p>
            `},{type:"text",content:`
            <p class=" font-bold text-2xl underline mb-2">Halaman Konfirmasi <em>Delivery</em></p>  
            <p>Halaman 2 adalah halaman <strong>Konfirmasi <em>Delivery</em></strong>. Dalam halaman ini terdapat beberapa alur pengerjaan tugas. </p>
            <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                <img src="/images/tutorial/driver/confirm-delivery.png" alt="Halaman Konfirmasi Delivery" style="width: 100%; border-radius: 4px;" />
            </div>
            <p>Berikut ini penjelasan untuk alur pengerjaannya: </p>
            <ul class="list-decimal pl-5 space-y-2 mt-2">
                <li>
                    <p class='font-bold'>Status <em>Delivery</em></p> 
                    <p>Pilih opsi status pengiriman dengan ketentuan:</p>
                    <ol class="list-disc pl-5 space-y-2 mt-2">
                        <li>
                            <p>Jika pengiriman <u>berhasil</u>, maka tekan tombol <strong>Sukses</strong>.</p>
                        </li>
                        <li>
                            <p>Jika terdapat <u>sebagian produk yang ditolak</u>, maka tekan tombol <strong>Terima Sebagian</strong>.</p>
                        </li>
                        <li>
                            <p>Jika pengiriman <u>tertunda</u> karena berbagai alasan namun barang tersebut akan <u>dikirim kembali</u> esok hari, maka tekan tombol <strong>Pending</strong></p>
                        </li>
                        <li>
                            <p>Jika pengiriman <u>gagal</u> karena berbagai alasan dan barang <u><strong>tidak</strong> dikirim kembali</u>, maka tekan tombol <strong>Batal</strong></p>
                        </li>
                        <li>
                            <p>Jika pengiriman <u>berhasil</u> namun <u>faktur masih pending</u> di pelanggan, maka tekan tombol <strong>Pending GR</strong>.</p>
                        </li>
                    </ol>
                </li>
                <li>
                    <p class='font-bold'>Daftar Produk Tolakan</p> 
                    <p>Saat <em>driver</em> memilih <strong>Terima Sebagian</strong> pada status pengiriman, maka akan muncul daftar barang terkait pengiriman tersebut. <em>Driver</em> perlu mengubah jumlah barang yang diterima. </p>
                </li>
                <li>
                    <p class='font-bold'>Alasan</p> 
                    <p>Isikan alasan secara <u>jelas, detail, dan lengkap</u> berdasarkan status pengiriman yang dipilih.</p>
                </li>
                <li>
                    <p class='italic font-bold'>Photo Delivery</p> 
                    <p>Foto barang beserta penerima saat di lokasi sebagai bukti bahwa barang sudah diterima.</p>
                </li>
                <li>
                    <p class='font-bold'>Nama PIC</p> 
                    <p>Isikan nama penerima barang.</p>
                </li>
                <li>
                    <p class='font-bold'>Tanda Tangan PIC</p> 
                    <p>Berikan tanda tangan dari penerima barang.</p>
                </li>
            </ul>
            `},{type:"text",content:`
            <p class=" font-bold text-2xl underline mb-2">Halaman Konfirmasi Lokasi</p>  
            <p>Halaman 3 adalah halaman <strong>Konfirmasi Lokasi</strong>. Dalam halaman ini terdapat beberapa kolom yang harus diisikan oleh <em>driver</em>.</p>
            <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                <img src="/images/tutorial/driver/confirm-location-1.png" alt="Halaman Konfirmasi Lokasi" style="width: 100%; border-radius: 4px;" />
            </div>
            <p>Berikut ini penjelasannya: </p>
            <ul class="list-decimal pl-5 space-y-2 mt-2">
                <li>
                    <p class='font-bold'>GPS Sesuai</p> 
                    <p>Pilih opsi <strong>Ya</strong> jika titik koordinat yang diberikan sesuai dengan lokasi sebenarnya dan pilih <strong>Tidak</strong> jika titik koordinat tidak sesuai dengan lokasi sebenarnya. </p>
                </li>
                <li>
                    <p class='font-bold'>Klik Lokasi <em>Client</em></p> 
                    <p>Jika memilih opsi <strong>Tidak</strong>, maka akan muncul kolom untuk memperbarui titik koordinat baru. Tekan ikon bulat dan tunggu beberapa saat. Secara otomatis akan terisi titik koordinat sesuai lokasi <em>driver</em> saat ini. Sehingga, <strong> sangat disarankan tidak mengisikan lokasi baru jika tidak berada di lokasi pelanggan</strong>.</p>
                </li>
            </ul>
            `}],subSubTopics:[{id:"status-success",title:"Tugas Berhasil",blocks:[{type:"text",content:`
                <p>Video dibawah ini adalah contoh pengisian tugas dengan status pengiriman <strong>berhasil</strong>.</p>
                <div style="margin-top: 10px; margin-bottom: 10px;">
                  <iframe 
                    width="100%" 
                    height="450" 
                    src="https://www.youtube.com/embed/ONsP8-71dSI" 
                    title="YouTube video player" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                  </iframe>
                </div>
                <p>Berikut ini penjelasannya:</p>
                <ul class="list-decimal pl-5 space-y-2 mt-2">
                  <li>
                    <p>Di dalam halaman awal, terdapat informasi umum mengenai tugas. Jika <em>driver</em> sudah sampai di lokasi pelanggan, maka tekan tombol <strong>Klik Jika Sudah Sampai</strong>. Lalu tekan tombol <strong>Lanjut</strong>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/general-info-2.png" alt="Halaman Informasi Utama - Sukses" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada opsi <strong>Status Delivery</strong>, pilih opsi <strong>Sukses</strong>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/status-delivery.png" alt="Status Delivery - Sukses" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada <strong>Photo Delivery</strong>, foto barang yang diterima oleh pelanggan (beserta PIC penerima) di lokasi pelanggan yang dikirim</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/photo-delivery.png" alt="Photo Delivery - Sukses" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada <strong>Nama Penerima PIC</strong>, isikan dengan nama PIC penerima barang.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/pic-name.png" alt="Nama PIC - Sukses" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  
                  <li>
                    <p>Pada <strong>Tanda Tangan Penerima</strong>, isikan tanda tangan PIC yang menerima. Lalu tekan tombol <strong>Lanjut</strong></p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/sign.png" alt="Tanda Tangan - Sukses" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada opsi <strong>GPS Sesuai</strong>, sebagai contoh akan dipilih <strong>Ya</strong>. Lalu tekan tombol <strong>Selesaikan Tugas</strong> (<em>Finish Task</em>).</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/confirm-location-4.png" alt="GPS Sesuai - Sukses" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                </ul>
                `}]},{id:"status-partial",title:"Tugas Terima Sebagian",blocks:[{type:"text",content:`
                <p>Video dibawah ini adalah contoh pengisian tugas dengan status pengiriman <strong>terima sebagian</strong>.</p>
                <div style="margin-top: 10px; margin-bottom: 10px;">
                  <iframe 
                    width="100%" 
                    height="450" 
                    src="https://www.youtube.com/embed/UsiJSZ7wE90" 
                    title="YouTube video player" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                  </iframe>
                </div>
                <p>Berikut ini penjelasannya:</p>
                <ul class="list-decimal pl-5 space-y-2 mt-2">
                  <li>
                    <p>Di dalam halaman awal, terdapat informasi umum mengenai tugas. Jika <em>driver</em> sudah sampai di lokasi pelanggan, maka tekan tombol <strong>Klik Jika Sudah Sampai</strong>. Lalu tekan tombol <strong>Lanjut</strong>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/general-info-2.png" alt="Halaman Informasi Utama - Terima Sebagian" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada opsi <strong>Status Delivery</strong>, pilih opsi <strong>Terima Sebagian</strong>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/status-delivery.png" alt="Status Delivery - Terima Sebagian" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Terdapat beberapa tahap pengubahan daftar barang:</p>
                    <ol class="list-[lower-alpha] pl-5 space-y-2 mt-2">
                      <li>
                        <p>Pada <strong>List Product Tolakan</strong>, tekan tombol <strong>Tambah Ubah</strong> (<em>Edit</em>).</p>
                        <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                            <img src="/images/tutorial/driver/list-product-1.png" alt="List Product - Terima Sebagian" style="width: 100%; border-radius: 4px;" />
                        </div>
                      </li>
                      <li>
                        <p>Untuk mempermudah pencarian barang, dapat masukkan kode atau nama barang di kolom pencarian. Kurangi kuantitas pada barang yang ditolak dengan menekan tombol minus (-), lalu tekan tombol <strong>Simpan</strong> (<em>Save</em>).</p>
                        <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                            <img src="/images/tutorial/driver/list-product-2.png" alt="List Product - Terima Sebagian" style="width: 100%; border-radius: 4px;" />
                        </div>
                      </li>
                    </ol> 
                  </li>
                  <li>
                    <p>Pada <strong>Alasan</strong>, isikan alasan secara <u>jelas, detail, dan lengkap</u>. Terutama lengkapi alasan saat barang yang kirim dalam bentuk satuan terbesar (karton) tetapi barang yang ditolak dalam bentuk satuan terkecil (botol, kaleng, atau <em>pieces</em>).</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/reason.png" alt="Alasan - Terima Sebagian" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada <strong>Photo Delivery</strong>, foto barang yang diterima oleh pelanggan (beserta PIC penerima) di lokasi pelanggan yang dikirim</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/photo-delivery.png" alt="Photo Delivery - Terima Sebagian" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada <strong>Nama Penerima PIC</strong>, isikan dengan nama PIC penerima barang.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/pic-name.png" alt="Nama PIC - Terima Sebagian" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada <strong>Tanda Tangan Penerima</strong>, isikan tanda tangan PIC yang menerima. Lalu tekan tombol <strong>Lanjut</strong></p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/sign.png" alt="Tanda Tangan - Terima Sebagian" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada opsi <strong>GPS Sesuai</strong>, sebagai contoh akan dipilih <strong>Tidak</strong>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/confirm-location-2.png" alt="GPS Sesuai - Terima Sebagian" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada opsi <strong>Klik Lokasi Client</strong>, tekan ikon bulat untuk mengisi titik koordinat secara otomatis berdasarkan lokasi <em>driver</em> saat itu. Lalu tekan tombol <strong>Selesaikan Tugas</strong>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/confirm-location-3.png" alt="Lokasi Client - Terima Sebagian" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                </ul>
                `}]},{id:"status-pending",title:"Tugas Pending",blocks:[{type:"text",content:`
                <p>Video dibawah ini adalah contoh pengisian tugas dengan status pengiriman <strong>pending</strong>.</p>
                <div style="margin-top: 10px; margin-bottom: 10px;">
                  <iframe 
                    width="100%" 
                    height="450" 
                    src="https://www.youtube.com/embed/5jH8HaHR0fQ" 
                    title="YouTube video player" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                  </iframe>
                </div>
                <p>Berikut ini penjelasannya:</p>
                <ul class="list-decimal pl-5 space-y-2 mt-2">
                  <li>
                    <p>Di dalam halaman awal, terdapat informasi umum mengenai tugas. Jika <em>driver</em> sudah sampai di lokasi pelanggan, maka tekan tombol <strong>Klik Jika Sudah Sampai</strong>. Lalu tekan tombol <strong>Lanjut</strong>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/general-info-2.png" alt="Halaman Informasi Utama - Pending" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada opsi <strong>Status Delivery</strong>, pilih opsi <strong>Batal</strong>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/status-delivery.png" alt="Status Delivery - Pending" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada <strong>Alasan</strong>, isikan alasan secara <u>jelas, detail, dan lengkap</u>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/reason.png" alt="Alasan - Pending" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada <strong>Photo Delivery</strong>, foto barang yang diterima oleh pelanggan (beserta PIC penerima) di lokasi pelanggan yang dikirim. Lalu tekan tombol <strong>Lanjut</strong></p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/photo-delivery-end.png" alt="Photo Delivery - Pending" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada opsi <strong>GPS Sesuai</strong>, sebagai contoh akan dipilih <strong>Ya</strong>. Lalu tekan tombol <strong>Selesaikan Tugas</strong>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/confirm-location-4.png" alt="GPS Sesuai - Pending" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                </ul>
                `}]},{id:"status-cancel",title:"Tugas Batal",blocks:[{type:"text",content:`
                <p>Video dibawah ini adalah contoh pengisian tugas dengan status pengiriman <strong>batal</strong>.</p>
                <div style="margin-top: 10px; margin-bottom: 10px;">
                  <iframe 
                    width="100%" 
                    height="450" 
                    src="https://www.youtube.com/embed/D856Tni_aBk" 
                    title="YouTube video player" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                  </iframe>
                </div>
                <p>Berikut ini penjelasannya:</p>
                <ul class="list-decimal pl-5 space-y-2 mt-2">
                  <li>
                    <p>Di dalam halaman awal, terdapat informasi umum mengenai tugas. Jika <em>driver</em> sudah sampai di lokasi pelanggan, maka tekan tombol <strong>Klik Jika Sudah Sampai</strong>. Lalu tekan tombol <strong>Lanjut</strong>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/general-info-2.png" alt="Halaman Informasi Utama - Batal" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada opsi <strong>Status Delivery</strong>, pilih opsi <strong>Batal</strong>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/status-delivery.png" alt="Status Delivery - Batal" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada <strong>Alasan</strong>, isikan alasan secara <u>jelas, detail, dan lengkap</u>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/reason.png" alt="Alasan - Batal" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada <strong>Photo Delivery</strong>, foto barang yang diterima oleh pelanggan (beserta PIC penerima) di lokasi pelanggan yang dikirim. Lalu tekan tombol <strong>Lanjut</strong></p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/photo-delivery-end.png" alt="Photo Delivery - Batal" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada opsi <strong>GPS Sesuai</strong>, sebagai contoh akan dipilih <strong>Tidak</strong>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/confirm-location-2.png" alt="GPS Sesuai - Batal" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada opsi <strong>Klik Lokasi Client</strong>, tekan ikon bulat untuk mengisi titik koordinat secara otomatis berdasarkan lokasi <em>driver</em> saat itu. Lalu tekan tombol <strong>Selesaikan Tugas</strong>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/confirm-location-3.png" alt="Lokasi Client - Batal" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                </ul>
                `}]},{id:"status-pending-gr",title:"Tugas Pending GR",blocks:[{type:"text",content:`
                <p class='underline text-red-500 text-lg'><strong>Kondisi ini dapat diabaikan apabila tidak ada kasus Pending GR (<em>Goods Receipt</em>).</strong></p>
                <p class='mt-3'>Video dibawah ini adalah contoh pengisian tugas dengan status pengiriman <strong>pending GR</strong>.</p>
                <div style="margin-top: 10px; margin-bottom: 10px;">
                  <iframe 
                    width="100%" 
                    height="450" 
                    src="https://www.youtube.com/embed/zZWUifeLeTk" 
                    title="YouTube video player" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                  </iframe>
                </div>
                <p>Berikut ini penjelasannya:</p>
                <ul class="list-decimal pl-5 space-y-2 mt-2">
                  <li>
                    <p>Di dalam halaman awal, terdapat informasi umum mengenai tugas. Jika <em>driver</em> sudah sampai di lokasi pelanggan, maka tekan tombol <strong>Klik Jika Sudah Sampai</strong>. Lalu tekan tombol <strong>Lanjut</strong>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/general-info-2.png" alt="Halaman Informasi Utama - Pending GR" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada opsi <strong>Status Delivery</strong>, pilih opsi <strong>Pending GR</strong>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/status-delivery.png" alt="Status Delivery - Pending GR" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada <strong>Alasan</strong>, isikan alasan secara <u>jelas, detail, dan lengkap</u>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/reason.png" alt="Alasan - Pending GR" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada <strong>Photo Delivery</strong>, foto barang yang diterima oleh pelanggan (beserta PIC penerima) di lokasi pelanggan yang dikirim</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/photo-delivery.png" alt="Photo Delivery - Pending GR" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada <strong>Nama Penerima PIC</strong>, isikan dengan nama PIC penerima barang.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/pic-name.png" alt="Nama PIC - Pending GR" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada <strong>Tanda Tangan Penerima</strong>, isikan tanda tangan PIC yang menerima. Lalu tekan tombol <strong>Lanjut</strong></p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/sign.png" alt="Tanda Tangan - Pending GR" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                  <li>
                    <p>Pada opsi <strong>GPS Sesuai</strong>, sebagai contoh akan dipilih <strong>Ya</strong>. Lalu tekan tombol <strong>Selesaikan Tugas</strong>.</p>
                    <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                        <img src="/images/tutorial/driver/confirm-location-4.png" alt="GPS Sesuai - Pending GR" style="width: 100%; border-radius: 4px;" />
                    </div>
                  </li>
                </ul>
                `},{type:"text",content:`
                <p>Pada saat <em>driver</em> menerima tugas dengan alur <em>Pending GR</em>, maka terdapat beberapa perbedaan dalam pengisian kolomnya.</p>
                <p>Video dibawah ini adalah contoh pengisian tugas dengan alur pending GR yang <strong>sukses</strong> dan <strong>pending</strong>.</p>
                <div style="margin-top: 10px; margin-bottom: 10px;">
                  <iframe 
                    width="100%" 
                    height="450" 
                    src="https://www.youtube.com/embed/N-ZUemoeIGE" 
                    title="YouTube video player" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                  </iframe>
                </div>
                <p class=" font-bold text-2xl underline mb-2">Status Sukses</p>
                <p>Berikut ini alur pengerjaan tugas dengan alur Pending GR yang <strong>sukses</strong>. Pada halaman tugas Pending GR ini, hanya terdapat 1 halaman. Terdapat informasi umum terkait tugas tersebut. Lalu pilih status GR <strong>Sukses</strong> dan tekan tombol <strong>Selesaikan Tugas</strong>.</p>  
                <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                    <img src="/images/tutorial/driver/pending-gr-1.png" alt="Pending GR - Sukses" style="width: 100%; border-radius: 4px;" />
                </div>
                
                <p class=" font-bold text-2xl underline mb-2">Status Pending</p>  
                <p>Berikut ini alur pengerjaan tugas dengan alur Pending GR yang <strong>pending</strong>. Pada halaman tugas Pending GR ini, hanya terdapat 1 halaman. Terdapat informasi umum terkait tugas tersebut. Lalu pilih status GR <strong>Pending</strong> dan isikan alasannya secara <u>jelas, detail, dan lengkap</u>. Lalu tekan tombol <strong>Selesaikan Tugas</strong>.</p>  
                <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                    <img src="/images/tutorial/driver/pending-gr-2.png" alt="Pending GR - Pending" style="width: 100%; border-radius: 4px;" />
                </div>
                `}]}]}]},{id:"driver-end-trip",category:"driver",title:"Akhiri Perjalanan",blocks:[{type:"text",content:`<p>Setelah <em>driver</em> berhasil mengerjakan semua tugas yang diterima, <em>driver</em> perlu menyelesaikan perjalanan pada hari itu. Hal ini bertujuan untuk mencatat waktu akhir pekerjaan yang digunakan sebagai acuan akhir untuk menghitung lama waktu pekerjaannya.</p>
        <p class='underline mb-2'>Perhatikan video berikut ini:</p>
        <div style="margin-top: 10px; margin-bottom: 10px;">
          <iframe 
            width="100%" 
            height="450" 
            src="https://www.youtube.com/embed/w-WLEAMs4EI" 
            title="YouTube video player" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowfullscreen>
          </iframe>
        </div>
        `},{type:"text",content:`
          <p>Berikut ini penjelasannya:</p>
          <ul class="list-decimal pl-5 space-y-2 mt-2">
          <li>
            <p>Saat semua tugas sudah dikerjakan, harus mengakhiri perjalanan yang sudah dilakukan. Untuk melakukan akhiri perjalanan, tekan tombol Pengaturan.</p>
            <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                <img src="/images/tutorial/driver/end-trip-1.png" alt="Akhiri Perjalanan - 1" style="width: 100%; border-radius: 4px;" />
            </div>
          </li>
          <li>
            <p>Di dalam menu pengaturan, terdapat waktu pelacakan dari awal perjalanan dimulai. Tekan tombol Akhiri Perjalanan (<em>End Trip</em>).</p>
            <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                <img src="/images/tutorial/driver/end-trip-2.png" alt="Akhiri Perjalanan - 2" style="width: 100%; border-radius: 4px;" />
            </div>
          </li>
          <li>
            <p><em>Driver</em> harus dalam <strong>radius 500 meter</strong> dari gudang untuk dapat mengakhiri perjalanan. Tekan tombol Akhiri (<em>End</em>).</p>
            <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                <img src="/images/tutorial/driver/end-trip-3.png" alt="Akhiri Perjalanan - 3" style="width: 100%; border-radius: 4px;" />
            </div>
          </li>
          <li>
            <p>Saat proses berhasil, akan muncul konfirmasi bahwa perjalanan telah diakhiri. Tekan tombol Selesai (<em>Done</em>).</p>
            <div style="margin-top: 10px; margin-bottom: 10px; width: 40%;" class="mx-auto">
                <img src="/images/tutorial/driver/end-trip-4.png" alt="Akhiri Perjalanan - 4" style="width: 100%; border-radius: 4px;" />
            </div>
          </li>
        </ul>`}]}];function C(){let{t:a,localeCode:t,isIndonesian:i}=(0,r.useLanguage)(),[l,m]=(0,s.useState)("planner"),[c,k]=(0,s.useState)(null),[b,h]=(0,s.useState)(null),[x,y]=(0,s.useState)(!1),[v,w]=(0,s.useState)(""),T={planner:{headerBg:"bg-sky-100 dark:bg-sky-900/30",headerText:"text-sky-800 dark:text-sky-400",level1:"bg-sky-50 dark:bg-sky-900/20 text-sky-700 dark:text-sky-300",level2:"bg-sky-50/95 dark:bg-sky-900/10 text-sky-600 dark:text-sky-400",level3:"bg-sky-50/90 dark:bg-transparent text-sky-600 dark:text-sky-500"},driver:{headerBg:"bg-amber-100 dark:bg-amber-900/30",headerText:"text-amber-800 dark:text-amber-400",level1:"bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300",level2:"bg-amber-50/95 dark:bg-amber-900/10 text-amber-600 dark:text-amber-400",level3:"bg-amber-50/90 dark:bg-transparent text-amber-600 dark:text-amber-500"},slate:{headerBg:"bg-slate-100 dark:bg-slate-800/80",headerText:"text-slate-800 dark:text-slate-300",level1:"bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300",level2:"bg-slate-50/95 dark:bg-slate-800/20 text-slate-600 dark:text-slate-400",level3:"bg-slate-50/90 dark:bg-transparent text-slate-600 dark:text-slate-500"}},j=T[l]||T.slate,S=a=>{let e=D.filter(e=>e.category===a),t=new Set(e.map(a=>a.id)),i=new Set;return e.forEach(a=>{a.subTopics&&a.subTopics.forEach(a=>{a.subSubTopics&&a.subSubTopics.length>0&&i.add(a.id)})}),{level1:t,level2:i}},[P,C]=(0,s.useState)(()=>S("planner").level1),[B,L]=(0,s.useState)(()=>S("planner").level2),N=(0,s.useMemo)(()=>{let a=D.filter(a=>a.category===l);if(v.trim()){let e=v.toLowerCase();return a.reduce((a,t)=>{let i=t.title.toLowerCase().includes(e),n=[];return t.subTopics&&t.subTopics.forEach(a=>{let t=a.title.toLowerCase().includes(e),r=[];a.subSubTopics&&(r=a.subSubTopics.filter(a=>a.title.toLowerCase().includes(e))),(i||t||r.length>0)&&n.push({...a,subSubTopics:i||t?a.subSubTopics:r})}),(i||n.length>0)&&a.push({...t,subTopics:n.length>0?n:t.subTopics}),a},[])}return a},[l,v]),M=c||(N.length>0?N[0]:null);(0,s.useEffect)(()=>{window.scrollTo({top:0,behavior:"smooth"})},[M]);let A=async t=>{let i=t.charAt(0).toUpperCase()+t.slice(1);y(!0);try{let n=D.filter(a=>a.category===t);if(0===n.length)return void(0,p.toastError)(a("common.no_data"));let r=await (0,g.pdf)((0,e.jsx)(f,{category:t,topics:n})).toBlob(),l=URL.createObjectURL(r),s=document.createElement("a");s.href=l,s.download=`Manual ${i} TMS.pdf`,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(l)}catch(e){(0,p.toastError)(a("common.toast.error",{error:e}))}finally{(0,p.toastSuccess)(a("common.toast.success")),y(!1)}},K=[{label:a("help.planner_guide"),value:"planner"},{label:a("help.driver_guide"),value:"driver"}],E={planner:"bg-sky-200 dark:bg-sky-900 text-sky-700 dark:text-sky-300",driver:"bg-amber-200 dark:bg-amber-900 text-amber-700 dark:text-amber-300"};return(0,e.jsxs)(e.Fragment,{children:[b&&(0,e.jsx)(d,{src:b.src,alt:b.alt,onClose:()=>h(null)},b.src),(0,e.jsxs)("div",{className:"max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-6",children:[(0,e.jsxs)("div",{className:"flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 border-b border-gray-200 dark:border-slate-700 pb-6",children:[(0,e.jsxs)("div",{className:"text-left min-w-sm max-w-xl",children:[(0,e.jsx)("h1",{className:"text-3xl font-bold text-gray-900 dark:text-slate-200",suppressHydrationWarning:!0,children:a("help.title")}),(0,e.jsx)("p",{className:"text-slate-500 dark:text-slate-400 mt-1",suppressHydrationWarning:!0,children:a("help.subtitle")}),(0,e.jsx)("p",{className:"text-slate-400 mt-1 text-xs italic",suppressHydrationWarning:!0,children:a("help.last_update",{date:(0,u.formatLongDate)("02/12/2026",t)})}),!i&&(0,e.jsx)("p",{className:"text-slate-400 mt-1 text-xs italic",suppressHydrationWarning:!0,children:(0,e.jsxs)("span",{className:"text-red-600 dark:text-red-300",children:["*",a("help.notice")]})})]}),(0,e.jsx)("div",{className:"flex bg-gray-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-600 p-1 rounded-lg",children:K.map(a=>{let t=l===a.value;return(0,e.jsx)("button",{onClick:()=>(a=>{m(a),k(null),w("");let{level1:e,level2:t}=S(a);C(e),L(t)})(a.value),className:`px-4 py-2 rounded-md text-sm font-medium transition-all capitalize ${t?`${E[a.value]||"bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200"} shadow`:"text-gray-400 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200 cursor-pointer"}`,children:a.value},a.value)})})]}),(0,e.jsxs)("div",{className:"flex flex-col lg:flex-row gap-8 min-h-[600px]",children:[(0,e.jsx)("aside",{className:"w-full lg:w-1/4 shrink-0",children:(0,e.jsxs)("div",{className:"sticky top-24 flex flex-col gap-4",children:[(0,e.jsx)("div",{className:"w-full",children:(0,e.jsx)(n.default,{value:v,onChange:a=>{if(w(a),a.trim()){let e=a.toLowerCase(),t=new Set,i=new Set;D.filter(a=>a.category===l).forEach(a=>{let n=!1;a.title.toLowerCase().includes(e)&&(n=!0),a.subTopics&&a.subTopics.forEach(a=>{let t=a.title.toLowerCase().includes(e),r=!1;a.subSubTopics&&a.subSubTopics.some(a=>a.title.toLowerCase().includes(e))&&(r=!0,i.add(a.id)),(t||r)&&(n=!0,a.subSubTopics&&a.subSubTopics.length>0&&i.add(a.id))}),n&&t.add(a.id)}),C(t),L(i)}else{let{level1:a,level2:e}=S(l);C(a),L(e)}},placeholder:a("help.placeholder"),width:"w-full",className:"shadow-sm"})}),(0,e.jsxs)("div",{className:"bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden dark:bg-slate-800 dark:border-slate-600",children:[(0,e.jsx)("div",{className:`px-4 py-3 border-b border-gray-100 dark:border-slate-700 text-slate-900 dark:text-slate-100 ${j.headerBg}`,children:(0,e.jsx)("h3",{className:`font-semibold text-sm uppercase ${j.headerText}`,suppressHydrationWarning:!0,children:a("help.categories")})}),(0,e.jsx)("nav",{className:"p-2 space-y-1 max-h-[60vh] overflow-y-auto",children:N.length>0?N.map(a=>{let t=M?.id===a.id,i=a.subTopics&&a.subTopics.length>0,n=P.has(a.id);return(0,e.jsxs)("div",{className:"mb-1",children:[(0,e.jsxs)("div",{className:`group flex items-center justify-between w-full px-3 py-2.5 rounded-md text-sm font-bold transition-all ${t?j.level1:"text-slate-700 hover:bg-gray-50 dark:text-slate-200 dark:hover:bg-slate-700/50 cursor-pointer"}`,onClick:()=>(a=>{if(k(a),a.subTopics&&a.subTopics.length>0){let e=new Set(P);e.has(a.id)||(e.add(a.id),C(e))}})(a),children:[(0,e.jsx)("span",{className:"flex-1 truncate",children:a.title}),i&&(0,e.jsx)("button",{onClick:e=>{var t;let i;return t=a.id,e.stopPropagation(),void((i=new Set(P)).has(t)?i.delete(t):i.add(t),C(i))},className:"p-1 rounded-full hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors ml-2 focus:outline-none",children:(0,e.jsx)("svg",{className:`w-4 h-4 transition-transform duration-200 text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300 ${n?"rotate-90":"rotate-0"}`,fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:(0,e.jsx)("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5l7 7-7 7"})})})]}),i&&n&&(0,e.jsx)("div",{className:"mt-1 ml-3 pl-3 border-l-2 border-gray-100 dark:border-slate-700 space-y-1 animate-in slide-in-from-top-1 duration-200",children:a.subTopics.map(a=>{let t=M?.id===a.id,i=a.subSubTopics&&a.subSubTopics.length>0,n=B.has(a.id);return(0,e.jsxs)("div",{children:[(0,e.jsxs)("div",{className:"flex items-center justify-between w-full",children:[(0,e.jsx)("button",{onClick:()=>k(a),className:`flex-1 text-left px-3 py-2 rounded-md text-sm font-medium transition-all truncate ${t?j.level2:"text-slate-500 hover:bg-gray-50 dark:text-slate-400 dark:hover:bg-slate-700/30 cursor-pointer"}`,children:a.title}),i&&(0,e.jsx)("button",{onClick:e=>{var t;let i;return t=a.id,e.stopPropagation(),void((i=new Set(B)).has(t)?i.delete(t):i.add(t),L(i))},className:"p-1 mr-1 rounded-full hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors ml-1 focus:outline-none",children:(0,e.jsx)("svg",{className:`w-3 h-3 transition-transform duration-200 text-slate-400 dark:text-slate-500 ${n?"rotate-90":"rotate-0"}`,fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:(0,e.jsx)("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5l7 7-7 7"})})})]}),i&&n&&(0,e.jsx)("div",{className:"ml-4 pl-3 border-l border-gray-200 dark:border-slate-700 space-y-1 mt-1",children:a.subSubTopics.map(a=>{let t=M?.id===a.id;return(0,e.jsx)("button",{onClick:()=>k(a),className:`w-full text-left px-3 py-1.5 rounded-md text-xs font-medium transition-all truncate ${t?j.level3:"text-slate-500 hover:bg-gray-50 dark:text-slate-400 dark:hover:bg-slate-700/30 cursor-pointer"}`,children:a.title},a.id)})})]},a.id)})})]},a.id)}):(0,e.jsx)("div",{className:"p-4 text-center text-sm text-gray-400",suppressHydrationWarning:!0,children:a("common.no_data")})})]}),(0,e.jsxs)("div",{className:"space-y-2 pl-1",children:[(0,e.jsx)("p",{className:"text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2",children:a("common.download")}),K.map(t=>{let i=t.value,n=l===i;return(0,e.jsxs)("button",{onClick:()=>A(i),disabled:x,className:`w-full flex items-center justify-center gap-2 text-sm text-slate-600 dark:text-slate-300 border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${"driver"===i?"hover:text-amber-600 dark:hover:text-amber-400 hover:border-amber-300 dark:hover:border-amber-700":"hover:text-sky-600 dark:hover:text-sky-400 hover:border-sky-300 dark:hover:border-sky-700"}`,children:[x?(0,e.jsx)("span",{className:`animate-spin h-4 w-4 border-2 border-gray-300 dark:border-slate-600 ${n?"border-t-sky-600 dark:border-t-sky-400":"border-t-amber-600 dark:border-t-amber-400"} rounded-full`}):(0,e.jsx)("svg",{className:"w-4 h-4",fill:"currentColor",viewBox:"0 0 24 24",children:(0,e.jsx)("path",{d:"M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"})}),x?a("common.downloading"):t.label]},i)})]})]})}),(0,e.jsx)("main",{className:"w-full lg:w-3/4",children:M?(0,e.jsxs)("div",{className:"bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-600 shadow-sm p-6 sm:p-10 animate-in fade-in slide-in-from-bottom-2 duration-300",children:[(0,e.jsxs)("div",{className:"mb-6 pb-6 border-b border-gray-100 dark:border-slate-700",children:[(0,e.jsx)("span",{className:`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset uppercase mb-3 ${"planner"===l?"bg-sky-50 dark:bg-sky-900/30 text-sky-700 dark:text-sky-400 ring-sky-600/20 dark:ring-sky-400/20":"driver"===l?"bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 ring-amber-600/20 dark:ring-amber-400/20":"bg-gray-50 dark:bg-slate-700 text-gray-600 dark:text-slate-300 ring-gray-500/10 dark:ring-slate-500/20"}`,children:a("help.module",{category:l})}),(0,e.jsx)("h2",{className:"text-3xl font-bold text-slate-900 dark:text-slate-100",children:M.title})]}),(0,e.jsx)("div",{className:"content-area",children:M.blocks&&M.blocks.length>0?M.blocks.map((a,t)=>(0,e.jsx)(o,{block:a,onImageClick:h},t)):(0,e.jsx)("div",{className:"prose prose-slate max-w-none text-slate-600 dark:text-slate-200 leading-relaxed",dangerouslySetInnerHTML:{__html:M.content||"<p>Konten sedang diperbarui.</p>"}})})]},M.id):(0,e.jsxs)("div",{className:"h-full flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 dark:border-slate-700 rounded-xl bg-gray-50/50 dark:bg-slate-800/50",children:[(0,e.jsx)("svg",{className:"w-12 h-12 mb-2 opacity-50",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:(0,e.jsx)("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:1.5,d:"M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"})}),a("common.no_data")]})})]})]})]})}function B(){let a,n=(0,t.c)(1);return n[0]===Symbol.for("react.memo_cache_sentinel")?(a=(0,e.jsx)(i.default,{mainClassName:"items-center px-4",children:(0,e.jsx)(C,{})}),n[0]=a):a=n[0],a}a.s(["default",()=>B],83830)}]);