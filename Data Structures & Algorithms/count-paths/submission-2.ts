class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m: number, n: number): number {
        const grid = Array.from({ length: m }, () => Array(n).fill(0));

        for (let i = 0; i < grid.length; i++) {
            grid[i][0] = 1;
        }
        for (let i = 0; i < grid[0].length; i++) {
            grid[0][i] = 1;
        }

        for (let row = 1; row < grid.length; row++) {
            for (let col = 1; col < grid[0].length; col++) {
                grid[row][col] = grid[row - 1][col] + grid[row][col - 1];
            }
        }

        return grid[grid.length - 1][grid[0].length - 1];
    }
}
