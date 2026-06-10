process.env.VERCEL = '1';
process.env.NODE_ENV = 'production';
import app from './api/index.ts';
console.log(app._router.stack.map(l => l.route?.path).filter(Boolean));
