import { Elysia, t } from 'elysia';

const UserSchema = t.Object({
  id: t.Number(),
  name: t.String(),
  email: t.String({ format: 'email' }),
});

const ErrorSchema = t.Object({
  message: t.String(),
});

const usersRoute = new Elysia({ prefix: '/users' })
  .get(
    '/:id',
    ({ params, status }) => {
      if (params.id === 1) {
        return {
          id: 1,
          name: 'John Doe',
          email: 'john.doe@example.com',
        };
      }

      // 使用 status 辅助函数直接返回状态码和对应的数据
      return status(404, { message: 'User not found' });
    },
    {
      response: {
        200: UserSchema,
        404: ErrorSchema,
      },
      params: t.Object({
        id: t.Numeric(),
      }),
    }
  );

export default usersRoute;