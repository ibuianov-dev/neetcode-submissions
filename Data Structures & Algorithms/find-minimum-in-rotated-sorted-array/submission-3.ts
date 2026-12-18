class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums: number[]): number {
        if (nums.length === 1) return nums[0];
        if (nums[0] < nums[nums.length - 1]) return nums[0];

        let left = 0;
        let right = nums.length - 1;

        while (left < right) {
            const mid = Math.floor(left + (right - left) / 2);
            if (nums[right] < nums[mid]) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }

        return nums[left]
    }
}
