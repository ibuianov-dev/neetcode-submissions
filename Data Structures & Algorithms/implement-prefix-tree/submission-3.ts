class TrieNode {
    children: Map<string, TrieNode> = new Map();
    isEnd: boolean = false;
}

class PrefixTree {
    rootNode: TrieNode = new TrieNode();

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word: string): void {
        const characters = word.split("");
        let currentTrie = this.rootNode;

        for (const char of characters) {
            let nextNode = currentTrie.children.get(char);
            if (!nextNode) {
                nextNode = new TrieNode();
                currentTrie.children.set(char, nextNode);
            }
            currentTrie = nextNode;
        }

        currentTrie.isEnd = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word: string): boolean {
        const characters = word.split("");
        let currentTrie = this.rootNode;

        for (const char of characters) {
            let nextNode = currentTrie.children.get(char);
            if (!nextNode) {
                return false;
            }
            currentTrie = nextNode;
        }

        return currentTrie.isEnd;
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix: string): boolean {
        const characters = prefix.split("");
        let currentTrie = this.rootNode;

        for (const char of characters) {
            let nextNode = currentTrie.children.get(char);
            if (!nextNode) {
                return false;
            }
            currentTrie = nextNode;
        }

        return true;
    }
}
