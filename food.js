class Food {
    constructor(scene) {
        this.scene = scene;
        this.foods = this.scene.physics.add.staticGroup();
    }

    spawn() {
        const x = Phaser.Math.Between(32, 668);
        const y = Phaser.Math.Between(32, 568);
        this.foods.create(x, y, 'food');
    }
}