/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(lists: ListNode[]): ListNode {
        if (lists.length === 0) {
            return null;
        } else if (lists.length === 1) {
            return lists[0];
        }

        const heap = new PriorityQueue<[number, ListNode]>((a, b) => a[0] - b[0]);

        for (const node of lists) {
            if (node !== null) {
                heap.enqueue([node.val, node]);
            }
        }

        const head = new ListNode();
        let current = head;

        while (!heap.isEmpty()) {
            const [val, node] = heap.dequeue();
            current.next = new ListNode(val);
            current = current.next;

            if (node.next !== null) {
                heap.enqueue([node.next.val, node.next]);
            }
        }

        return head.next;
    }
}
