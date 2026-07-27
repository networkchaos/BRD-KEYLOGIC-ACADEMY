EEPROM 
electrical erasable programmable read only memory. despite the nameits both readable and writable..
we need to simulate accurately :
    fixed size grid of addreses , each holding aone byte ( 0 -255)
    Erased cells reads as 0xFF (all bits set to one 11111111)
    reading or writing an address outside the chip size should fail loudly. a real device would corrupt or wrap around so our simulation should be strict than the real hardware 

