const ribSound = new Audio('weird-route-jingle.mp3');
const rib2Sound = new Audio('echo4b.mp3');

ribka.style.width = '150px';
ribka.style.height = '150px';
var wid = 150
function rib() {
    wid += 10
    ribka.style.width = `${wid}px`;
    ribka.style.height = `${wid}px`;
    if (wid <= 200) {
        alert("stop")
        ribSound.currentTime = 0;
        ribSound.play().catch(() => {});
    }
    else if (wid >= 200 && wid <= 450) {
        alert("NET")
        wid += 50
        ribka.style.width = `${wid}px`;
        ribka.style.height = `${wid}px`;
        ribSound.currentTime = 0;
        ribSound.play().catch(() => {});
    }
    else if (wid >= 450) {
        alert("but nobody came")
        rib2Sound.currentTime = 0;
        rib2Sound.play().catch(() => {});
        ribka.style.width = '0px';
        ribka.style.height = '0px';
        text1.innerHTML += "https://drive.google.com/file/d/1SLqV0r7xaYkyMQ8AVntBuMMhOt8CZZ30/view?usp=sharing";
    }    
    
}