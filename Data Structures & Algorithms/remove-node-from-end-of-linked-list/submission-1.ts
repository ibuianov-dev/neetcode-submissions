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
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head: ListNode | null, n: number): ListNode {
        const dummy = new ListNode();
        let end = dummy;
        let current = dummy;
        dummy.next = head;

        while (n >= 0) {
            end = end.next;
            n--;
        }

        while (end) {
            end = end.next;
            current = current.next
        }

        current.next = current.next.next
        return dummy.next
    }
}
