function solution(numbers) {
    let first;
    let second;
    numbers.sort((a, b) => a - b); // 오름차순 정렬
    first = numbers[0] * numbers[1];
    
    numbers.sort((a, b) => b - a);
    second = numbers[0] * numbers[1];
    
    if (first > second) {
        return first;
    } else {
        return second;
    }
}