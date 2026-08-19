let handlebutton = document.querySelector('#shoppingcarticon')
let handlecontentboks = document.querySelector('.dropdowncontenthandle')
var handlebuttononoff = 0
handlebutton.addEventListener('click', function(e){
    handlecontentboks.setAttribute('style', 'display: none;')
    if (handlebuttononoff % 2 == 0){
        handlecontentboks.setAttribute('style', 'display: flex;')
    }
    handlebuttononoff ++
})

var handleknappnavner = []

function lag_vare(navn, pris, bilde, vekt, matraden){
    let locationvare = document.querySelector(`#${matraden}`)
    let handleknappnavn = `handleknapp${navn.split(' ').join('')}`
    locationvare.innerHTML += `<div class="vare">
                            <img src="${bilde}" alt="bilde av ${navn}">
                            <div class="vareinformasjon">
                                <p>${pris} kr</p>
                                <img class="shoppingcarticonkjøp" src="bilder/icons/shoppingcartvare.png" alt="bilde av handlevogn" id="${handleknappnavn}">
                            </div>
                            <p>${vekt}g</p>
                            <h5>${navn}</h5>
                        </div>`
    console.log(locationvare)
    handleknappnavner.push([handleknappnavn, navn, pris, vekt])
}

function lag_matrad(navn){
    let locationmatrad = document.querySelector('#varerside')
    locationmatrad.innerHTML += `<div id="${navn}" class="matrad"></div>`
    console.log(locationmatrad)
}

function lag_alt(liste){
    for (i = 0; i < liste.length/3; i++){
        let matr = `matrad${i}`
        lag_matrad(matr)
        for (y = 0; y < 3; y++){
            if (i*3+y < liste.length){
                lag_vare(liste[y+i*3].navn, liste[y+i*3].pris, liste[y+i*3].bilde, liste[y+i*3].vekt, matr)
                liste[y+i*3].sted.push(matr)
            }
        }
    }
}

var handleliste = []

if (localStorage.getItem('handlelistelagret') == null){
    localStorage.setItem('handlelistelagret', '')
    console.log('heieiheie')
} else{
    handleliste = JSON.parse(localStorage.getItem('handlelistelagret'))
    if (handleliste == null){handleliste = []}
    console.log(handleliste)
    console.log('fortsett')
}


function lag_handleknapp(){
    for (let i in handleknappnavner){
        document.getElementById(handleknappnavner[i][0]).addEventListener('click', function(e){
            handleliste.push([handleknappnavner[i][0], handleknappnavner[i][1],handleknappnavner[i][2],handleknappnavner[i][3]])
            console.log(e.target.id)
            console.log(handleknappnavner[i])
            update_handleliste()
        })
    }
}


function update_handleliste(){
    for (i in handleliste){
        sjekknavn = handleliste[i][1]
        antallgjentakelser = 0
        for (y in handleliste){
            if (sjekknavn == handleliste[y][1]){
                if (i != y){
                    handleliste.splice(y, 1)
                    antallgjentakelser += 1
                }
            } 
        }
        if (typeof(handleliste[i][4]) === 'undefined'){
            handleliste[i][4] = antallgjentakelser + 1
        }
        else{handleliste[i][4] += antallgjentakelser}
    }
    console.log(handleliste)
    for (i in handleliste){if (handleliste[i][4] == 0){
        console.log(handleliste[i])
        handleliste.splice(i, 1)}}
    let items = document.getElementById('items')
    items.innerHTML = ''
    
    for (i in handleliste){
        items.innerHTML += `<li>
                                <div class="litekst">${handleliste[i][1]}<br>${handleliste[i][3]} gram<br>${handleliste[i][2]*(handleliste[i][4])} kr</div>
                                <div class="libilde" ><img src="bilder/icons/minus.webp" alt="hade" id="minusknapp${i}" >${handleliste[i][4]}<img src="bilder/icons/plus.png" alt="hade" id="plussknapp${i}"></div>
                            </li>`
    }
    var sum = 0
    var sumantall = 0
    for (let i in handleliste){
        document.getElementById(`minusknapp${i}`).addEventListener('click', function(e){
            handleliste[i][4] -=1
            update_handleliste()
        })
        document.getElementById(`plussknapp${i}`).addEventListener('click', function(e){
            handleliste[i][4] +=1
            update_handleliste()
        })
        sum += handleliste[i][2]*handleliste[i][4]
        sumantall += handleliste[i][4]
    }

    document.getElementById('sum').innerHTML = `Totalt: ${sum}kr`
    document.getElementById('antallvarer').innerHTML = `${sumantall}`
    
    console.log(handleliste)
    localStorage.setItem('handlelistelagret', JSON.stringify(handleliste))
    if (localStorage.getItem('rabattkode') == 'true'){
        document.getElementById('sum').innerHTML = `Totalt: ${Math.floor(sum-(sum/100)*25)}kr! Du sparer: ${Math.floor((sum/100)*25)}kr`
        lagrabattkode('true')
        console.log('adskfjlksaf')
    }
}

function kjøpnåbutton(){
    document.getElementById('kjøp').addEventListener('click', function(){
        console.log('hei')
        handleliste = []
        localStorage.clear()
        update_handleliste()
        lagrabattkode('false')
        console.log('heibhadhe')
    })
}

kjøpnåbutton()
update_handleliste()


