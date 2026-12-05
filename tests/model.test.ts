import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createGame, step, EMPTY_INPUT, craft, chooseRuth, useFood, useMedicine,
  nearestInteraction, isNight, serialize, loadSave,
  type GameState, type Enemy, type Input,
} from '../src/game/model';
import {
  WORLD, HOME, DOOR, DOG, LOOT, blocked, move, lineClear, findPath,
  distance, atHome, type Point,
} from '../src/game/world';

/** Empty streets isolate the system under test; combat tests add explicit actors. */
function quietGame(): GameState {
  const s = createGame('survival', 1976);
  s.enemies = [];
  s.spawnTimer = 999;
  s.events = [];
  return s;
}
function tick(s: GameState, input: Partial<Input> = {}, dt = .01): void {
  step(s, { ...EMPTY_INPUT, ...input }, dt);
}
function waitSeconds(s: GameState, seconds: number, input: Partial<Input> = {}): void {
  const frames = Math.ceil(seconds / .01);
  for (let i = 0; i < frames; i++) tick(s, input, seconds / frames);
}
function enemy(id: number, x: number, y: number, extra: Partial<Enemy> = {}): Enemy {
  return { id, x, y, kind: 'vampire', health: 90, angle: Math.PI,
    stun: 0, hit: 0, attack: 999, path: [], repath: 0, sleeping: false, ...extra };
}
function laboratory(): GameState {
  const s = quietGame();
  s.player.x = 605; s.player.y = 730;
  s.book = true;
  s.inventory.sample = 6; s.inventory.fuel = 3;
  return s;
}
function collectAt(s: GameState, id: string): void {
  const item = LOOT.find(l => l.id === id)!;
  Object.assign(s.player, { x: item.x, y: item.y });
  assert.equal(nearestInteraction(s)?.item?.id, id);
  tick(s, { interact: true });
  waitSeconds(s, .75);
}

test('três ciclos completos contam os dias no amanhecer, não à meia-noite', () => {
  const s = quietGame();
  for (let cycle = 1; cycle <= 3; cycle++) {
    assert.equal(s.day, cycle);
    s.hour = 17.999;
    tick(s, {}, .05);
    assert.equal(isNight(s), true);
    assert.equal(s.nightCount, cycle);
    s.enemies = [];
    s.hour = 23.999;
    tick(s, {}, .05);
    assert.equal(s.day, cycle, 'meia-noite não deve contar outro amanhecer');
    assert.ok(s.hour >= 0 && s.hour < 1);
    s.hour = 5.999;
    tick(s, {}, .05);
    assert.equal(s.day, cycle + 1);
    assert.equal(isNight(s), false);
  }
  assert.equal(s.ending, 'legend');
});

test('pesquisar exige livro e todos os reagentes, sem debitar uma receita incompleta', () => {
  const s = laboratory();
  s.book = false;
  const stock = { ...s.inventory };
  assert.equal(craft(s, 'research'), false);
  assert.deepEqual(s.inventory, stock);
  assert.equal(s.research, 0);
  s.book = true;
  s.inventory.fuel = 0;
  assert.equal(craft(s, 'research'), false);
  assert.equal(s.inventory.sample, 6);
  assert.equal(s.research, 0);
  s.inventory.fuel = 3;
  s.inventory.sample = 1;
  assert.equal(craft(s, 'research'), false);
  assert.equal(s.inventory.fuel, 3);
});

test('três investigações consomem seis amostras e três combustíveis, sem concluir a história', () => {
  const s = laboratory();
  for (let i = 0; i < 3; i++) assert.equal(craft(s, 'research'), true);
  assert.equal(s.research, 3);
  assert.equal(s.inventory.sample, 0);
  assert.equal(s.inventory.fuel, 0);
  assert.equal(s.ending, null, 'pesquisa não substitui a decisão narrativa');
  const hour = s.hour;
  assert.equal(craft(s, 'research'), false);
  assert.equal(s.research, 3);
  assert.equal(s.hour, hour);
});

test('bancada não funciona à distância e não consome recursos', () => {
  const s = laboratory();
  Object.assign(s.player, { x: 1660, y: 500 });
  const stock = { ...s.inventory };
  assert.equal(craft(s, 'research'), false);
  assert.equal(craft(s, 'repair'), false);
  assert.deepEqual(s.inventory, stock);
});

test('pesquisa não acelera o relógio e preserva as transições naturais ao sair da bancada', () => {
  const dusk = laboratory();
  dusk.hour = 17.999;
  assert.equal(craft(dusk, 'research'), true);
  assert.equal(dusk.hour, 17.999);
  tick(dusk, {}, .05);
  assert.equal(isNight(dusk), true);
  assert.equal(dusk.nightCount, 1, 'o cerco deve começar mesmo após usar a bancada');
  assert.ok(dusk.events.some(e => e.type === 'chapter' && /NOITE/.test(e.text ?? '')));

  const dawn = laboratory();
  dawn.hour = 5.999;
  assert.equal(craft(dawn, 'research'), true);
  assert.equal(dawn.hour, 5.999);
  tick(dawn, {}, .05);
  assert.equal(isNight(dawn), false);
  assert.equal(dawn.day, 2, 'a pesquisa não pode apagar um amanhecer');
});

test('pesquisa à meia-noite produz imediatamente um save que pode ser retomado', () => {
  const s = laboratory();
  s.hour = 23.9;
  assert.equal(craft(s, 'research'), true);
  assert.ok(s.hour >= 0 && s.hour < 24, 'relógio sempre permanece em seu domínio');
  const restored = loadSave(serialize(s));
  assert.ok(restored, 'o save emitido pela bancada deve poder ser carregado');
  assert.equal(restored.day, s.day);
  assert.equal(restored.research, 1);
});

test('descansar perto do pôr do sol nunca faz o relógio voltar', () => {
  const s = quietGame();
  s.hour = 17.9;
  s.player.health = 60;
  craft(s, 'rest');
  assert.ok(s.hour >= 17.9);
});

test('compreensão exige a decisão de escutar e a investigação concluída', () => {
  const informed = laboratory();
  informed.day = 3;
  for (let i = 0; i < 3; i++) craft(informed, 'research');
  assert.equal(informed.ending, null);
  chooseRuth(informed, 'listen');
  assert.equal(informed.ending, 'understanding');
  assert.equal(informed.ruthMet, true);

  const uninformed = quietGame();
  uninformed.day = 3;
  uninformed.research = 2;
  chooseRuth(uninformed, 'listen');
  assert.equal(uninformed.ending, 'legend');

  const resistant = laboratory();
  resistant.day = 3; resistant.research = 3;
  chooseRuth(resistant, 'resist');
  assert.equal(resistant.ending, 'legend');
});

test('sobreviver sem escutar Ruth não concede o final de compreensão', () => {
  const s = quietGame();
  s.day = 3; s.hour = 5.999; s.research = 3;
  tick(s, {}, .05);
  assert.equal(s.ending, 'legend');
  const endedAt = { hour: s.hour, x: s.player.x, health: s.player.health };
  tick(s, { mx: 1, attack: true });
  assert.deepEqual({ hour: s.hour, x: s.player.x, health: s.player.health }, endedAt);
});

test('comida e medicamento gastam uma unidade, respeitam limites e recusam uso inútil', () => {
  const s = quietGame();
  const food = s.inventory.food, meds = s.inventory.medicine;
  assert.equal(useFood(s), false);
  assert.equal(useMedicine(s), false);
  assert.equal(s.inventory.food, food);
  assert.equal(s.inventory.medicine, meds);
  s.player.hunger = 20; s.player.health = 80;
  assert.equal(useFood(s), true);
  assert.equal(s.inventory.food, food - 1);
  assert.ok(s.player.hunger > 20 && s.player.hunger <= 100);
  assert.equal(useMedicine(s), true);
  assert.equal(s.inventory.medicine, meds - 1);
  assert.equal(s.player.health, 100);
  s.inventory.food = 0; s.inventory.medicine = 0;
  s.player.hunger = 20; s.player.health = 20;
  assert.equal(useFood(s), false); assert.equal(useMedicine(s), false);
  assert.equal(s.player.hunger, 20); assert.equal(s.player.health, 20);
  assert.ok(Object.values(s.inventory).every(n => n >= 0));
});

test('vasculhar entrega cada recurso uma única vez e preserva isso após salvar', () => {
  const s = quietGame();
  const stock = s.inventory.wood;
  const item = LOOT.find(l => l.id === 'wood-home')!;
  collectAt(s, item.id);
  assert.equal(s.inventory.wood, stock + item.amount);
  assert.equal(s.lootTaken.filter(id => id === item.id).length, 1);
  waitSeconds(s, 1, { interact: true });
  assert.equal(s.inventory.wood, stock + item.amount);
  const loaded = loadSave(serialize(s))!;
  assert.ok(loaded);
  waitSeconds(loaded, 1, { interact: true });
  assert.equal(loaded.inventory.wood, stock + item.amount);
});

test('afastar-se cancela a busca e encontrar o livro desbloqueia pesquisa', () => {
  const s = quietGame();
  const item = LOOT[0];
  Object.assign(s.player, item);
  const before = s.inventory.wood;
  tick(s, { interact: true });
  assert.ok(s.search);
  s.player.x += 200;
  tick(s);
  assert.equal(s.search, null);
  assert.equal(s.inventory.wood, before);
  collectAt(s, 'book-library');
  assert.equal(s.book, true);
  assert.ok(s.lootTaken.includes('book-library'));
});

test('a confiança do cão cresce no máximo uma vez por dia e exige comida', () => {
  const s = quietGame();
  Object.assign(s.player, DOG);
  s.inventory.food = 0;
  tick(s, { interact: true });
  assert.equal(s.dogTrust, 0);
  s.inventory.food = 3;
  tick(s, { interact: true });
  assert.equal(s.dogTrust, 1);
  tick(s, { interact: true });
  assert.equal(s.dogTrust, 1);
  assert.equal(s.inventory.food, 2);
  s.day = 2;
  tick(s, { interact: true });
  assert.equal(s.dogTrust, 2);
  assert.equal(s.inventory.food, 1);
});

test('movimento longo não atravessa paredes, carros ou bordas; a porta é transitável', () => {
  const wall: Point = { x: HOME.x - 30, y: HOME.y + 100 };
  move(wall, 400, 0, 14);
  assert.ok(wall.x + 14 <= HOME.x);
  assert.equal(blocked(wall.x, wall.y, 14), false);
  const doorway: Point = { x: DOOR.x, y: DOOR.y + 40 };
  move(doorway, 0, -200, 14);
  assert.equal(atHome(doorway), true);
  assert.equal(blocked(doorway.x, doorway.y, 14), false);
  const car: Point = { x: 790, y: 1100 };
  move(car, 250, 0, 14);
  assert.ok(car.x < 850, 'o carro na rua precisa impedir a travessia');
  const border: Point = { x: 50, y: 1000 };
  move(border, -3000, 0, 14);
  assert.ok(border.x >= 34 && border.x < WORLD.w);
});

test('A* alcança todos os recursos por rotas livres; a biblioteca exige contorno', () => {
  for (const resource of LOOT) {
    const route = findPath(DOOR, resource);
    assert.ok(route.length, `sem rota para ${resource.id}`);
    assert.ok(distance(route.at(-1)!, resource) < 40, `rota incompleta: ${resource.id}`);
    for (let i = 0; i < route.length; i++) {
      assert.equal(blocked(route[i].x, route[i].y, 16), false, `${resource.id}: ponto dentro de obstáculo`);
      assert.equal(lineClear(i ? route[i - 1] : DOOR, route[i]), true, `${resource.id}: segmento atravessa parede`);
    }
  }
  const from = { x: 1400, y: 320 }, to = { x: 1900, y: 320 };
  assert.equal(lineClear(from, to), false);
  const route = findPath(from, to);
  assert.ok(route.some(p => p.y < 175 || p.y > 465));
  assert.ok(distance(route.at(-1)!, to) < 40);
});

test('estaca acerta a frente, custa fôlego, não consome munição e não atravessa parede', () => {
  const s = quietGame();
  Object.assign(s.player, { x: 1245, y: 1030 }); s.hour = 20;
  s.enemies = [enemy(100, 1295, 1030), enemy(101, 1195, 1030)];
  const ammo = s.inventory.ammo;
  tick(s, { attack: true, aim: 0 });
  assert.ok(s.enemies.find(e => e.id === 100)!.health < 90);
  assert.equal(s.enemies.find(e => e.id === 101)!.health, 90);
  assert.ok(s.player.stamina < 100);
  assert.equal(s.inventory.ammo, ammo);

  const wall = quietGame(); wall.hour = 20;
  Object.assign(wall.player, { x: HOME.x - 30, y: HOME.y + 100 });
  wall.enemies = [enemy(102, HOME.x + 30, HOME.y + 100)];
  tick(wall, { attack: true, aim: 0 });
  assert.equal(wall.enemies[0].health, 90);
});

test('golpes sucessivos eliminam um vampiro e contam a eliminação uma vez', () => {
  const s = quietGame(); s.hour = 20;
  Object.assign(s.player, { x: 1245, y: 1030 });
  s.enemies = [enemy(100, 1295, 1030)];
  waitSeconds(s, 1.3, { attack: true, aim: 0 });
  assert.equal(s.enemies.length, 0);
  assert.equal(s.kills, 1);
  waitSeconds(s, .6, { attack: true, aim: 0 });
  assert.equal(s.kills, 1);
});

test('pistola consome cartucho, atinge o alvo e recusa disparo com inventário vazio', () => {
  const s = quietGame(); s.hour = 20;
  Object.assign(s.player, { x: 1245, y: 1030, weapon: 'pistol' });
  s.inventory.ammo = 1;
  s.enemies = [enemy(100, 1360, 1030)];
  tick(s, { attack: true, aim: 0 });
  waitSeconds(s, .15);
  assert.equal(s.inventory.ammo, 0);
  assert.equal(s.shots, 1);
  assert.ok(s.enemies[0].health < 90 && s.enemies[0].health > 0);
  assert.equal(s.bullets.length, 0);
  waitSeconds(s, .6, { attack: true, aim: 0 });
  assert.equal(s.inventory.ammo, 0);
  assert.equal(s.shots, 1);
});

test('balas são bloqueadas pelas paredes da casa', () => {
  const s = quietGame(); s.hour = 20;
  Object.assign(s.player, { x: HOME.x - 30, y: HOME.y + 100, weapon: 'pistol' });
  s.enemies = [enemy(100, HOME.x + 30, HOME.y + 100)];
  tick(s, { attack: true, aim: 0 });
  waitSeconds(s, .1);
  assert.equal(s.enemies[0].health, 90);
  assert.equal(s.bullets.length, 0);
});

test('modo história reduz dano, e invulnerabilidade impede dano a cada frame', () => {
  const survival = quietGame(), story = quietGame(); story.difficulty = 'story';
  for (const s of [survival, story]) {
    s.hour = 20;
    Object.assign(s.player, { x: 1245, y: 1030 });
    s.enemies = [enemy(100, 1265, 1030, { attack: 0 })];
    tick(s);
  }
  assert.ok(story.player.health > survival.player.health);
  assert.ok(story.player.health < 100);
  const afterHit = survival.player.health;
  survival.enemies[0].attack = 0;
  tick(survival);
  assert.equal(survival.player.health, afterHit);
});

test('save mantém progressão, recursos e escolhas; efeitos transitórios são descartados', () => {
  const s = laboratory();
  craft(s, 'research');
  collectAt(s, 'wood-home');
  s.day = 2; s.hour = 15.25; s.player.health = 73;
  s.dogTrust = 2; s.dogFedDay = 2; s.barricade = 145; s.upgrade = true;
  const restored = loadSave(serialize(s));
  assert.ok(restored);
  assert.equal(restored.day, 2); assert.equal(restored.hour, 15.25);
  assert.equal(restored.player.health, 73); assert.equal(restored.research, 1);
  assert.deepEqual(restored.inventory, s.inventory);
  assert.deepEqual(restored.lootTaken, s.lootTaken);
  assert.deepEqual(restored.diary, s.diary);
  assert.equal(restored.barricade, 145); assert.equal(restored.dogTrust, 2);
  assert.equal(restored.upgrade, true);
  assert.deepEqual(restored.events, []); assert.deepEqual(restored.particles, []);
  assert.deepEqual(restored.bullets, []); assert.equal(restored.search, null);
  assert.doesNotThrow(() => tick(restored));
});

test('save ausente, truncado, incompatível ou com inventário impossível é recusado', () => {
  for (const raw of [null, '', '{', '{}', 'null', '{"version":2}']) assert.equal(loadSave(raw), null);
  const corrupted = [
    (s: any) => { s.inventory.food = -1; },
    (s: any) => { s.inventory.sample = null; },
    (s: any) => { s.day = 0; },
    (s: any) => { s.hour = 24; },
    (s: any) => { s.player.x = WORLD.w + 1; },
    (s: any) => { delete s.player.stamina; },
  ];
  for (const corrupt of corrupted) {
    const state = JSON.parse(serialize(quietGame())); corrupt(state);
    assert.equal(loadSave(JSON.stringify(state)), null);
  }
});

test('save corrompido não injeta valores que travam a simulação ou as interações', () => {
  const corruptions: [string, (s: any) => void][] = [
    ['saúde negativa', s => { s.player.health = -3; }],
    ['saúde acima do limite', s => { s.player.health = 500; }],
    ['arma desconhecida', s => { s.player.weapon = 'laser'; }],
    ['ângulo não numérico', s => { s.player.angle = 'norte'; }],
    ['final desconhecido', s => { s.ending = 'corrupt'; }],
    ['item nulo', s => { s.dropped = [null]; }],
    ['inimigo incompleto', s => { s.enemies = [{ x: 900, y: 1000, health: 50 }]; }],
  ];
  for (const [description, corrupt] of corruptions) {
    const state = JSON.parse(serialize(quietGame())); corrupt(state);
    assert.equal(loadSave(JSON.stringify(state)), null, description);
  }
});
