const slowa = document.querySelector("#slowo");
const haslo = document.querySelector("#haslo");
const idg = document.querySelector("#main_gry");
const koniec = document.querySelector("#koniec");
let punkty = 0;
let hasla_dlugosc = hasla.length;
let losowe = Math.floor(Math.random()*hasla_dlugosc);
let runda=1;

function next(ile) {
    runda+=1;
    punkty+=ile;
    console.log(hasla_dlugosc);
    if(runda>21) {
        document.querySelector("#pkt").innerText=`${punkty}`;
        idg.style.display="none";
        koniec.style.display="block";
    }
    else {
        losowe=Math.floor(Math.random()*hasla_dlugosc);
        haslo.innerText=hasla[losowe];
        hasla.splice(losowe, 1);
        hasla_dlugosc=hasla.length;
    }
}
next(0)