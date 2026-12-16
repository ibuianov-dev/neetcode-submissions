class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs: string[]): string {
        const encoded = [];
        for (const str of strs) {
            encoded.push(`${str.length}#${str}`);
        }
        console.log(encoded.join(""))
        return encoded.join("");
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        const decoded = [];
        let i = 0;

        while (i < str.length) {
            const digits = [];

            while (isDigit(str[i + digits.length])) {
                digits.push(str[i + digits.length]);
            }

            const wordLength = Number(digits.join(""));
            const start = i + digits.length + 1;

            decoded.push(str.slice(start, start + wordLength));
            i = start + wordLength;
        }

        return decoded;
    }
}

const isDigit = (char: string) => {
    return /^\d$/.test(char);
};
