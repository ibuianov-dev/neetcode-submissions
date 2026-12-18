class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        const charCount = new Map<string, number>();
        let left = 0;
        let maxLength = 0;

        for (let right = 0; right < s.length; right++) {
            charCount.set(s[right], (charCount.get(s[right]) || 0) + 1);

            let maxCharsCount = Math.max(...Array.from(charCount.values()));
            while (right - left + 1 > maxCharsCount + k) {
                charCount.set(s[left], charCount.get(s[left]) - 1);
                left++;

                //maxCharsCount = Math.max(...Array.from(charCount.values()));
            }

            maxLength = Math.max(maxLength, right - left + 1);
        }

        return maxLength;
    }
}

// mCL 3
// strL 4
