// the assets the game loads, by name: `loader.preload()` in index.ts loads
// them all. Paths are relative, so the build works from any folder.
const DataManifest = [
	// a bitmap font: its image and its glyphs
	{ name: "PressStart2P", type: "image", src: "data/fnt/PressStart2P.png" },
	{ name: "PressStart2P", type: "binary", src: "data/fnt/PressStart2P.fnt" },

	// player texture
	{ name: "playerTexture", type: "json", src: "data/img/player/playerTexture.json"},
	{ name: "playerTexture", type: "image", src: "data/img/player/playerTexture.png"}
];

export default DataManifest;
