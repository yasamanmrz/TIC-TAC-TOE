
const box = document.querySelector('.box')
const div = document.querySelectorAll('.box>div')

let flag = 1
let gameOver = false
let playerTurn = true
let scoreX = Number(localStorage.getItem('scoreX')) || 0
let scoreO = Number(localStorage.getItem('scoreO')) || 0
let scoreDraw = Number(localStorage.getItem('scoreDraw')) || 0

const bgMusic = document.getElementById('bgMusic')
const currentPlayer = document.getElementById('currentPlayer')
const scoreXBox = document.getElementById('scoreX')
const scoreOBox = document.getElementById('scoreO')
const scoreDrawBox = document.getElementById('scoreDraw')

scoreXBox.innerText = scoreX
scoreOBox.innerText = scoreO
scoreDrawBox.innerText = scoreDraw

document.body.addEventListener('click', ()=>{
   bgMusic.play()
   currentPlayer.innerText = 'X'
   currentPlayer.style.color='#ec4899'
})

div.forEach((val, index) => {
    val.addEventListener('click', () => {
        if(!playerTurn)return
        if (gameOver || val.getAttribute('data-status') == 'on') return

        val.innerText = 'X'
        val.style.color = '#940968'
        val.setAttribute('data-status', 'on')
        playerTurn = false
        currentPlayer.innerText = 'O'
        currentPlayer.style.color='#22d3ee'

        checkWinner()

        if (!gameOver) {
            setTimeout(computerMove, 400)
        }
    })
})

function findWinningMove(symbol){
    const wins =[
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ]
    for(let combo of wins){
        let values = combo.map(i=>div[i].innerText)
        let countSymbol = values.filter(v => v === symbol).length
        let countEmpty = values.filter(v => v === '').length
        if(countSymbol===2 && countEmpty === 1){
            return combo.find(i => div[i].innerText === '')
        }
    }
    return null
}

function computerMove() {

    let emptyCells = []

    div.forEach((cell, index) => {
        if (cell.getAttribute('data-status') == 'off') {
            emptyCells.push(index)
        }
    })


    if (emptyCells.length == 0) return

    let move = null
    move = findWinningMove('O')
    if(move === null){
        move = findWinningMove('X')
    }

    if(move === null && div[4].innerText === ''){
        move = 4
    }

    if(move === null){
        const corners = [0,2,6,8]
        let freeCorners = corners.filter(index => div[index].innerText === '')
        if(freeCorners.length>0){
            move = freeCorners[Math.floor(Math.random()*freeCorners.length)]
        }
    }

    if(move === null){
        move = emptyCells[Math.floor(Math.random()*emptyCells.length)]
    }
    div[move].innerText = 'O'
    div[move].style.color = '#0766a1'
    div[move].setAttribute('data-status', 'on')

    checkWinner()
    if(!gameOver){
        playerTurn = true
        currentPlayer.innerText = 'X'
    }
}
function showResult(text){
    const resultBox = document.getElementById('resultBox')
    const resultText = document.getElementById('resultText')
    resultText.innerText = text
    resultBox.classList.remove('hidden')
}

function checkWinner() {
    let arr = []
    switch (true) {
        case ((div[0].innerText == div[1].innerText) && (div[0].innerText == div[2].innerText)) && (div[2].innerText != ''):arr = [0, 1, 2];break;
        case ((div[3].innerText == div[4].innerText) && (div[3].innerText == div[5].innerText)) && (div[5].innerText != ''):arr = [3, 4, 5];break;
        case ((div[6].innerText == div[7].innerText) && (div[6].innerText == div[8].innerText)) && (div[8].innerText != ''):arr = [6, 7, 8];break;
        case ((div[0].innerText == div[3].innerText) && (div[0].innerText == div[6].innerText)) && (div[6].innerText != ''):arr = [0, 3, 6];break;
        case ((div[1].innerText == div[4].innerText) && (div[1].innerText == div[7].innerText)) && (div[7].innerText != ''):arr = [1, 4, 7];break;
        case ((div[2].innerText == div[5].innerText) && (div[2].innerText == div[8].innerText)) && (div[8].innerText != ''):arr = [2, 5, 8];break;
        case ((div[0].innerText == div[4].innerText) && (div[0].innerText == div[8].innerText)) && (div[8].innerText != ''):arr = [0, 4, 8];break;
        case ((div[2].innerText == div[4].innerText) && (div[2].innerText == div[6].innerText)) && (div[6].innerText != ''):arr = [2, 4, 6];break;
    }

    ////// winner //////
    arr.forEach((val) => {
        div[val].style.background = 'linear-gradient(135deg,#22c55e55,#06b6d455)'
        div[val].style.boxShadow = '0 0 25px #22c55e'
        div[val].style.transform = 'scale(1.05)'
    })

    ////// game over //////
    if (arr.length == 3) {
        gameOver = true
        box.setAttribute('inert', 'inert')
        setTimeout(() => {
            if (div[arr[0]].innerText == 'X') {
                scoreX++
                localStorage.setItem('scoreX', scoreX)
                scoreXBox.innerText = scoreX
                showResult('You Win 😎')
            } else {
                scoreO++
                localStorage.setItem('scoreO', scoreO)
                scoreOBox.innerText= scoreO
                showResult('Computer Win 🤖')
            }
        }, 200)
    }


    let filled = 0
    div.forEach((cell) => {
        if (cell.getAttribute('data-status') == 'on') {
            filled++
        }
    })

    if (filled == 9 && !gameOver) {
        gameOver = true
        setTimeout(() => {
            scoreDraw++
            localStorage.setItem('scoreDraw', scoreDraw)
            scoreDrawBox.innerText=scoreDraw
            showResult('Draw 🤝')
        }, 200)
    }
}

function _again() {
        location.reload()

}
