/**
 * Definition of Interval:
 * class Interval  {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @return {boolean}
     */
    canAttendMeetings(intervals: Interval[]): boolean {
        if (intervals.length === 0) return true;

        const sortedIntervals = intervals.sort((a, b) => a.start - b.start);
        let endTime = sortedIntervals[0].end;

        for (let i = 1; i < sortedIntervals.length; i++) {
            if (sortedIntervals[i].start < endTime) {
                return false;
            }

            endTime = sortedIntervals[i].end;
        }

        return true;
    }
}
