import kotlin.random.Random

fun main(){
    var gaming = true
    while(gaming){
        game()
        print("vil du spille en gang til?: ")
        val input = readLine()!!
        if("yes" in input || "ja" in input){
            gaming = true
        }else{
        break
        }
    }
}

fun game() {
    println("jeg tenker på et tall mellom 1 og 100")
    val tall: Int = (1..100).random()
    val tall1 = tall.toInt()
    var tries: Int = 10
    while(true){
        if(tries <= 0){
            break
        }
        println("du har $tries forsøk")
        print("enter Value: ")
        val input = readLine()!!
        var input1: Int = input.toInt()
        tries -= 1
        if(input1 > tall1){
            println("lavere")
        }else if(input1 < tall1){
            println("høyere")
        }else if(input1 == tall1){
            println("du har riktig!")
            break
        }
    }
}