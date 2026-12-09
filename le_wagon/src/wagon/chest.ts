import { ImportMeshAsync } from "@babylonjs/core";
import { TransformNode, Vector3 } from "@babylonjs/core";
import "@babylonjs/loaders/glTF";
import {scene} from "./base";

const chest = await ImportMeshAsync ("/coffre/source/coffre_minecraft.glb", scene);
console.log(chest)



chest.animationGroups.forEach (group => group.stop());
