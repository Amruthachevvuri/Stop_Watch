const currenttime = document.querySelector(".para");
const buttonparent = document.querySelector(".btn-container");

let sec = 0, min = 0, hrs = 0,timerid;

function handleButtonClick(event) {
    const button = event.target.name;
    if (button == "start") {
        timerid=setInterval(()=>{
        sec++;
        if(sec>=60) {
            sec=0;
            min++;
            if(min>=60) {
                min=0;
                hrs++;
            }
        }
        currenttime.innerText =`${hrs <10 ? `0${hrs}`: hrs}:${min <10 ? `0${min}`: min}: ${sec <10 ? `0${sec}`: sec}`;
    },100);
}
if(button=="stop") {
    clearInterval(timerid);
}
if(button=="reset") {
    clearInterval(timerid);
    sec=min=hrs=0;
    currenttime.innerText =`${hrs <10 ? `0${hrs}`: hrs}:${min <10 ? `0${min}`: min}: ${sec <10 ? `0${sec}`: sec}`;
}
}

buttonparent.addEventListener("click", handleButtonClick);
