class TrieNode {
    children: Map<string, TrieNode> = new Map();
    word: string | null = null;
}

class Solution {
    /**
     * @param {character[][]} board
     * @param {string[]} words
     * @return {string[]}
     */

    findWords(board: string[][], words: string[]): string[] {
        const rootNode = new TrieNode();

        for (const word of words) {
            let currentNode = rootNode;

            for (const char of word) {
                let nextNode = currentNode.children.get(char);
                if (!nextNode) {
                    nextNode = new TrieNode();
                    currentNode.children.set(char, nextNode);
                }
                currentNode = nextNode;
            }

            currentNode.word = word;
        }

        const dfs = (row: number, col: number, node: TrieNode) => {
            if (row < 0 || row >= board.length) return;
            if (col < 0 || col >= board[0].length) return;

            const char = board[row][col];
            if (char === "#") return;

            const nextNode = node.children.get(char);
            if (!nextNode) return;

            if (nextNode.word !== null) {
                foundWords.push(nextNode.word);
                nextNode.word = null;
            }

            board[row][col] = "#";

            dfs(row - 1, col, nextNode);
            dfs(row + 1, col, nextNode);
            dfs(row, col - 1, nextNode);
            dfs(row, col + 1, nextNode);

            board[row][col] = char;
        };

        const foundWords: string[] = [];

        for (let row = 0; row < board.length; row++) {
            for (let col = 0; col < board[0].length; col++) {
                dfs(row, col, rootNode);
            }
        }

        return foundWords;
    }
}
