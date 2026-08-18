const colorCodes = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 'a', 'b', 'c', 'd', 'e', 'f']
const changeColor = () =>{
    let display = document.getElementById('display')
    let code = document.getElementById('code')
    let randColor=''

    for(let index=0; index<6; index++){
        let randNumber = Math.floor(Math.random()*16)
        randColor += colorCodes[randNumber]
    }

    display.style.backgroundColor=randColor
    code.innerHTML=randColor
}