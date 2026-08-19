//      handlevogn
var handlevogn = []
let handlevognicon = document.getElementById('handlevognicon')
let handlevognexit = document.getElementById('handlevognexit')
let handlevognhtml = document.getElementById('handlevogn')
handlevognicon.addEventListener('click', function(e){
    handlevognhtml.style.display = 'flex'
})
handlevognexit.addEventListener('click', function(e){
    handlevognhtml.style.display = 'none'
})




//      lager bøker
function fjernbok(id){
    console.log(handlevogn[0][1], id)
    for (let i = handlevogn.length - 1; i >= 0; i--){
        if (handlevogn[i][1] == id){
            if (handlevogn[i][2] > 1){
                handlevogn[i][2]--
            } else if (handlevogn[i][2] <= 1){
                document.getElementById(`vare${id}`).remove()
                handlevogn.splice(i, 1)
            }
        }
    }
    localStorage.setItem('bokhandlelistelagret', JSON.stringify(handlevogn))
    update_handlevogn('')
}

function lag_bok(navn, forfatter, alder, bilde, bokraden){
    let locationbok = document.querySelector(`#${bokraden}`)
    if (navn != ''){
        let boknavn = `bok${navn.split(' ').join('')}`
        locationbok.innerHTML += `<div class="bokboks mindre" id="${boknavn}">
                            <img src="${bilde}" alt="bilde av bok">
                            <h4>${navn}</h4>
                            <p>${forfatter}</p>
                        </div>`
        console.log(locationbok)
    } else{
        locationbok.innerHTML += `<div style="background-color: white; width: 200px; height: 350px;">
                            <img>
                            <h4></h4>
                            <p></p>
                        </div>`
    }
    
}

function lag_bokrad(navn){
    let locationbokrad = document.querySelector('.andreklassikere')
    locationbokrad.innerHTML += `<div id="${navn}" class="rad"></div>`
    console.log(locationbokrad)
}

function lag_knapper(liste){
    let bokelementer = document.querySelectorAll('.bokboks');
    bokelementer.forEach(element => {
        element.addEventListener('click', function() {
            console.log(`Klikket på bok: ${element.querySelector('h4').textContent}`);
            /**
            let tittelbok = element.querySelector('h4').textContent
            let forfatterbok = element.querySelector('p').textContent
            let bildebok = element.querySelector('img').src
            let id = tittelbok.split(' ').join('')
            let handlevogninni = document.querySelector('ul')
            handlevogninni.innerHTML += `<li id="vare${id}">
                        <div>
                            <img src="${bildebok}" alt="">
                            <div class="handlevognbokinformasjon">
                                <h4>${forfatterbok}</h4>
                                <p>${tittelbok}</p>
                            </div>
                        </div>
                        <p onclick="fjernbok('${id}')">&#10006</p>
                    </li>`
                    */
            localStorage.setItem('selectedbok', element.querySelector('h4').textContent)
            let locationroot = location.href.split('/')
            locationroot = location.href.split(locationroot[locationroot.length-1])
            location.href = locationroot.join('undersidebøker.html')
        });

    });
}


function lag_alt(liste, filter){
    if (filter == 'alle'){
        for (i = 0; i < liste.length/5; i++){
            let bokr = `bokrad${i}`
            lag_bokrad(bokr)
            for (y = 0; y < 5; y++){
                if (i*5+y < liste.length){
                    lag_bok(liste[y+i*5].navn, liste[y+i*5].forfatter, liste[y+i*5].alder, liste[y+i*5].bilde, bokr)
                    liste[y+i*5].sted.push(bokr)
                }else{
                    lag_bok('', '', '', '', bokr)
                }
            }
        }
    } else{
        let nyliste = []
        for (i in liste){
            if (liste[i].alder == filter){
                nyliste.push(liste[i])
            }
        }
        for (i = 0; i < nyliste.length/5; i++){
            let bokr = `bokrad${i}`
            lag_bokrad(bokr)
            for (y = 0; y < 5; y++){
                if (i*5+y < nyliste.length){
                    lag_bok(nyliste[y+i*5].navn, nyliste[y+i*5].forfatter, nyliste[y+i*5].alder, nyliste[y+i*5].bilde, bokr)
                    liste[y+i*5].sted.push(bokr)
                } else{
                    lag_bok('', '', '', '', bokr)
                }
            }
        }
    }
    lag_knapper(liste)
    filterinput(liste)
}

function reset(){
    let locationbøker = document.querySelector('.andreklassikere')
    let radelementer = locationbøker.querySelectorAll('.rad')

    radelementer.forEach(rad => {
        rad.remove()
        console.log(rad)
    })
}

function filterinput(liste){
    document.querySelectorAll('input[name="filteralder"]').forEach(radio => {
        radio.addEventListener('change', function(e){
            console.log('hei')
            reset()
            lag_alt(liste, radio.id)
    })
})
    
}

if (localStorage.getItem('bokhandlelistelagret') == null){
    localStorage.setItem('bokhandlelistelagret', '')
    console.log('heieiheie')
} else{
    let lagretdata = localStorage.getItem('bokhandlelistelagret')
    if (lagretdata === ''){
        handlevogn = []
    } else{
        try{
            handlevogn = JSON.parse(lagretdata)
        } catch (e){
            console.error('ingenting i handleliste error gayboy')
            handlevogn = []
        }
    }
}

function update_handlevogn(selectedbok, id){
    let alleredeinne = false
    if (selectedbok != ''){
        for (i in handlevogn){
            if (handlevogn[i][1] == id){
                handlevogn[i][2]++
                alleredeinne = true
                console.log(handlevogn[i][2])
            }
        }
        if (alleredeinne == false){
            handlevogn.push([selectedbok, id, 1])
        }  
        localStorage.setItem('bokhandlelistelagret', JSON.stringify(handlevogn))
        console.log(localStorage.getItem('bokhandlelistelagret'))
    }
    
    let handlevogninni = document.querySelector('ul')
    handlevogninni.innerHTML = ''
    handlevogn.forEach(element => {

        handlevogninni.innerHTML += `<li id="vare${element[1]}">
        <div>
            <img src="${element[0].bilde}" alt="">
            <div class="handlevognbokinformasjon">
                <h4>${element[0].forfatter}</h4>
                <p>${element[0].navn}</p>
            </div>
        </div>
        <p onclick="fjernbok('${element[1]}')">${element[2]}&#10006</p>
    </li>`
    })
    
}

update_handlevogn('')

//      søk
function tp(inputteksten, stedliste){
    let locationroot = location.href.split('/')
    locationroot = location.href.split(locationroot[locationroot.length-1])
    for (i in stedliste){
        if (inputteksten.toUpperCase() == stedliste[i].navn.toUpperCase()){
            location.href = locationroot.join(stedliste[i].sted[0])
            console.log(location.href)
        }
    }
    //funker ikke å scrolle//
    /*
    if (localStorage.getItem('tpsted') != null && localStorage.getItem('tpsted') != '' && localStorage.getItem('tpsted') != 'undefined'){
        console.log(localStorage.getItem('tpsted'))
        var scrollDiv = document.getElementById(localStorage.getItem('tpsted')).offsetTop;
        window.scrollTo({ top: scrollDiv, behavior: 'smooth'});
        console.log('heihfeihfaiehihf')
        //når den er synlig remove ######
        localStorage.removeItem('tpsted')
    }*/
}


function søk(){
    let inp = document.getElementById('searchbar').addEventListener('input', function(e){
        console.log(this.value)
        tp(this.value, fantasybøker)
        tp(this.value, krimbøker)
        tp(this.value, scifibøker)
        tp(this.value, historiebøker)
        
        /* 
        for (i in kebaber){
            if (this.value.toUpperCase() == kebaber[i].navn.toUpperCase()){
                let domainName = window.location.hostname;
                window.open(`http://${domainName}:5500/handlemat/kebab.html`, "mywindow");
                
                var scrollDiv = document.getElementById(`${kebaber[i].sted[1]}`).offsetTop;
                window.scrollTo({ top: scrollDiv, behavior: 'smooth'});
    
            }
        }
            */
    })
}
søk()