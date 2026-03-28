import {test,expect} from "vitest";
import {createDBConnection} from "../app/example"

test("this will throw an error", async () => {
    await createDBConnection()
    expect(1).toBe(1);
})