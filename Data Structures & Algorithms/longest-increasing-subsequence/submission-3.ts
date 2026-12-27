class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums: number[]): number {
        const LIS: number[] = [nums[0]];

        const bisectLeft = (left: number, right: number, target: number): number => {
            while (left < right) {
                const mid = Math.floor(left + (right - left) / 2);
                if (LIS[mid] < target) {
                    left = mid + 1;
                } else {
                    right = mid;
                }
            }

            return left;
        };

        for (let i = 1; i < nums.length; i++) {
            const idx = bisectLeft(0, LIS.length, nums[i]);

            if (idx === LIS.length) {
                LIS.push(nums[i]);
            } else {
                LIS[idx] = nums[i];
            }
        }

        return LIS.length;
    }
}

//j = 1

// [9,1,4,2,3,3,7]
// [1, 4, ]
