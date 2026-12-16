class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const numSet = new Set<number>(nums);
        if (numSet.size <= 1) {
            return numSet.size;
        }

        let maxSequenceCount = 1;

        for (const num of numSet) {
            if (!numSet.has(num - 1) && numSet.has(num + 1)) {
                let sequenceLength = 1;
                while (numSet.has(num + sequenceLength)) {
                    sequenceLength++;
                }
                maxSequenceCount = Math.max(maxSequenceCount, sequenceLength);
            }
        }

        return maxSequenceCount;
    }
}
