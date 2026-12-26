class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums: number[]): number {
        const singleMaxNum = Math.max(...nums);
        if (singleMaxNum <= 0) return singleMaxNum;

        let max = nums[0];
        let currentSum = 0;
        
        for (const num of nums) {
            currentSum += num;
            currentSum = Math.max(currentSum, 0);
            max = Math.max(max, currentSum);
        }

        return max;
    }
}
