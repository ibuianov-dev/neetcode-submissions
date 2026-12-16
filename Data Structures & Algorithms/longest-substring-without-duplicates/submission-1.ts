class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        const uniqueChars = new Set();
        let start = 0;
        let maxLength = 0;

        for (let i = 0; i < s.length; i++) {
            while (uniqueChars.has(s[i])) {
                uniqueChars.delete(s[start]);
                start++;
            }
            uniqueChars.add(s[i]);
            maxLength = Math.max(maxLength, i - start + 1);
        }

        return maxLength;
    }
}
