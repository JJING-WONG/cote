const filePath = process.platform === "linux" ? 0 : "./input.txt";
let [N, ...arr] = require("fs").readFileSync(filePath).toString().trim().split("\n");


function solution(){
    let answer = ''
    arr.forEach( (sentence, index) => {
        const reversed_sentence = sentence.split(' ').reverse().join(' ')
        answer += `Case #${index+1}: ${reversed_sentence}\n`
    })
    return answer
}
console.log(solution())