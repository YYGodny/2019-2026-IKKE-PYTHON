var board = mutableListOf(
'0', '0', '0',
'0', '0', '0',
'0', '0', '0'
)
var board1 = board.chunked(3)

fun place(x: String, xoro: String){
    print(board1)
}

fun main() {
    while(true){
        print("hvor skal du plassere x: ")
        var player1 = readLine()!!
        place("a1", "a2")
    }
}