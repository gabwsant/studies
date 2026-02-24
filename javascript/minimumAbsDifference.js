/**
 * Leetcode
 * Given an array of distinct integers arr, 
 * find all pairs of elements with the minimum 
 * absolute difference of any two elements.
 * @param {number[]} arr
 * @return {number[][]} result
 */
var minimumAbsDifference = function(arr) {
  arr.sort((a, b) => a - b);
  let min_diff = arr[1] - arr[0];
  let result = [[arr[0], arr[1]]];
  
  for(let i = 1; i < arr.length - 1; i++){ 

    let atual = arr[i + 1] - arr[i];
    
    if(atual < min_diff){
      min_diff = atual;
      result = [[arr[i], arr[i + 1]]];

    }else if(atual === min_diff){
      result.push([arr[i], arr[i + 1]]);
    }
  }
  return result;
};