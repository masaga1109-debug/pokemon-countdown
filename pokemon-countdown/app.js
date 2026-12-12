const TOTAL_DAYS = 90;
const TOTAL*POKEMON = 1025;

const startKey = *pokemon-countdown-start";

if(!loc*lStorage.getItem(startKey)){
    l*calStorage.setItem(
        startK*y,
        new Date().toISOString(*
    );
}

const startDate =
new D*te(
    localStorage.getItem(start*ey)
);

const targetDate =
new Dat*(
    startDate.getTime() +
    TO*AL_DAYS *
    24 *
    60 *
    60**
    1000
);

function getPokemon*d(){

    if(!localStorage.getItem*"pokemon-order")){

        const *rr =
        [...Array(TOTAL_POKEMON)]
        .map((_,i)=>i+1);

   *    for(let i=arr.length-1;i>0;i--*{

            const j =
         *  Math.floor(
                Math*random() *
                (i+1)
 *          );

            [arr[i],arr[j]]
            =
            [arr[j],arr[i]];
        }

        *ocalStorage.setItem(
            "*okemon-order",
            JSON.st*ingify(arr)
        );
    }

    *onst order =
    JSON.parse(
     *  localStorage.getItem(
          * "pokemon-order"
        )
    );
*    const day =
    Math.floor(
  *   Date.now() /
      86400000
   *);

    return order[
      day %
      TOTAL_POKEMON
    ];
}

funct*on updatePokemon(daysLeft){

    c*nst legendary =
    [
        144,
        145,
        146,
        249,
        250,
        150,
        151
    ];

    let id;

    if*daysLeft <= 7 && daysLeft > 0){

 *      id =
        legendary[
            7 - daysLeft
        ];

  * }else{

        id =
        getP*kemonId();
    }

    document.get*lementById(
        "pokemonImg"
 *  ).src =
`https://raw.githubuserc*ntent.com/PokeAPI/sprites/master/s*rites/pokemon/other/official-artwo*k/${id}.png`;

    document.getEle*entById(
        "pokemonName"
   *).textContent =
    `寶可夢 No.${id}`*
}

function updateClock(){

    c*nst now =
    new Date();

    con*t h =
    now.getHours() % 12;

  * const m =
    now.getMinutes();

*   const s =
    now.getSeconds();*
    document.getElementById(
    *   "hour"
    ).style.transform =
*   `translateX(-50%) rotate(${h*30*m/2}deg)`;

    document.getElemen*ById(
        "minute"
    ).style*transform =
    `translateX(-50%) *otate(${m*6}deg)`;

    document.g*tElementById(
        "second"
   *).style.transform =
    `translate*(-50%) rotate(${s*6}deg)`;

    do*ument.getElementById(
        "clo*kTime"
    ).textContent =
    now*toLocaleString("zh-TW");
}

functi*n updateCountdown(){

    const no* =
    new Date();

    const diff*=
    targetDate - now;

    let d*ys =
    Math.ceil(
        diff /*        86400000
    );

    if(da*s < 0){
        days = 0;
    }

 *  document.getElementById(
       *"countdown"
    ).textContent =
  * `剩餘 ${days} 天`;

    const progre*s =
    (
      (
        TOTAL_DA*S - days
      ) / TOTAL_DAYS
    * * 100;

    document.getElementBy*d(
        "progress"
    ).style.*idth =
    progress + "%";

    up*atePokemon(days);

    if(days > 6*){

        document.body.style.ba*kground =
        "linear-gradient*135deg,#1565c0,#1b5e20)";

    }
 *  else if(days > 30){

        doc*ment.body.style.background =
     *  "linear-gradient(135deg,#fbc02d,*f57f17)";
    }
    else if(days >*7){

        document.body.style.b*ckground =
        "linear-gradien*(135deg,#ef6c00,#c62828)";
    }
 *  else{

        document.body.sty*e.background =
        "linear-gra*ient(135deg,#4a148c,#880e4f)";
   *}
}

function update(){

    updat*Clock();
    updateCountdown();
}
*update();

setInterval(update,1000);

if("serviceWorker" in navigator){

    navigator.serviceWorker.register(
        "./service-worker.js"
    );
}