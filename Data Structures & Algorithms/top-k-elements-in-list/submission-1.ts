class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const numsCount = new Map<number, number>();

        for (const num of nums) {
            numsCount.set(num, (numsCount.get(num) || 0) + 1);
        }

        return Array.from(numsCount)
            .sort((a, b) => b[1] - a[1])
            .slice(0, k)
            .map((a) => a[0]);
    }
}
