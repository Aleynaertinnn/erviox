module.exports = ({ env }) => ({
  connection: { client: 'postgres', connection: {
    host: env('DATABASE_HOST', 'localhost'), port: env.int('DATABASE_PORT', 5432),
    database: env('DATABASE_NAME','erviox'), user: env('DATABASE_USERNAME','erviox'),
    password: env('DATABASE_PASSWORD')
  }}
})
