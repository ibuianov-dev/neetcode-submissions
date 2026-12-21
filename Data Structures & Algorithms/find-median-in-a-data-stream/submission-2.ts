class MedianFinder {
    smallValuesHeap: MaxPriorityQueue<number>;
    largeValuesHeap: MinPriorityQueue<number>;

    constructor() {
        this.smallValuesHeap = new MaxPriorityQueue<number>();
        this.largeValuesHeap = new MinPriorityQueue<number>();
    }

    /**
     *
     * @param {number} num
     * @return {void}
     */
    addNum(num: number): void {
        this.smallValuesHeap.enqueue(num);
        this.largeValuesHeap.enqueue(this.smallValuesHeap.dequeue());

        if (this.smallValuesHeap.size() < this.largeValuesHeap.size()) {
            this.smallValuesHeap.enqueue(this.largeValuesHeap.dequeue());
        }
    }

    /**
     * @return {number}
     */
    findMedian(): number {
        if (this.smallValuesHeap.size() === this.largeValuesHeap.size()) {
            return (this.smallValuesHeap.front() + this.largeValuesHeap.front()) / 2;
        } else {
            return this.smallValuesHeap.front();
        }
    }
}
