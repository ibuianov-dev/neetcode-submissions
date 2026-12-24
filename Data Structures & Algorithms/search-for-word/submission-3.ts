class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board: string[][], word: string): boolean {
        const dfs = (row: number, col: number, wordIndex: number) => {
            if (row < 0 || row >= board.length) return false;
            if (col < 0 || col >= board[0].length) return false;

            const char = board[row][col];
            if (char !== word[wordIndex]) return false;
            if (word.length - 1 === wordIndex) return true;

            board[row][col] = "#";
            const isFound =
                dfs(row + 1, col, wordIndex + 1) ||
                dfs(row - 1, col, wordIndex + 1) ||
                dfs(row, col + 1, wordIndex + 1) ||
                dfs(row, col - 1, wordIndex + 1);
            board[row][col] = char;

            return isFound;
        };

        for (let row = 0; row < board.length; row++) {
            for (let col = 0; col < board[row].length; col++) {
                if (dfs(row, col, 0)) {
                    return true;
                }
            }
        }

        return false;
    }
}
