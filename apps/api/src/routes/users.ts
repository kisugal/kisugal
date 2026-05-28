import { Elysia, t } from 'elysia';
import { db } from '../database/database';
import { user } from '../database/schema/auth-schema';
import { eq } from 'drizzle-orm';
import { auth } from '@api/auth/auth';

const UserSchema = t.Object({
  id: t.String(),       // user 表的 id 是 text 类型
  name: t.String(),
  email: t.String({ format: 'email' }),
});

const ErrorSchema = t.Object({
  message: t.String(),
});

const usersRoute = new Elysia({ prefix: '/users' })
  .get(
    '/:id',
    async ({ params, status }) => {
      // 使用 db.select() 安全查询（因为 db 实例没有挂载 schema）
      // const rows = await db
      //   .select({
      //     id: user.id,
      //     name: user.name,
      //     email: user.email,
      //   })
      //   .from(user)
      //   .where(eq(user.id, params.id))
      //   .limit(1);

      const rows = await auth

      const foundUser = rows[0];

      if (!foundUser) {
        return status(404, { message: 'User not found' });
      }

      return foundUser;
    },
    {
      response: {
        200: UserSchema,
        404: ErrorSchema,
      },
      params: t.Object({
        id: t.String(), // 与 user.id 的 text 类型匹配
      }),
    }
  );

export default usersRoute;