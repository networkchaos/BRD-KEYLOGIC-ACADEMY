import { describe, it, expect } from "vitest";
import { EEPROM } from "./EEPROM.js"; // NodeNext ESM requires the .js extension even for .ts files

describe("EEPROM", () => {
  it("starts fully erased (all cells read as 0xFF)", () => {
    const chip = new EEPROM(16);
    for (let address = 0; address < 16; address++) {
      expect(chip.read(address)).toBe(0xff);
    }
  });

  it("writes and reads back a value correctly", () => {
    const chip = new EEPROM(16);
    chip.write(4, 0x42);
    expect(chip.read(4)).toBe(0x42);
  });

  it("erasing a single address resets it to 0xFF", () => {
    const chip = new EEPROM(16);
    chip.write(2, 0x99);
    chip.erase(2);
    expect(chip.read(2)).toBe(0xff);
  });

  it("eraseAll resets every cell", () => {
    const chip = new EEPROM(4);
    chip.write(0, 1);
    chip.write(1, 2);
    chip.write(2, 3);
    chip.eraseAll();
    expect(chip.dump()).toEqual(new Uint8Array([0xff, 0xff, 0xff, 0xff]));
  });

  it("throws when reading an out-of-range address", () => {
    const chip = new EEPROM(8);
    expect(() => chip.read(8)).toThrow(/out of range/);
    expect(() => chip.read(-1)).toThrow(/out of range/);
  });

  it("throws when writing an invalid byte value", () => {
    const chip = new EEPROM(8);
    expect(() => chip.write(0, 256)).toThrow(/Invalid byte value/);
    expect(() => chip.write(0, -1)).toThrow(/Invalid byte value/);
    expect(() => chip.write(0, 1.5)).toThrow(/Invalid byte value/);
  });

  it("dump() returns a copy, not a live reference (protects internal state)", () => {
    const chip = new EEPROM(4);
    const snapshot = chip.dump();
    snapshot[0] = 0x00; // mutate the copy
    expect(chip.read(0)).toBe(0xff); // original chip is untouched
  });
});