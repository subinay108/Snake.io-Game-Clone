

class Snake {
  constructor(x, y, scene) {
    this.x = x;
    this.y = y;
    this.body = [];
    this.roadArr = [];
    this.scene = scene;
    this.draw();

    for (let i = 0; i < 10; i++) {
      this.grow();
    }
  }

  draw() {
    this.body.push(
      this.scene.add.image(this.x, this.y, 'rect')
    );
    let road = [];
    for(let i = 0; i < 32; i++){
      road.push([this.x + i, this.y]);
    }
    this.roadArr.push(road);
  }

  grow() {
    const tail = this.body.at(-1);
    this.body.push(
      this.scene.add.image(tail.x, tail.y, 'rect')
    );
    let road = [];
    for(let i = 0; i < 32; i++){
      road.push([tail.x, tail.y]);
    }
    this.roadArr.push(road);
  }

  move(velocity) {
    this.x += velocity.x;
    this.y += velocity.y;
    this.body[0].x = this.x;
    this.body[0].y = this.y;

    for(let i = 1; i < this.roadArr.length; i++){
      const road = this.roadArr[i];
      road.push([this.body[i - 1].x, this.body[i - 1].y]);
      this.body[i].x = road[0][0];
      this.body[i].y = road[0][1];
      road.shift();
    }
 
     
  }

}