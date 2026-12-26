class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums: number[]): number {
        if (nums.length == 0) return 0;
        if (nums.length == 1) return nums[0];

        const robArray = (array: number[]) => {
            const results: number[] = Array(array.length).fill(0);

            for (let i = 0; i < array.length; i++) {
                const lastBeforeLast = results[i - 2] ?? 0;
                const last = results[i - 1] ?? 0;
                const newVal = Math.max(array[i] + lastBeforeLast, last);
                results[i] = newVal;
            }

            return results[results.length - 1];
        };

        const straightResult = robArray(nums.slice(1));
        const circledResult = robArray(nums.slice(0, nums.length - 1));

        return Math.max(straightResult, circledResult);
    }
}
