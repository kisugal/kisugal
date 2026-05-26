import { Elysia } from 'elysia'
import { openapi, fromTypes } from '@elysiajs/openapi'
import { swagger } from '@elysiajs/swagger'   // ✅ 新增
import { cors } from '@elysiajs/cors'

import { otel } from '@api/modules'
import usersRoute from './routes/users'

export const app = new Elysia()
    .use(
        openapi({
            references: fromTypes(
                process.env.NODE_ENV === 'production'
                    ? 'dist/src/index.d.ts'
                    : 'src/index.ts'
            )
        })
    )
    .use(swagger())   // ✅ 新增 Swagger UI
    .use(otel)
    .use(
        cors({
            origin: 'http://localhost:3000'
        })
    )
    .use(usersRoute)
    .get('/', () => 'Hello Elysia')
    .listen(Bun.env.PORT ?? 3001)

process.on('beforeExit', app.stop)

export type app = typeof app

console.log(
    `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
)