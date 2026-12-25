/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node: Node | null): Node {
        if (!node) return null;

        const clonedNodes = new Map<Node, Node>();
        const deque = new Deque();

        clonedNodes.set(node, new Node(node.val));
        deque.pushBack(node);

        while (!deque.isEmpty()) {
            const currentNode = deque.popFront();
            const clonedNode = clonedNodes.get(currentNode);

            for (const neighbor of currentNode.neighbors) {
                if (!clonedNodes.has(neighbor)) {
                    clonedNodes.set(neighbor, new Node(neighbor.val));
                    deque.pushBack(neighbor);
                }
                clonedNode.neighbors.push(clonedNodes.get(neighbor));
            }
        }

        return clonedNodes.get(node);
    }
}
