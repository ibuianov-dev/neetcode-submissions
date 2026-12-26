class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {boolean}
     */
    validTree(n: number, edges: number[][]): boolean {
        if (edges.length !== n - 1) return false;
        if (n === 0) return true;
        if (n <= 1 && edges.length === 0) return true;

        const seenNodes = new Set<number>();
        const adjList = new Map<number, number[]>();

        for (const edge of edges) {
            if (!adjList.has(edge[0])) {
                adjList.set(edge[0], []);
            }
            if (!adjList.has(edge[1])) {
                adjList.set(edge[1], []);
            }

            adjList.get(edge[0]).push(edge[1]);
            adjList.get(edge[1]).push(edge[0]);
        }

        const dfs = (node: number, parent: number) => {
            if (seenNodes.has(node)) return false;
            seenNodes.add(node);

            for (const neighbor of adjList.get(node)) {
                if (neighbor !== parent) {
                    if (!dfs(neighbor, node)) {
                        return false;
                    }
                }
            }

            return true;
        };

        return dfs(0, -1) && seenNodes.size === n;
    }
}
