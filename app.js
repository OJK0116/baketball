let selectedPlayer=null
let action=null
let result=null

let stats={

made:0,
miss:0,
turnover:0,

ftMade:0,
ftMiss:0

}

let actions=[]

const canvas=document.getElementById("courtCanvas")
const ctx=canvas.getContext("2d")

const court=document.getElementById("court")

court.onload=function(){

canvas.width=court.width
canvas.height=court.height

}

function initPlayers(){

let container=document.getElementById("players")

for(let i=1;i<=12;i++){

let div=document.createElement("div")

div.innerText="Player "+i

div.onclick=function(){

document.querySelectorAll(".players div")
.forEach(p=>p.classList.remove("active"))

div.classList.add("active")

selectedPlayer=i

}

div.ondblclick=function(){

let name=prompt("Rename Player")

if(name) div.innerText=name

}

container.appendChild(div)

}

}

initPlayers()


function setQuarter(q){}


function setAction(a){

action=a

if(a==="FT"||a==="2PT"||a==="3PT"){

document.getElementById("resultPopup").style.display="block"

}

}


function setResult(r){

result=r

document.getElementById("resultPopup").style.display="none"

if(action==="FT"){

if(result==="made") stats.ftMade++
else stats.ftMiss++

updateStats()

}

}


canvas.addEventListener("click",function(e){

if(!selectedPlayer||!action) return

let rect=canvas.getBoundingClientRect()

let x=e.clientX-rect.left
let y=e.clientY-rect.top

if(action==="2PT"||action==="3PT"){

drawShot(x,y,action,result)

if(result==="made") stats.made++
else stats.miss++

actions.push({x,y,action,result})

}

if(action==="TO"){

drawTO(x,y)

stats.turnover++

actions.push({x,y,action})

}

if(action==="FOUL"){

drawFoul(x,y)

actions.push({x,y,action})

}

updateStats()

})


function drawShot(x,y,type,result){

ctx.beginPath()

ctx.arc(x,y,8,0,Math.PI*2)

if(type==="2PT"){

ctx.fillStyle=result==="made"?"red":"black"

}

if(type==="3PT"){

ctx.fillStyle=result==="made"?"yellow":"gray"

}

ctx.fill()

}


function drawTO(x,y){

ctx.strokeStyle="lime"

ctx.lineWidth=3

ctx.beginPath()

ctx.moveTo(x-8,y-8)
ctx.lineTo(x+8,y+8)

ctx.moveTo(x+8,y-8)
ctx.lineTo(x-8,y+8)

ctx.stroke()

}


function drawFoul(x,y){

ctx.beginPath()

ctx.arc(x,y,10,0,Math.PI*2)

ctx.strokeStyle="blue"

ctx.stroke()

}


function undo(){

actions.pop()

ctx.clearRect(0,0,canvas.width,canvas.height)

actions.forEach(a=>{

if(a.action==="TO") drawTO(a.x,a.y)

else if(a.action==="FOUL") drawFoul(a.x,a.y)

else drawShot(a.x,a.y,a.action,a.result)

})

}


function updateStats(){

let fg=Math.round(stats.made/(stats.made+stats.miss||1)*100)

let ft=Math.round(stats.ftMade/(stats.ftMade+stats.ftMiss||1)*100)

let to=Math.round(stats.turnover/(stats.made+stats.miss+stats.turnover||1)*100)

document.getElementById("fg").innerText=fg
document.getElementById("ft").innerText=ft
document.getElementById("to").innerText=to

}


function downloadPDF(){

let report="Basketball Game Report\n\n"

report+="FG% : "+document.getElementById("fg").innerText+"%\n"
report+="FT% : "+document.getElementById("ft").innerText+"%\n"
report+="TO% : "+document.getElementById("to").innerText+"%\n\n"

report+="Total Actions : "+actions.length

let win=window.open("","","width=600,height=600")

win.document.write("<pre>"+report+"</pre>")

win.print()

}