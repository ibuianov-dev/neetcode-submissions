class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals: number[][]): number[][] {
        const sortedIntervals = intervals.sort((a, b) => a[0] - b[0]);
        const mergedIntervals: number[][] = [sortedIntervals[0]];

        for (const interval of sortedIntervals) {
            const lastMergedIndex = mergedIntervals.length - 1;
            if (mergedIntervals[lastMergedIndex][1] >= interval[0]) {
                mergedIntervals[lastMergedIndex][1] = Math.max(
                    mergedIntervals[lastMergedIndex][1],
                    interval[1],
                );
            } else {
                mergedIntervals.push(interval);
            }
        }

        return mergedIntervals;
    }
}
