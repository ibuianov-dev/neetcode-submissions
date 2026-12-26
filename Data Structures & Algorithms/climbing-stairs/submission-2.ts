class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n: number): number {
        let previous = 0;
        let solution = 1;

        for (let i = 0; i < n; i++) {
            [previous, solution] = [solution, previous + solution];
        }

        return solution;
    }
}
