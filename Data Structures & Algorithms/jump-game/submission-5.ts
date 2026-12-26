class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums: number[]): boolean {
        let maxReach = nums[0];

        for (let i = 0; i < nums.length; i++) {
            if (i > maxReach) return false;

            const currentReach = i + nums[i];
            maxReach = Math.max(maxReach, currentReach);

            if (maxReach >= nums.length - 1) return true;
        }

        return true;
    }
}
