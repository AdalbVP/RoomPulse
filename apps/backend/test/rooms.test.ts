import { describe, expect, it } from "vitest"
import { floorOf, isValidRoom, ROOMS } from "../src/domain/rooms"

describe("hotel rooms", () => {
  it("has the 254 rooms of the hotel, with no duplicates", () => {
    expect(ROOMS).toHaveLength(254)
    expect(new Set(ROOMS).size).toBe(254)
  })

  it("has the expected number of rooms per floor", () => {
    const perFloor = (floor: number) => ROOMS.filter((room) => floorOf(room) === floor).length

    expect([1, 2, 3, 4, 5, 6, 7].map(perFloor)).toEqual([34, 32, 50, 50, 50, 26, 12])
  })

  it("has no room ending in 13", () => {
    expect(ROOMS.filter((room) => room % 100 === 13)).toEqual([])
  })

  it.each([100, 117, 134, 150, 216, 235, 350, 602, 614, 650, 717, 734])(
    "%i exists",
    (room) => expect(isValidRoom(room)).toBe(true)
  )

  it.each([0, 99, 113, 118, 133, 213, 313, 603, 625, 647, 700, 716, 723, 735, 751, 800])(
    "%i does not exist",
    (room) => expect(isValidRoom(room)).toBe(false)
  )

  it("tells the floor from the room number", () => {
    expect(floorOf(100)).toBe(1)
    expect(floorOf(250)).toBe(2)
    expect(floorOf(734)).toBe(7)
  })
})
