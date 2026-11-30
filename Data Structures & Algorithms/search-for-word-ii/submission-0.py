class Solution:
    def findWords(self, board: List[List[str]], words: List[str]) -> List[str]:
        ROWS, COLS = len(board), len(board[0])
        root_trie = {}
        found_words = []

        def dfs(row, col, seen_set, current_trie):
            if row < 0 or row >= ROWS or col < 0 or col >= COLS:
                return
            if (row, col) in seen_set:
                return
            if board[row][col] not in current_trie:
                return
            
            new_char = board[row][col]
            seen_set.add((row, col))
            next_trie = current_trie[new_char]

            if 'END' in next_trie:
                found_words.append(next_trie['END'])
                del next_trie['END']

            dfs(row - 1, col, seen_set, next_trie)
            dfs(row + 1, col, seen_set, next_trie)
            dfs(row, col - 1, seen_set, next_trie)
            dfs(row, col + 1, seen_set, next_trie)

            seen_set.remove((row, col))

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
                    dfs(row, col, set(), root_trie)

        return found_words
        