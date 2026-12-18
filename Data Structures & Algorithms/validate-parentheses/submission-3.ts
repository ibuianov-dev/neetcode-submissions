class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        if (s.length % 2 !== 0) return false;

        const pairs = new Map<string, string>();
        const stack: string[] = [];
        pairs.set("(", ")");
        pairs.set("{", "}");
        pairs.set("[", "]");

        for (const char of s) {
            if (pairs.has(char)) {
                stack.push(char);
            } else {
                if (stack.length == 0) return false;
                if (pairs.get(stack[stack.length - 1]) !== char) return false;
                stack.pop();
            }
        }

        return stack.length === 0;
    }
}
