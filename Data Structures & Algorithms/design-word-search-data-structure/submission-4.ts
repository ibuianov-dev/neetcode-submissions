class TrieNode {
    children: Map<string, TrieNode> = new Map();
    isEnd: boolean = false;
}

class WordDictionary {
    rootNode = new TrieNode();

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word: string): void {
        const characters = word.split("");
        let currentNode = this.rootNode;

        for (const char of characters) {
            let nextNode = currentNode.children.get(char);
            if (!nextNode) {
                nextNode = new TrieNode();
                currentNode.children.set(char, nextNode);
            }
            currentNode = nextNode;
        }

        currentNode.isEnd = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word: string): boolean {
        const dfs = (node: TrieNode, characterIndex: number): boolean => {
            if (characterIndex === word.length) {
                return node.isEnd;
            }

            const char = word[characterIndex];

            if (char === ".") {
                for (const child of node.children.values()) {
                    if (dfs(child, characterIndex + 1)) {
                        return true;
                    }
                }
                return false;
            } else {
                const nextNode = node.children.get(char);
                if (!nextNode) {
                    return false;
                }
                return dfs(nextNode, characterIndex + 1);
            }
        };

        return dfs(this.rootNode, 0);
    }
}
