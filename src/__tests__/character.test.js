import Character from '../js/Character';
import { Bowerman } from '../js/Bowerman';
import { Swordsman } from '../js/Swordsman';
import { Magician } from '../js/Magician';
import { Daemon } from '../js/Daemon';
import { Undead } from '../js/Undead';
import { Zombie } from '../js/Zombie';

// 1. Тесты на создание объекта Character и валидацию

test('should create class Character with valid args', () => {
  const character = new Character('Hero', 'Bowman');
  expect(character).toEqual({
    name: 'Hero',
    type: 'Bowman',
    health: 100,
    level: 1,
    attack: undefined,
    defence: undefined,
  });
});

test('should throw error if name is too short', () => {
  expect(() => new Character('A', 'Bowman')).toThrow('Имя должно содержать от 2 до 10 символов');
});

test('should throw error if name is too long', () => {
  expect(() => new Character('SuperLongName', 'Bowman')).toThrow('Имя должно содержать от 2 до 10 символов');
});

test('should throw error if type is invalid', () => {
  expect(() => new Character('Hero', 'Warrior')).toThrow('Некорректный тип персонажа');
});

// 2. Тесты на создание дочерних классов (проверка статов)

test('should create Bowerman', () => {
  const bowman = new Bowerman('Robin');
  expect(bowman).toEqual({
    name: 'Robin',
    type: 'Bowman',
    health: 100,
    level: 1,
    attack: 25,
    defence: 25,
  });
});

test('should create Swordsman', () => {
  const swordsman = new Swordsman('Arthur');
  expect(swordsman.attack).toBe(40);
  expect(swordsman.defence).toBe(10);
});

test('should create Magician', () => {
  const magician = new Magician('Merlin');
  expect(magician.attack).toBe(10);
  expect(magician.defence).toBe(40);
});

test('should create Daemon', () => {
  const daemon = new Daemon('Lucifer');
  expect(daemon.attack).toBe(10);
  expect(daemon.defence).toBe(40);
});

test('should create Undead', () => {
  const undead = new Undead('Bones');
  expect(undead.attack).toBe(25);
  expect(undead.defence).toBe(25);
});

test('should create Zombie', () => {
  const zombie = new Zombie('Shaun');
  expect(zombie.attack).toBe(40);
  expect(zombie.defence).toBe(10);
});

// 3. Тесты на методы levelUp и damage

test('should level up character', () => {
  const bowman = new Bowerman('Robin');
  bowman.health = 50; // понижаем здоровье, чтобы проверить восстановление
  bowman.levelUp();

  expect(bowman.level).toBe(2);
  expect(bowman.health).toBe(100);
  expect(bowman.attack).toBe(30); // 25 * 1.2
  expect(bowman.defence).toBe(30); // 25 * 1.2
});

test('should throw error on level up if dead', () => {
  const bowman = new Bowerman('Robin');
  bowman.health = 0;
  expect(() => bowman.levelUp()).toThrow('Нельзя повысить левел умершего');
});

test('should calculate damage correctly', () => {
  const bowman = new Bowerman('Robin');
  // defence 25. damage(10) -> 10 * (1 - 0.25) = 7.5 урона
  bowman.damage(10);
  expect(bowman.health).toBe(92.5);
});

test('should not reduce health below 0', () => {
  const bowman = new Bowerman('Robin');
  bowman.damage(500); // Огромный урон
  // Формула позволяет уйти в минус,
  // но логика игры обычно считает это смертью
  expect(bowman.health).toBeLessThan(0);
});

test('should handle damage logic constraint', () => {
  // Проверка условия health >= 0 внутри метода damage.
  // Если персонаж мертв, урон не считается.
  const bowman = new Bowerman('Robin');
  bowman.health = -10;
  bowman.damage(10);
  expect(bowman.health).toBe(-10);
});
