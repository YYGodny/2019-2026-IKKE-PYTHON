/* funket ikke, men nesten
var l = []
function anagram(b, g){
    n = []
    for (i of b){n.push(i)}
    n[g] = ''
    nyord = n.join('')
    for (i in b){
        p1 = nyord.slice(0, i)
        p2 = nyord.slice(i)
        heleord = [p1, b[g], p2].join('')
        if (!l.includes(heleord)){
            l.push(heleord)
            console.log(l)
        }
    }
    if (g < b.length){
        anagram(b, g+1)
    }
}

anagram('abc', 0)
*/


ord = []
function anagram(b, g){
    if (b.length == 0){
        console.log(g)
        ord.push(g)
    } else{
        for (i in b){
            nya = b[i]
            p1 = b.substring(0, i)
            p2 = b.substring(i).substring(1)
            bokstaver = [p1, p2].join('')
            anagram(bokstaver, g+nya)
        } 
    }
}

anagram('abca', '')
console.log('Uten duplikater', new Set(ord))