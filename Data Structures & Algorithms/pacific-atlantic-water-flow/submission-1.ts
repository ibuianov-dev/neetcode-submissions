class Solution {
    /**
     * @param {number[][]} heights
     * @return {number[][]}
     */
    pacificAtlantic(heights: number[][]): number[][] {
        const pacificArray: number[][] = heights.map((row) => new Array(row.length).fill(0));
        const atlanticArray: number[][] = heights.map((row) => new Array(row.length).fill(0));
        const results: number[][] = [];

        const dfs = (row: number, col: number, last: number, array: number[][]) => {
            if (row < 0 || row >= heights.length) return;
            if (col < 0 || col >= heights[0].length) return;
            if (heights[row][col] < last) return;

            if (array[row][col] === 1) return;
            array[row][col] = 1;

            dfs(row - 1, col, heights[row][col], array);
            dfs(row + 1, col, heights[row][col], array);
            dfs(row, col - 1, heights[row][col], array);
            dfs(row, col + 1, heights[row][col], array);
        };

        for (let i = 0; i < heights[0].length; i++) {
            dfs(0, i, heights[0][i], pacificArray);
        }
        for (let i = 0; i < heights.length; i++) {
            dfs(i, 0, heights[i][0], pacificArray);
        }

        for (let i = 0; i < heights[0].length; i++) {
            dfs(heights.length - 1, i, heights[heights.length - 1][i], atlanticArray);
        }
        for (let i = 0; i < heights.length; i++) {
            dfs(i, heights[0].length - 1, heights[i][heights[0].length - 1], atlanticArray);
        }

        for (let row = 0; row < heights.length; row++) {
            for (let col = 0; col < heights[0].length; col++) {
                if (pacificArray[row][col] === 1 && atlanticArray[row][col] === 1) {
                    results.push([row, col]);
                }
            }
        }

        return results;
    }
}
