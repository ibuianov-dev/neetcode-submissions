class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let currentMaxArea = 0;
        let left = 0;
        let right = heights.length - 1;

        while (left < right) {
            const window_length = right - left;
            currentMaxArea = Math.max(
                currentMaxArea,
                this.calculateArea(heights[left], heights[right], window_length),
            );

            if (heights[left] < heights[right]) {
                left++;
            } else {
                right--;
            }
        }

        return currentMaxArea;
    }

    calculateArea(h1: number, h2: number, length: number): number {
        return Math.min(h1, h2) * length;
    }
}
