//          SCROLLING
if (localStorage.getItem('tpsted') == null){
    localStorage.setItem('tpsted', '')
    console.log('heieiheie2')
}


function tp(inputteksten, stedliste){
    let locationroot = location.href.split('/')
    locationroot = location.href.split(locationroot[locationroot.length-1])
    for (i in stedliste){
        if (inputteksten.toUpperCase() == stedliste[i].navn.toUpperCase()){
            localStorage.setItem('tpsted', stedliste[i].sted[1])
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


function gay(){
    let inp = document.getElementById('searchbar').addEventListener('input', function(e){
        console.log(this.value)
        tp(this.value, hamburgere)
        tp(this.value, kebaber)
        tp(this.value, pizzaer)
        tp(this.value, salater)
        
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
gay()
/*
if(document.getElementById('matrad2').scrollTop === (document.getElementById('matrad2').scrollHeight - document.getElementById('matrad2').offsetHeight))
    {console.log(document.getElementById('matrad2').scrollHeight)
    }*//*
function isInViewport (elem, offset = 0) {
    const bounding = elem.getBoundingClientRect();
    return (bounding.top >= 0 && bounding.bottom <= (window.innerHeight || document.documentElement.clientHeight) + offset);
    }
isInViewport(document.getElementById('matrad2'))*/


//      POPUPS

var ispopup = false
var popuptimes = 0
function startpopup(){

    window.setTimeout( function(){
    
        if (ispopup == false && popuptimes < 2){
        document.getElementById('hoved').insertAdjacentHTML('beforeend', 
        `<div id="popupboks">
            <div style="display: flex; justify-content: space-between;">
                <h3>SPILL FOR 25%</h3>
                <span id="popupx" style="color:black;font-size:20px"> &cross;</span>
            </div>
            <div class="button popupbutton" id="spillpopup">
                SPILL
            </div>
        </div>`
        )
        document.getElementById('popupx').addEventListener('click', function(e){
            ispopup = false
            popuptimes++
            console.log('hei')
            document.getElementById('popupboks').remove()
            if (popuptimes < 2){
                startpopup()
            }
        })
        document.getElementById('spillpopup').addEventListener('click', function(e){
            let locationroot = location.href.split('/')
            locationroot = location.href.split(locationroot[locationroot.length-1]).join('spill.html')
            location.href = locationroot
        })
        ispopup = true
        }
  
    }, Math.random() * 10000 + 100);
  
} 

function lagrabattkode(t){
    if (t == 'true'){
        document.getElementById('handlevognrabatt').innerHTML = '25% Rabatt'
    } else if(t == 'false'){
        document.getElementById('handlevognrabatt').innerHTML = ''
    }

}

if (localStorage.getItem('rabattkode') != 'true'){
    startpopup()
}

  
