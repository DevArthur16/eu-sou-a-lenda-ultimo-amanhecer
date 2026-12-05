import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createGame, step, EMPTY_INPUT, craft, chooseRuth, useFood, useMedicine,
  isNight, nearestInteraction, type GameState,
} from '../src/game/model';
import { LOOT, DOOR, RUTH, findPath, distance, lineClear, nearHome, type Point } from '../src/game/world';

/**
 * End-to-end simulation with player inputs only: no teleports, clock changes,
 * inventory injection, enemy deletion or invulnerability. The route is a
 * reproducible player strategy, not a solver with knowledge of hidden drops.
 */
test('campanha sobrevivência: explorar, pesquisar, atravessar duas noites e escutar Ruth', () => {
  const s = createGame('survival', 1976);
  let frames = 0;
  let minimumHealth = 100;
  const journey: { at: string; day: number; hour: number; health: number; wood: number; kills: number }[] = [];
  const snapshot = (at: string) => journey.push({ at, day: s.day, hour: Number(s.hour.toFixed(2)), health: Math.round(s.player.health), wood: s.inventory.wood, kills: s.kills });
  const assertAlive = () => assert.equal(s.ending, null,
    `Campanha terminou antes da escolha. ${JSON.stringify({ frames, at: journey.at(-1), state: { day: s.day, hour: s.hour, health: s.player.health, resources: s.inventory, kills: s.kills } })}`);

  function maintain(): void {
    if (s.player.health < 62 && s.inventory.medicine) useMedicine(s);
    if (s.player.hunger < 45 && s.inventory.food) useFood(s);
    if (!nearHome(s.player)) return;
    if (s.barricade < 75 && s.inventory.wood >= 3) craft(s, 'repair');
    if (isNight(s) && s.garlic < 22 && s.inventory.garlic) craft(s, 'garlic');
    if (isNight(s) && s.generator < 25 && s.inventory.fuel) craft(s, 'fuel');
  }

  function inputFrame(towards?: Point, interact = false): void {
    assertAlive();
    maintain();
    const target = s.enemies
      .filter(e => distance(e, s.player) < 90 && lineClear(s.player, e))
      .sort((a, b) => distance(a, s.player) - distance(b, s.player))[0];
    const dx = towards ? towards.x - s.player.x : 0;
    const dy = towards ? towards.y - s.player.y : 0;
    const d = Math.hypot(dx, dy);
    // Walk while swinging toward the closest threat; a human can reproduce this
    // using WASD and mouse aim. No movement exceeds normal walking speed.
    step(s, {
      ...EMPTY_INPUT,
      mx: d > 3 ? dx / d : 0,
      my: d > 3 ? dy / d : 0,
      aim: target ? Math.atan2(target.y - s.player.y, target.x - s.player.x) : Math.atan2(dy, dx),
      attack: !!target && distance(target, s.player) < 78,
      interact,
    }, .05);
    frames++;
    minimumHealth = Math.min(minimumHealth, s.player.health);
    // These are dispatched UI notifications, not changes to the simulation.
    s.events.length = 0;
    assert.ok(frames < 20000, 'limite de simulação excedido; possível rota presa');
    assertAlive();
  }

  function travel(to: Point, tolerance = 35): void {
    let path = findPath(s.player, to);
    let progressFrames = 0;
    while (distance(s.player, to) > tolerance) {
      while (path.length && distance(s.player, path[0]) < 10) path.shift();
      const waypoint = path[0] ?? to;
      const before = { x: s.player.x, y: s.player.y };
      inputFrame(waypoint);
      if (distance(before, s.player) < .25) progressFrames++; else progressFrames = 0;
      assert.ok(progressFrames < 60, `trajeto preso para ${JSON.stringify(to)} em ${JSON.stringify({ x: s.player.x, y: s.player.y, waypoint })}`);
      if (progressFrames === 20) path = findPath(s.player, to);
    }
  }

  function scavenge(id: string): void {
    const loot = LOOT.find(l => l.id === id)!;
    travel(loot, 45);
    assert.equal(nearestInteraction(s)?.item?.id, id, `recurso errado em ${id}`);
    inputFrame(undefined, true);
    for (let i = 0; i < 18 && !s.lootTaken.includes(id); i++) inputFrame();
    assert.ok(s.lootTaken.includes(id), `a coleta de ${id} não terminou`);
    snapshot(id);
  }

  // A clockwise expedition: the home street, library, clinic, fuel station,
  // southern laboratory, workshop, garden and back to Neville's house.
  for (const id of [
    'wood-home', 'ammo-h2', 'book-library', 'sample-library',
    'sample-clinic', 'med-clinic', 'fuel-gas', 'ammo-gas', 'food-market',
    'sample-lab', 'wood-garage', 'garlic-garden', 'wood-south',
  ]) scavenge(id);

  const refuge = { x: DOOR.x, y: 835 };
  travel(refuge, 15);
  assert.ok(nearHome(s.player));
  assert.equal(craft(s, 'upgrade'), true);
  assert.equal(craft(s, 'repair'), true);
  assert.equal(craft(s, 'garlic'), true);
  assert.equal(craft(s, 'fuel'), true);
  for (let i = 0; i < 3; i++) assert.equal(craft(s, 'research'), true);
  assert.equal(s.research, 3);
  assert.ok(s.day === 1 && !isNight(s), 'a expedição precisa caber no primeiro dia');
  snapshot('abrigo pronto e pesquisa concluída');

  const patrol = [
    { x: 520, y: 960 }, { x: 720, y: 960 },
    { x: 720, y: 1100 }, { x: 520, y: 1100 },
  ];
  for (let night = 1; night <= 2; night++) {
    while (!isNight(s)) inputFrame();
    snapshot(`início noite ${night}`);
    travel(patrol[0], 15);
    let waypoint = 1;
    while (isNight(s)) {
      if (distance(s.player, patrol[waypoint]) < 12) waypoint = (waypoint + 1) % patrol.length;
      inputFrame(patrol[waypoint]);
    }
    assert.equal(s.day, night + 1);
    snapshot(`amanhecer ${s.day}`);
    travel(refuge, 15);
  }

  assert.equal(s.nightCount, 2);
  assert.equal(s.research, 3);
  assert.ok(s.player.health > 0);
  assert.ok(Object.values(s.inventory).every(n => n >= 0));
  travel(RUTH, 55);
  assert.equal(nearestInteraction(s)?.kind, 'ruth');
  step(s, { ...EMPTY_INPUT, interact: true }, .05);
  assert.ok(s.events.some(e => e.type === 'ruth'), 'Ruth precisa ser encontrada no mundo');
  chooseRuth(s, 'listen');
  assert.equal(s.ending, 'understanding');
  snapshot('compreensão');
  console.info('CAMPANHA VERIFICADA', JSON.stringify({ simulatedSeconds: Number((frames * .05).toFixed(1)), minimumHealth: Math.round(minimumHealth), journey, finalInventory: s.inventory, repairs: s.stats.repairs, kills: s.kills }));
});
