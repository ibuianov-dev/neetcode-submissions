class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums: number[]): number {
        if (nums.length == 0) return 0;
        if (nums.length == 1) return nums[0];

        const robArray = (startIndex: number, endIndex: number) => {
            const results: number[] = Array(endIndex - startIndex + 1).fill(0);

            for (let i = startIndex; i <= endIndex; i++) {
                const lastBeforeLast = results[i - 2] ?? 0;
                const last = results[i - 1] ?? 0;
                const newVal = Math.max(nums[i] + lastBeforeLast, last);
                results[i] = newVal;
            }

            return results[results.length - 1];
        };

        const straightResult = robArray(1, nums.length - 1);
        const circledResult = robArray(0, nums.length - 2);

        return Math.max(straightResult, circledResult);
    }
}
