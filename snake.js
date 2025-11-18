

class Snake {
  constructor(x, y, scene) {
    this.x = x;
    this.y = y;
    this.body = [];
    this.roadArr = [];
    this.scene = scene;
    this.draw();

    for (let i = 0; i < 3; i++) {
      this.grow();
    }
  }

  draw() {
    this.body.push(
      this.scene.physics.add.image(this.x, this.y, 'rect')
    );
    this.body[0].body.allowGravity = false;
    this.body[0].body.immovable = true;

    let road = new CircularQueue(32);
    for(let i = 0; i < 32; i++){
      road.enqueue([this.x + i, this.y]);
    }
    this.roadArr.push(road);

    // Set the depth
    this.body[0].setDepth(0);
  }

  grow() {
    const tail = this.body.at(-1);
    this.body.push(
      this.scene.add.image(tail.x, tail.y, 'rect')
    );
    let road = new CircularQueue(32);
    for(let i = 0; i < 32; i++){
      road.enqueue([tail.x, tail.y]);
    }
    this.roadArr.push(road);

    // set depth of all parts
    let n = this.body.length;
    for(let i = 0; i < n; i++){
      this.body[i].setDepth(n - i);
    }
  }

  move(velocity) {
    this.x += velocity.x;
    this.y += velocity.y;
    this.body[0].x = this.x;
    this.body[0].y = this.y;

    for(let i = 1; i < this.roadArr.length; i++){
      const road = this.roadArr[i];
      const frontItem = road.dequeue();
      road.enqueue([this.body[i - 1].x, this.body[i - 1].y]);
      this.body[i].x = frontItem[0];
      this.body[i].y = frontItem[1];
    }
 
     
  }

}