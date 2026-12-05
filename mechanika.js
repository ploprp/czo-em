const slowa = document.querySelector("#slowo");
const haslo = document.querySelector("#haslo");
const idg = document.querySelector("#main_gry");
const koniec = document.querySelector("#koniec");
const pokaz_czas = document.querySelector("#czas");
let punkty = 0;
let hasla_dlugosc = hasla.length;
let losowe = Math.floor(Math.random()*hasla_dlugosc);
let runda=1;
let czas = 30;
let odliczanie = null;
let limitCzasu = null;

function next(ile) {
    runda+=1;
    punkty+=ile;
    console.log(hasla_dlugosc);
    if(runda>21) {
        document.querySelector("#pkt").innerText=`${punkty}`;
        idg.style.display="none";
        koniec.style.display="block";
        clearInterval(odliczanie);
        clearTimeout(limitCzasu);
    }
    else {
        losowe=Math.floor(Math.random()*hasla_dlugosc);
        haslo.innerText=hasla[losowe];
        hasla.splice(losowe, 1);
        hasla_dlugosc=hasla.length;
        zegar();
    }
}
next(0)


function zegar() {
    clearInterval(odliczanie);
    clearTimeout(limitCzasu);
    czas = 30;
    pokaz_czas.innerText=czas;
    odliczanie = setInterval(() => {
        czas--;
        if (czas >= 0) {
            pokaz_czas.innerText=String(czas).padStart(2, "0");
        }
    }, 1000);

    limitCzasu = setTimeout(() => {
        clearInterval(odliczanie);
        next(0);
    }, 30000);
}
