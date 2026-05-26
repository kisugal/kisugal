import { db } from './src/database/database';
import { user } from './src/database/schema/auth-schema';

await db.insert(user).values({
  id: 'test-user-1',
  name: 'Test User',
  email: 'test@example.com',
});

console.log('Test user created');
process.exit(0);
