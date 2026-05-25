import { db } from "@api/database/database"
import { games } from "@api/database/schema/game"

export const Game = {
    async List() {
        const gameList = await db.select().from(games)
        return gameList
    }
}