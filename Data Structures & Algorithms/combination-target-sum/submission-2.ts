class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum(nums: number[], target: number): number[][] {
        const combinations: number[][] = [];
        const currentArray: number[] = [];

        const dfs = (sum: number, index: number) => {
            if (sum === target) {
                combinations.push([...currentArray]);
                return;
            }
            if (sum > target) {
                return;
            }

            for (let i = index; i < nums.length; i++) {
                currentArray.push(nums[i]);
                dfs(sum + nums[i], i);
                currentArray.pop();
            }
        };

        dfs(0, 0);
        return combinations;
    }
}
