const sidemeny = document.getElementById('sidemeny')
const hoved = document.getElementById('hoved')
const tilfeldignavn = ['monkey', 'pookie', 'bitchass', 'spiderman', 'thanos', 'joe']


function anim(box, direction){
    box.classList.remove('animate-on-click-right')
    box.classList.remove('animate-on-click-left')
    box.classList.remove('animate-on-click-down')
    void box.offsetWidth;
    box.classList.add(`animate-on-click-${direction}`)
}

function newuser(rejected, box, navn){
    box.addEventListener('animationend', function handler(){
        box.removeEventListener('animationend', handler)
        if (!rejected){
            sidemeny.innerHTML += `
                <div class="storedprofile" id='${navn}'>
                    <img src="" alt="">
                    <h3>${navn}</h3>
                </div>
                `
        }
        
        box.remove()
        start()
    })
}

function makebuttons(){
    var leftarrow = document.getElementById('left')
    var rightarrow = document.getElementById('right')
    var mid = document.getElementById('mid')
    var buttons = document.querySelectorAll('.button')

    buttons.forEach(element => {
        element.addEventListener('mouseup', function(e){
            let navn = document.querySelector('.navn h3').textContent
            let profile = document.querySelector('.profilebox')
            if (element.id == 'right'){
                anim(profile, 'right')
                newuser(false, profile, navn)
                
            }
            if (element.id == 'left'){
                anim(profile, 'left')
                newuser(true, profile, navn)
            }
            if (element.id == 'mid'){
                anim(profile, 'down')
                newuser(true, profile, navn)
            }
        })
    });
}

function start(){
    hoved.insertAdjacentHTML('beforeend',`
                <div class="profilebox">
            <img src="" alt="">
            <div class="navn"><h3>${tilfeldignavn[Math.floor(Math.random()*tilfeldignavn.length)]}</h3></div>
            <div class="buttonsbox">
                <div class="button" id="left">
                    &#8592;
                </div>
                <div class="button" id="mid">
                    🤷‍♂️
                </div>
                <div class="button" id="right">
                    &#8594;
                </div>
            </div>
        </div>
                `)
    makebuttons()
}
start()

