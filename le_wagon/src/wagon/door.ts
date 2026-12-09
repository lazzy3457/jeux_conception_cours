import { Animation } from "@babylonjs/core/Animations/animation";
import { MeshBuilder, TransformNode } from "@babylonjs/core";
import { DOOR } from "./config.ts";
import { scene } from "./base.ts";
import { StandardMaterial, Color3 } from "@babylonjs/core";

// Configurations
const { DOOR_WIDTH, DOOR_HEIGHT, DOOR_DEPTH, PILLAR_WIDTH, PILLAR_EXCEDENT, INITIAL_POS } = DOOR;


// Groupe
const Door_build = MeshBuilder.CreateBox("door.ground", { width:DOOR_WIDTH, height:DOOR_HEIGHT, depth:DOOR_DEPTH }, scene);
Door_build.position.y += DOOR_HEIGHT / 2;

const Piliar_build_left = MeshBuilder.CreateBox("door.ground", { width:PILLAR_WIDTH, height:DOOR_HEIGHT, depth:DOOR_DEPTH + PILLAR_EXCEDENT}, scene);
Piliar_build_left.position.x += DOOR_WIDTH / 2
Piliar_build_left.position.y += DOOR_HEIGHT / 2;


const Piliar_build_right = MeshBuilder.CreateBox("door.ground", { width:PILLAR_WIDTH, height:DOOR_HEIGHT, depth:DOOR_DEPTH + PILLAR_EXCEDENT}, scene);
Piliar_build_right.position.y += DOOR_HEIGHT / 2;
Piliar_build_right.position.x -= DOOR_WIDTH / 2;

const toit_build = MeshBuilder.CreateBox("door.ground", { width:PILLAR_WIDTH + DOOR_WIDTH, height:PILLAR_WIDTH , depth:DOOR_DEPTH + PILLAR_EXCEDENT}, scene);
toit_build.position.y += DOOR_HEIGHT / 2;
toit_build.position.y += DOOR_HEIGHT - DOOR_DEPTH / 2;

const doorRoot = new TransformNode('door.root', scene);
doorRoot.position = INITIAL_POS;

// color
const M_Door = new StandardMaterial("M_Axis_Y", scene);
M_Door.diffuseColor = new Color3(0, 1, 0);

// application couleur
Door_build.material = M_Door ;

// animation door
const frameRate = 40;
const Door_translate_animation = new Animation("Door_translate_animation", "position.y", frameRate, Animation.ANIMATIONTYPE_FLOAT, Animation.ANIMATIONLOOPMODE_CYCLE);

const Door_Open = DOOR_HEIGHT * 1.5;
const Door_Closed = Door_Open - DOOR_HEIGHT;

const keyFrames = [];

keyFrames.push({
  frame: 0,
  value: Door_build.position.y,
});

keyFrames.push({
  frame: frameRate,
  value: Door_Open,
});

keyFrames.push({
  frame: 2 * frameRate,
  value: Door_Closed,
});

Door_translate_animation.setKeys(keyFrames);

// ajouter l'animation a ma porte
Door_build.animations.push(Door_translate_animation);

// lancer l'animation
// scene.beginAnimation(Door_build, 0, frameRate, false);
scene.beginAnimation(Door_build, 10, frameRate * 2, false);