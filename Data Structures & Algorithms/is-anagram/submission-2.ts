class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) {
            return false;
        }

        const charsCount = new Array(26).fill(0);
        const charCodeA = "a".charCodeAt(0);

        for (let i = 0; i < s.length; i++) {
            charsCount[s.charCodeAt(i) - charCodeA]++;
            charsCount[t.charCodeAt(i) - charCodeA]--;
        }

        for (const val of charsCount) {
            if (val != 0) {
                return false;
            }
        }

        return true;
    }
}
