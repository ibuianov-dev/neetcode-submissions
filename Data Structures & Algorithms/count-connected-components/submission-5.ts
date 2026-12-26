class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @return {number}
     */
    countComponents(n: number, edges: number[][]): number {
        const seenNodes = new Set<number>();
        const adjList = new Map<number, number[]>();
        let count = 0;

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

        const dfs = (node: number) => {
            seenNodes.add(node);
            if (!adjList.has(node)) return;

            for (const neigbhor of adjList.get(node)) {
                if (!seenNodes.has(neigbhor)) {
                    dfs(neigbhor);
                }
            }
        };

        for (let node = 0; node < n; node++) {
            if (!seenNodes.has(node)) {
                dfs(node);
                count++;
            }
        }

        return count;
    }
}
