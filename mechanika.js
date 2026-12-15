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
    pokazNiebieskiGradient()
    runda+=1;
    punkty+=ile;
    console.log(hasla_dlugosc);
    if(runda>16) {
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





function pokazNiebieskiGradient() {
  const overlay = document.createElement('div');

  Object.assign(overlay.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100vw',
    height: '100vh',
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
    pokazNiebieskiGradient()
    runda+=1;
    punkty+=ile;
    console.log(hasla_dlugosc);
    if(runda>16) {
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





function pokazNiebieskiGradient() {
  const overlay = document.createElement('div');

  Object.assign(overlay.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    width: '100vw',
    height: '100vh',
    background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.2) 0%, rgba(14, 116, 144, 0.2) 100%)',
    pointerEvents: 'none',
    zIndex: '999999',
    opacity: '0',
    transition: 'opacity 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)'
  });

  document.body.appendChild(overlay);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      overlay.style.opacity = '1';
    });
  });

  setTimeout(() => {
    overlay.style.opacity = '0';

    overlay.addEventListener('transitionend', () => {
      overlay.remove();
    }, { once: true });
  }, 1000);
}
    pointerEvents: 'none',
    zIndex: '999999',
    opacity: '0',
    transition: 'opacity 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)'
  });

  document.body.appendChild(overlay);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      overlay.style.opacity = '1';
    });
  });

  setTimeout(() => {
    overlay.style.opacity = '0';

    overlay.addEventListener('transitionend', () => {
      overlay.remove();
    }, { once: true });
  }, 1000);
}
