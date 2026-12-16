class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const numberToIndex = new Map<number, number>();

        for (let i = 0; i < nums.length; i++) {
            const delta = target - nums[i];
            if (numberToIndex.has(delta)) {
                return [numberToIndex.get(delta), i];
            }
            numberToIndex.set(nums[i], i);
        }

        return [-1];
    }
}
