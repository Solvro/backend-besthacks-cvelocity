import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'cvs'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.text('title').notNullable()
      table.text('phone_number').notNullable()
      table.json('experience').nullable()
      table.json('education').nullable()
      table.text('description').nullable()
      table.text('photo').nullable()
      table.boolean('is_remote').defaultTo(false)
      table.integer('search_range').defaultTo(50)
      table.integer('user_id').unsigned().references('id').inTable('users').onDelete('CASCADE')
      table.timestamp('created_at', { useTz: true }).defaultTo(this.now())
      table.timestamp('updated_at', { useTz: true }).defaultTo(this.now())
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
