class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums: number[]): boolean {
        let maxReach = nums[0];

        for (let i = 0; i < nums.length - 1; i++) {
            const currentReach = i + nums[i];
            maxReach = Math.max(maxReach, currentReach);

            if (i >= maxReach) {
                return false;
            }
        }

        return true;
    }
}
