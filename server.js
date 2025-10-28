import dotenv from 'dotenv';
dotenv.config();

/**
 * Ensure that environment variables are loaded before importing app.js. 
 * Because dynamic imports happen at runtime, it ensures that dotenv.config()
 * is called before any modules that might depend on those environment variables
 * are loaded.
 */
const { default: app } = await import('./src/app.js');

const port = 8081;

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
