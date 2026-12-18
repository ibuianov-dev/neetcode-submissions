class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        if (nums.length === 1) {
            if (nums[0] === target) return 0;
            return -1;
        }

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

        if (nums[0] <= target && target <= nums[left - 1]) {
            right = left - 1;
            left = 0;
        } else if (nums[left] <= target && target <= nums[nums.length - 1]) {
            right = nums.length - 1;
        } else {
            return -1;
        }

        while (left <= right) {
            const mid = Math.floor(left + (right - left) / 2);
            if (nums[mid] > target) {
                right = mid - 1;
            } else if (nums[mid] < target) {
                left = mid + 1;
            } else {
                return mid;
            }
        }

        return -1;
    }
}
