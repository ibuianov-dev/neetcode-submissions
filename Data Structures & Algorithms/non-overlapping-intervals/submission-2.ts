class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number}
     */
    eraseOverlapIntervals(intervals: number[][]): number {
        const sortedIntervals = intervals.sort((a, b) => a[0] - b[0]);
        let endTime = sortedIntervals[0][1];
        let overlapCount = 0;

        for (let i = 1; i < sortedIntervals.length; i++) {
            if (endTime > sortedIntervals[i][0]) {
                overlapCount++;
                endTime = Math.min(endTime, sortedIntervals[i][1])
            } else {
                endTime = sortedIntervals[i][1];
            }
        }

        return overlapCount;
    }
}

// [[0,2],[1,3],[2,4],[3,5],[4,6]]

//                i
// [(0,2),(1,3),(2,4),(3,5),(4,6)]
// endTime = 2
// oc = 1

