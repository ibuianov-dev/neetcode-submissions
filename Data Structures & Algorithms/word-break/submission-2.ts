class Solution {
    /**
     * @param {string} s
     * @param {string[]} wordDict
     * @return {boolean}
     */
    wordBreak(s: string, wordDict: string[]): boolean {
        const failed = new Set<number>();

        const traverse = (start: number) => {
            if (start === s.length) return true;
            if (failed.has(start)) return false;

            for (const word of wordDict) {
                if (s.startsWith(word, start)) {
                    if (traverse(start + word.length)) {
                        return true;
                    }
                }
            }

            failed.add(start);
            return false;
        };

        return traverse(0);
    }
}
