/**
 * EEPROM 
 * this is the physical memory that stores the data in real life 
 * the immobolise ECU's list of authorised transponders IDs lives in EEPROM like this
 * 
 * real world constansts:
 * memory is fixed (0-255 )this is 1 byte of memory == 8 bits
 * erased cells read as 0xFF which is 11111111 in binary
 * physical eeprom when erased resets to 0xFF
 * reading/writing outside the valide address range will result in an error
 */

export class EEPROM {
    private readonly cells: Uint8Array;
    public readonly size: number;

    constructor(size: number) {
        if (size <= 0 ){
            throw new Error("EEPROM size must be +ve number of bytes");

        }

        this.size = size;
        this.cells = new Uint8Array(size);

        //Real erased EEPROM reads as 0xFF not 0x00 so we need to fill the array with 0xFF
        //chip should start in the erased state not zeroed state
        this.cells.fill(0xFF);


    }
    //Reads a single byte at the give address
    read(address: number): number {
        this.assertValidAddress(address);
        return this.cells[address];
    }

    //Writes a single byte at the given address
    write(address: number, value: number): void {
        this.assertValidAddress(address);
        if (value < 0 || value > 0xFF || !Number.isInteger(value)) {
            throw new Error(
                `Invalid byte value ${value} at address ${address}. Must be an integer between 0 and 255`
            );
        }
        this.cells[address] = value;
    }
        /** Resets a single address back to the erased state (0xFF). */
        erase(address: number): void {
        this.assertValidAddress(address);
        this.cells[address] = 0xff;
    }
      /** Resets the entire chip back to the erased state. Used for "all keys lost" recovery later. */
  eraseAll(): void {
    this.cells.fill(0xff);
  }
 
  /** Returns a copy of the memory contents — useful for the visual "inspector panel" later. */
  dump(): Uint8Array {
    return this.cells.slice();
  }
 
  private assertValidAddress(address: number): void {
    if (!Number.isInteger(address) || address < 0 || address >= this.size) {
      throw new Error(
        `Address ${address} is out of range. Valid range is 0-${this.size - 1}.`
      );
    }
  }











}
