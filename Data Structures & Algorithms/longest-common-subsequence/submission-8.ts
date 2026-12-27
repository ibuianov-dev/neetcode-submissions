class Solution {
    /**
     * @param {string} text1
     * @param {string} text2
     * @return {number}
     */
    longestCommonSubsequence(text1: string, text2: string): number {
        const seenIndexes = new Map<string, number>();

        const dfs = (text1Index: number, text2Index: number) => {
            if (text1Index >= text1.length || text2Index >= text2.length) {
                return 0;
            }

            let result = 0;
            const seenKey = `${text1Index}:${text2Index}`;
            if (seenIndexes.has(seenKey)) {
                return seenIndexes.get(seenKey);
            }

            if (text1[text1Index] === text2[text2Index]) {
                result = 1 + dfs(text1Index + 1, text2Index + 1);
            } else {
                result = Math.max(dfs(text1Index + 1, text2Index), dfs(text1Index, text2Index + 1));
            }

            seenIndexes.set(seenKey, result);
            return result;
        };

        return dfs(0, 0);
    }
}
