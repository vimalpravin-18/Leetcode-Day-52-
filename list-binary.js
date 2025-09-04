var sortedListToBST = function(head) {
    // helper to find middle node
    function findMiddle(start) {
        let prev = null;
        let slow = start;
        let fast = start;

        while (fast && fast.next) {
            prev = slow;
            slow = slow.next;
            fast = fast.next.next;
        }

        // disconnect left half
        if (prev) prev.next = null;
        return slow;
    }

    // recursive builder
    function build(start) {
        if (!start) return null;
        if (!start.next) return new TreeNode(start.val);

        const mid = findMiddle(start);
        const node = new TreeNode(mid.val);

        node.left = build(start === mid ? null : start);
        node.right = build(mid.next);

        return node;
    }

    return build(head);
};
