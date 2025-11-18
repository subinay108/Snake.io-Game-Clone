class CircularQueue {
    // capacity: maximum size of the queue
    // size: currently contained items
    // enqueue : insert an item at last
    // dequeue : delete an item from start
    constructor (capacity){
        if(capacity < 0) throw new Error('Queue Capacity can not be negative');
        this.capacity = capacity;
        this.size = 0;
        this.front = 0;
        this.rear = -1;
        this.arr = new Array(this.capacity);
    }

    enqueue(item) {
        if(this.size === this.capacity) throw new Error('Queue is full: can not perform enqueue');
        this.rear = (this.rear + 1) % this.capacity;
        this.arr[this.rear] = item;
        this.size++;
    }

    // deletes an item from the start and return it
    dequeue() {
        if(this.size === 0) throw new Error('Queue is empty: can not perform dequeue');
        const deletedItem = this.arr[this.front];
        this.front = (this.front + 1) % this.capacity;
        this.size--;
        return deletedItem;
    }
    
}