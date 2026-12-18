class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s: string, t: string): string {
        let smallestWindow: [number, number] = [-1, -1];
        let smallestLength = Infinity;
        const tCount = new Map<string, number>();
        const windowCount = new Map<string, number>();
        let matchCount = 0;
        let left = 0;

        for (const char of t) {
            tCount.set(char, (tCount.get(char) || 0) + 1);
        }

        for (let right = 0; right < s.length; right++) {
            const char = s[right];

            if (tCount.has(char)) {
                windowCount.set(char, (windowCount.get(char) || 0) + 1);
                if (windowCount.get(char) === tCount.get(char)) {
                    matchCount++;
                }
            }

            while (matchCount === tCount.size) {
                const currentLength = right - left + 1;
                if (currentLength < smallestLength) {
                    smallestLength = currentLength;
                    smallestWindow = [left, right];
                }

                const char = s[left];
                if (tCount.has(char)) {
                    windowCount.set(char, windowCount.get(char) - 1);
                    if (windowCount.get(char) < tCount.get(char)) {
                        matchCount--;
                    }
                }
                left++;
            }
        }

        if (smallestLength === Infinity) return "";
        return s.slice(smallestWindow[0], smallestWindow[1] + 1);
    }
}
