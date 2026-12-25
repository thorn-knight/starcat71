import { Sprite, TextureAtlas, loader } from "melonjs";

export class Player extends Sprite {
    constructor(x: number, y: number) {
        const atlas = new TextureAtlas(
            loader.getJSON("playerTexture"),
            loader.getImage("playerTexture")
        );

        super(x, y, {
            ...atlas.getAnimationSettings([
                "player1.png",
                "player2.png",
                "player3.png",
                "player4.png"
            ]),
            anchorPoint: { x: 0.5, y: 0.5 },
        });

        // Frame indices correspond to the order passed into getAnimationSettings
        this.addAnimation("default", [1, 0, 3, 2], 250);

        this.setCurrentAnimation("default");
    }
}