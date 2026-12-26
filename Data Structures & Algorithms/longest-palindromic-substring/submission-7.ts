class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    longestPalindrome(s: string): string {
        let result = "";
        let resultLength = 0;

        for (let i = 0; i < s.length; i++) {
            let left = i;
            let right = i;

            while (left >= 0 && right < s.length && s[left] === s[right]) {
                if ((right - left + 1) > resultLength) {
                    result = s.slice(left, right + 1);
                    resultLength = right - left + 1;
                }
                left--;
                right++;
            }

            left = i;
            right = i + 1;

            while (left >= 0 && right < s.length && s[left] === s[right]) {
                if ((right - left + 1) > resultLength) {
                    result = s.slice(left, right + 1);
                    resultLength = right - left + 1;
                }
                left--;
                right++;
            }
        }

        return result;
    }
}
