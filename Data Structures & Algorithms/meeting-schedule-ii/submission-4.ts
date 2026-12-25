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
     * @return {number}
     */
    minMeetingRooms(intervals: Interval[]): number {
        if (intervals.length === 0) return 0;
        const sortedIntevals = intervals.sort((a, b) => a.start - b.start);

        const heap = new MinPriorityQueue();
        heap.enqueue(sortedIntevals[0].end);

        for (let i = 1; i < sortedIntevals.length; i++) {
            if (sortedIntevals[i].start >= heap.front()) {
                heap.dequeue();
            }
            heap.enqueue(sortedIntevals[i].end);
        }

        return heap.size();
    }
}

