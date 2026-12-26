class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums: number[]): number {
        const results: number[] = Array(nums.length).fill(0);

        for (let i = 0; i < nums.length; i++) {
            const lastBeforeLast = results[i - 2] ?? 0;
            const last = results[i - 1] ?? 0;
            const newVal = Math.max(nums[i] + lastBeforeLast, last);
            results[i] = newVal;
        }

        console.log(results)
        return Math.max(...results)
    }
}

// [2,9,8,3,6]
// [2,9,10,12,0]