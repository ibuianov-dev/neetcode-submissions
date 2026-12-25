class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid: string[][]): number {
        let islandCount = 0;

        const bfs = (startRow: number, startCol: number) => {
            const queue = new Deque();
            queue.pushBack([startRow, startCol]);

            while (!queue.isEmpty()) {
                const [row, col] = queue.popFront();
                if (row < 0 || row >= grid.length) continue;
                if (col < 0 || col >= grid[0].length) continue;
                if (grid[row][col] !== "1") continue;
                grid[row][col] = '0';

                queue.pushBack([row - 1, col]);
                queue.pushBack([row + 1, col]);
                queue.pushBack([row, col - 1]);
                queue.pushBack([row, col + 1]);
            }
        };

        for (let row = 0; row < grid.length; row++) {
            for (let col = 0; col < grid[0].length; col++) {
                if (grid[row][col] === "1") {
                    islandCount++;
                    bfs(row, col);
                }
            }
        }

        return islandCount;
    }
}
