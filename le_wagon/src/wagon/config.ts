import { Color3, Vector3 } from "@babylonjs/core";

export const DEBUG      = true;
export const TRACK_PATH = [
    new Vector3(0, 0, 0),
    new Vector3(0, 0, 4),
    new Vector3(0, 2, 6),
    new Vector3(0, 2, 7),
    new Vector3(1, 2, 8),
    new Vector3(9, 2, 8),
    new Vector3(10, 2, 9),
    new Vector3(10, 2, 13),
    new Vector3(9, 2, 14),
    new Vector3(8, 2, 14),
    new Vector3(-4, -10, 14),
    new Vector3(-5, -10, 15),
    new Vector3(-5, -10, 30),
];
export const WAGON      = {
    WIDTH      : 1,    // Largeur du wagon
    HEIGHT     : 1.2,  // Hauteur du wagon
    DEPTH      : 1.6,  // Profondeur du wagon
    THICKNESS  : 0.05, // Épaisseur des bords
    INITIAL_POS: new Vector3(0, 0, 0),
    SPEED      : 4,
};
export const DOOR       = {
    DOOR_WIDTH     : 2.5,
    DOOR_HEIGHT    : 4.5,
    DOOR_DEPTH     : 4,
    PILLAR_WIDTH   : 1,
    PILLAR_EXCEDENT: .2,
    INITIAL_POS    : new Vector3(-5, -10, 20)
};
export const LEVER      = {
    INITIAL_POS    : new Vector3(8, 2, 11),
    // Base circulaire
    BASE_RADIUS    : .6,
    BASE_WIDTH     : .4,
    // Manche
    HANDLE_RADIUS  : .2,
    HANDLE_LENGTH  : 1.6,
    // Poignet
    GRIP_RADIUS    : .25,
    GRIP_LENGTH    : .6,
    // LED
    LED_RADIUS     : .1,
    LED_LIGHT_ON   : new Color3(0, 1, .2),
    LED_LIGHT_OFF  : new Color3(1, .2, 0),
    // Zone de collision
    ZONE_RADIUS    : 4,
    ZONE_SEGMENTS  : 16,
};
export const RAILS      = {
    GAUGE          : .4, // Espace entre les rails en métal
    SLEEPER_SPACING: .5, // Espace entre les traverses
};
export const PLAYER     = {
    // Morphologie
    DIAMETER    : .8,  // Largeur du personnage
    HEIGHT      : 2.1, // Hauteur du personnge
    NOSE_POS    : .65, // Position du nez, en ratio
    // Position initiale
    INITIAL_POS : new Vector3(10, 0, -4),
    // Caméra
    CAM_DISTANCE: 4,   // Distance de la caméra derrière le personnage
    CAM_HEIGHT  : 2.3, // Hauteur de la caméra par rapport aux pieds du personnage
};
export const CONTROLS   = {
    // Clavier
    MOVE_SPEED       : 5,
    // Souris
    MOUSE_SENSITIVITY: 0.002, // Radians par pixel
    PITCH_MIN        : -Math.PI/8,   // Hauteur max, en radians
    PITCH_MAX        : Math.PI/2,    // Hauteur min, en radians
};
