/**
 * Official layout of the hotel.
 * Each pair is an inclusive range of room numbers: [from, to].
 * Rooms ending in 13 do not exist on any floor.
 * The first digit of a room number is its floor.
 */
const ROOM_RANGES: ReadonlyArray<readonly [number, number]> = [
  // Floor 1: left wing | right wing (the pool is in between)
  [100, 117], [134, 150],
  // Floor 2
  [200, 216], [235, 250],
  // Floors 3, 4 and 5: left wing, central corridor and right wing
  [300, 350], [400, 450], [500, 550],
  // Floor 6 (the Fiesta Club takes the place of 625-628)
  [600, 602], [614, 624], [629, 637], [648, 650],
  // Floor 7: the Presidential Suite occupies the center
  [717, 722], [729, 734],
]

function expand([from, to]: readonly [number, number]) {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i)
}

export const ROOMS: readonly number[] = ROOM_RANGES.flatMap(expand).filter(
  (room) => room % 100 !== 13
)

const ROOM_SET = new Set(ROOMS)

export function isValidRoom(roomNumber: number) {
  return ROOM_SET.has(roomNumber)
}

export function floorOf(roomNumber: number) {
  return Math.floor(roomNumber / 100)
}
