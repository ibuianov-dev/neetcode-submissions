class Solution:
    def findWords(self, board: List[List[str]], words: List[str]) -> List[str]:
        ROWS, COLS = len(board), len(board[0])
        root_trie = {}
        found_words = []

        def dfs(row, col, current_trie):
            if row < 0 or row >= ROWS or col < 0 or col >= COLS:
                return

            new_char = board[row][col]
            if new_char not in current_trie:
                return

            board[row][col] = "#"
            next_trie = current_trie[new_char]

            if "END" in next_trie:
                found_words.append(next_trie["END"])
                del next_trie["END"]

            dfs(row - 1, col, next_trie)
            dfs(row + 1, col, next_trie)
            dfs(row, col - 1, next_trie)
            dfs(row, col + 1, next_trie)

            board[row][col] = new_char

        for word in words:
            current_trie = root_trie
            for char in word:
                if char not in current_trie:
                    current_trie[char] = {}
                current_trie = current_trie[char]
            current_trie["END"] = word

        for row in range(ROWS):
            for col in range(COLS):
                if board[row][col] in root_trie:
                    dfs(row, col, root_trie)

        return found_words
