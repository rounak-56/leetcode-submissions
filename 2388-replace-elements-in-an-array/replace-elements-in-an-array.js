/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
    let numsMap = new Map()

    for(let i = 0; i < nums.length; i++) numsMap.set(nums[i], i)

    for(const operation of operations) {
        const index = numsMap.get(operation[0])
        const value = nums[numsMap.get(operation[0])]

        nums[index] = operation[1]
        numsMap.delete(value)
        numsMap.set(operation[1], index)
    }
    
    return nums
};