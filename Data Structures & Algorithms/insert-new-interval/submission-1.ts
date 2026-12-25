class Solution {
    /**
     * @param {number[][]} intervals
     * @param {number[]} newInterval
     * @return {number[][]}
     */
    insert(intervals: number[][], newInterval: number[]): number[][] {
        const sortedIntervals: number[][] = [...intervals, newInterval].sort((a, b) => a[0] - b[0]);
        const merged: number[][] = [sortedIntervals[0]];

        for (const interval of sortedIntervals) {
            const lastInterval = merged[merged.length - 1];

            if (merged[merged.length - 1][1] >= interval[0]) {
                merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], interval[1]);
            } else {
                merged.push(interval);
            }
        }

        return merged;
    }
}
