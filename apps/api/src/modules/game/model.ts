// Model define the data structure and validation for the request and response
import { t, type UnwrapSchema } from 'elysia'

export const GameListModel = {
    
} as const

// Optional, cast all model to TypeScript type
export type GameListModel = {
    [k in keyof typeof GameListModel]: UnwrapSchema<typeof GameListModel[k]>
}