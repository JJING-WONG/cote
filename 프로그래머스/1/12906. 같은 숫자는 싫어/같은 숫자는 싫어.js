function solution(arr)
{
    const newArr = [];
    
    for (let i = 0; i < arr.length; i++){
        if(arr[i] === arr[i+1]) {
            continue;
        } else {
            newArr.push(arr[i]);
        }
        
    }
    
    return newArr;
}