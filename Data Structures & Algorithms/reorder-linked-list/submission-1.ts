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
     * @return {void}
     */
    reorderList(head: ListNode | null): void {
        if (!head || !head.next) return;

        let slow: ListNode | null = head;
        let fast: ListNode | null = head;

        while (fast && fast.next) {
            slow = slow.next;
            fast = fast.next.next;
        }

        let current = slow.next;
        slow.next = null;
        let previous: ListNode | null = null;

        while (current) {
            const nextNode = current.next;
            current.next = previous;
            previous = current;
            current = nextNode;
        }

        let first: ListNode | null = head;
        let second: ListNode | null = previous;

        while (second) {
            const temp1 = first.next;
            const temp2 = second.next;

            first.next = second;
            second.next = temp1;

            first = temp1;
            second = temp2;
        }
    }
}
