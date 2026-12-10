// =============================================================================
// Lights Out: tuning
//
// Every number that shapes how the game plays lives here. Change a value, save,
// and reload the page; nothing else needs editing.
//
// Units used throughout:
//   tiles   = one floor square (the map is CONFIG.mapSize tiles across)
//   seconds = real time
//   0..1    = a fraction or probability (0.3 means 30%)
//
// This file is loaded by index.html before the game script, which reads CONFIG.
// =============================================================================

const CONFIG = {
  // ---------------------------------------------------------------------------
  // Player
  // ---------------------------------------------------------------------------
  moveSpeed: 2.2,         // tiles/second when walking or strafing
  turnSpeed: 2.4,         // radians/second when turning (3.14 = a half turn)

  // ---------------------------------------------------------------------------
  // Flashlight: it starts at lightRange and dims over time down to minLightRange
  // ---------------------------------------------------------------------------
  lightRange: 4.5,        // tiles the beam reaches at the start of a run
  minLightRange: 2.0,     // tiles; the beam never gets shorter than this
  shrinkEvery: 5,         // seconds per 0.1 tile of range lost

  // ---------------------------------------------------------------------------
  // The thing
  // ---------------------------------------------------------------------------
  thingSpeed: 1.3,        // tiles/second while you aren't seeing it (~60% of yours)
  creepSpeed: 0.3,        // tiles/second while it's in your light: easy to outrun, never stops
  catchDistance: 0.45,    // tiles; closer than this and it has you
  hearingRange: 16,       // tiles; its footsteps fade to silence at this distance
  spawnMinSteps: 18,      // it starts at least this many walking steps from you...
  spawnMaxSteps: 30,      // ...and at most this many

  // ---------------------------------------------------------------------------
  // Map generation: a fresh random map every run
  // ---------------------------------------------------------------------------
  mapSize: 48,            // tiles per side, including the solid outer wall
  wallRuns: 60,           // straight wall segments scattered over the map
  wallRunMin: 3,          // shortest wall segment, in tiles
  wallRunMax: 10,         // longest wall segment, in tiles
  thickWallChance: 0.3,   // 0..1 chance a segment is 2 tiles thick instead of 1
  pillars: 30,            // 2x2 solid blocks scattered over the map
  minOpenFraction: 0.45,  // 0..1; maps with less walkable floor than this are thrown away
  doorMinSteps: 50,       // the exit is at least this many walking steps from the start
  borderDoorChance: 0.5,  // 0..1 chance the exit is in the outer wall instead of an inner one

  // ---------------------------------------------------------------------------
  // Exit hints
  //
  // The draft: every so often a gust of wind blows from the exit. It comes
  // from the exit's direction, is louder the closer you are, and is muffled
  // when walls are in the way. It tells you which way, not which route.
  // ---------------------------------------------------------------------------
  draftFirst: 10,         // seconds into a run for the first gust, so players learn the sound early
  draftEvery: 45,         // seconds between gusts after that, on average
  draftJitter: 0.15,      // 0..1; each gap is randomly up to this much shorter or longer (0.15 = 38-52s)
  draftLength: 4,         // seconds each gust lasts
  draftRange: 40,         // tiles; beyond this the gust is at its quietest (never fully silent)

  // The glow: a thin line of light leaks from under the exit door. You can
  // see it in the dark from further away than your flashlight reaches.
  doorGlowRange: 14,      // tiles from which the light under the door is visible

  // ---------------------------------------------------------------------------
  // Jumpscare
  // ---------------------------------------------------------------------------
  scareTime: 1.5,         // seconds the face is in yours, screeching
  staticTime: 1.8,        // seconds it then takes to dissolve into static and silence

  // ---------------------------------------------------------------------------
  // Screens and switches
  // ---------------------------------------------------------------------------
  titleTime: 2,           // seconds the title shows before play starts
  flashEnabled: false,    // unfinished feature: Space = one camera flash per run
};