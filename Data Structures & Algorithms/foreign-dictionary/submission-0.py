class Solution:
    def foreignDictionary(self, words: List[str]) -> str:
        adj = {char: set() for word in words for char in word}

        for i in range(len(words) - 1):
            word_1, word_2 = words[i], words[i + 1]
            min_len = min(len(word_1), len(word_2))

            if len(word_1) > len(word_2) and word_1[:min_len] == word_2[:min_len]:
                return ""

            for j in range(min_len):
                if word_1[j] != word_2[j]:
                    adj[word_1[j]].add(word_2[j])
                    break

        visit = {}
        result = []

        def dfs(char):
            if char in visit:
                return visit[char]

            visit[char] = True

            for neigbhor in adj[char]:
                if dfs(neigbhor):
                    return True

            visit[char] = False
            result.append(char)

        for char in adj:
            if dfs(char):
                return ""

        return "".join(reversed(result))
