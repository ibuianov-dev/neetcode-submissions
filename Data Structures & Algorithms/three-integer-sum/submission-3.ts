class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        const sortedNums: number[] = nums.sort((a, b) => a - b);
        const triplets: number[][] = [];
        const startValues = new Set<number>();

        for (let i = 0; i < sortedNums.length - 2; i++) {
            if (startValues.has(sortedNums[i])) {
                continue;
            }
            startValues.add(sortedNums[i]);

            let left = i + 1;
            let right = sortedNums.length - 1;

            while (left < right) {
                const sum = sortedNums[left] + sortedNums[right] + sortedNums[i];
                if (sum === 0) {
                    triplets.push([sortedNums[i], sortedNums[left], sortedNums[right]]);
                    while (left < right && sortedNums[left] === sortedNums[left + 1]) {
                        left += 1;
                    }
                    
                    left++;
                    right--;
                } else if (sum < 0) {
                    left++;
                } else {
                    right--;
                }
            }
        }

        return triplets;
    }
}
