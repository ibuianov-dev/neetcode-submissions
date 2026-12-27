class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums: number[]): number {
        const LIS: number[] = [nums[0]];

        for (let i = 1; i < nums.length; i++) {
            let j = 0;

            while (j < LIS.length) {
                if (LIS[j] >= nums[i]) {
                    LIS[j] = nums[i];
                    break;
                }
                j++;
            }

            if (j === LIS.length) {
                LIS.push(nums[i]);
            }
        }

        console.log(LIS)
        return LIS.length;
    }
}

//j = 1

// [9,1,4,2,3,3,7]
// [1, 4, ]