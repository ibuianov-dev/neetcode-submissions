class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const anagrams = new Map<string, string[]>();
        const charCodeA = "a".charCodeAt(0);

        for (const word of strs) {
            const charsCount = new Array(26).fill(0);
            for (const char of word) {
                charsCount[char.charCodeAt(0) - charCodeA]++;
            }
            const key = charsCount.join("#");
            if (!anagrams.has(key)) {
                anagrams.set(key, []);
            }
            anagrams.get(key).push(word);
        }

        return Array.from(anagrams.values());
    }
}
