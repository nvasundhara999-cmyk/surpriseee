function nextPage(pageNumber){

    let current = document.querySelector(".active");

    current.style.opacity = "0";

    setTimeout(() => {

        current.classList.remove("active");

        let next = document.getElementById("page" + pageNumber);

        next.classList.add("active");
        
        if(pageNumber === 8){
startTwinScan();
}

        if(pageNumber === 5){
launchConfetti();
}

        next.style.opacity = "0";

        setTimeout(()=>{
            next.style.opacity = "1";
        },100);

    },400);
}
function launchConfetti(){

const container =
document.getElementById("confetti-container");

if(!container) return;

container.innerHTML = "";

const emojis = [
"🎉",
"🎊",
"✨",
"🎁",
"⭐"
];

for(let i=0;i<40;i++){

const confetti =
document.createElement("div");

confetti.classList.add("confetti");

confetti.innerHTML =
emojis[Math.floor(Math.random()*emojis.length)];

confetti.style.left =
Math.random()*100 + "%";

confetti.style.animationDuration =
(2 + Math.random()*2) + "s";

container.appendChild(confetti);

}

}
function startTwinScan(){

const output =
document.getElementById("scan-output");

const result =
document.getElementById("resultBox");

if(!output || !result) return;

output.innerHTML = "";

const messages = [

"Initializing Scan...",

"✓ Personality Match Found",

"✓ Positive Vibes Detected",

"✓ Daily Chaos Detected",

"✓ Friendship Pattern Found",

"✓ Twin Behaviour Detected"

];

messages.forEach((msg,index)=>{

setTimeout(()=>{

const p =
document.createElement("p");

p.className = "scan-line";

p.textContent = msg;

output.appendChild(p);

},1000*index);

});

setTimeout(()=>{
    result.style.display="block";
    animateScore();
},6500);

setTimeout(()=>{
    document.querySelectorAll(".scan-photo").forEach(img=>{
        img.style.opacity="1";
    });
},1000);
}
function animateScore(){

    let score = 0;

    const scoreText =
    document.getElementById("scoreNumber");

    const scoreBar =
    document.getElementById("scoreFill");

    const interval = setInterval(()=>{

        score += 1;

        scoreText.textContent = score + "%";

        if(score >= 99){

            scoreText.textContent = "98.7%";

            scoreBar.style.width = "98.7%";

            clearInterval(interval);
        }

    },20);

}
function openLetter(){

document.getElementById("envelopePage").style.display="none";

document.getElementById("letterPage").style.display="block";

}
document.querySelectorAll(".memory-file").forEach(file => {
    file.addEventListener("click", () => {
        file.classList.toggle("active");
    });
});

function showFinalReport() {
    document.getElementById("letterPage").style.display = "none";
    document.getElementById("finalReportPage").style.display = "block";

    typeFinalMessage();
}
function typeFinalMessage() {
    const text = `Over time, I’ve realized something.

You’re genuinely one of the kindest people I know.

You have this calm presence that somehow makes things feel lighter.

Even during stressful moments, you made things easier just by being there.

Out of all the unexpected things college gave me,
our friendship is definitely one of the best. 💙`;

    const target = document.getElementById("typedText");

    if (!target) {
        console.log("typedText element NOT found");
        return;
    }

    target.innerHTML = "";

    let i = 0;

    function typeChar() {
        if (i < text.length) {
            if (text[i] === "\n") {
                target.innerHTML += "<br><br>";
            } else {
                target.innerHTML += text[i];
            }
            i++;
            setTimeout(typeChar, 60);
        }
    }

    typeChar();
}
