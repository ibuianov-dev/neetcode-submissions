class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n: number): number {
        if (n <= 1) return n;
        if (n == 2) return 2;

        let i = 1;
        let j = 1;

        while (n > 0) {
            [i, j] = [j, i + j];
            n--;
        }

        return i;
    }
}
