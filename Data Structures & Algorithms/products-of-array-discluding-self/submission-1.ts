class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const prefix = new Array(nums.length).fill(1);
        const postfix = new Array(nums.length).fill(1);

        for (let i = 1; i < nums.length; i++) {
            const postfix_i = nums.length - i - 1;
            prefix[i] = nums[i - 1] * prefix[i - 1];
            postfix[postfix_i] = nums[postfix_i + 1] * postfix[postfix_i + 1];
        }

        return prefix.map((_, i) => {
            return prefix[i] * postfix[i];
        });
    }
}
