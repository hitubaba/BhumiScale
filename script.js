const $=s=>document.querySelector(s);
const input=$("#videoUrl"), error=$("#error"), result=$("#result");
function getId(raw){
 try{
  const u=new URL(raw.trim()); let id="";
  if(u.hostname==="youtu.be"||u.hostname.endsWith(".youtu.be")) id=u.pathname.split("/").filter(Boolean)[0]||"";
  else if(u.hostname==="youtube.com"||u.hostname.endsWith(".youtube.com")){
   id=u.searchParams.get("v")||"";
   if(!id){const p=u.pathname.split("/").filter(Boolean);if(["shorts","embed","live"].includes(p[0]))id=p[1]||"";}
  }
  return /^[A-Za-z0-9_-]{11}$/.test(id)?id:null;
 }catch{return null}
}
function preview(){
 error.textContent="";result.classList.add("hidden");
 const raw=input.value.trim(),id=getId(raw);
 if(!raw){error.textContent="Please paste a YouTube video URL.";return}
 if(!id){error.textContent="That link doesn't look like a valid YouTube video URL.";return}
 const canonical=`https://www.youtube.com/watch?v=${id}`;
 $("#thumb").src=`https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
 $("#thumb").onerror=()=>{$("#thumb").src=`https://i.ytimg.com/vi/${id}/mqdefault.jpg`};
 $("#videoId").textContent=`Video ID: ${id}`;
 $("#videoTitle").textContent="YouTube video preview";
 $("#watchLink").href=canonical;
 $("#player").src=`https://www.youtube-nocookie.com/embed/${id}`;
 $("#copyBtn").onclick=async()=>{try{await navigator.clipboard.writeText(canonical);$("#copyBtn").textContent="Copied ✓"}catch{$("#copyBtn").textContent="Copy unavailable"}};
 result.classList.remove("hidden");result.scrollIntoView({behavior:"smooth",block:"start"});
}
$("#previewBtn").addEventListener("click",preview);
input.addEventListener("keydown",e=>{if(e.key==="Enter")preview()});
$("#themeBtn").addEventListener("click",()=>{document.body.classList.toggle("light");$("#themeBtn").textContent=document.body.classList.contains("light")?"☀":"☾"});
$("#year").textContent=new Date().getFullYear();
