import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'offers'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').primary()
      table.text('title').notNullable()
      table.json('contact').notNullable()
      table.json('experience').nullable()
      table.json('salary').nullable()
      table.boolean('is_full_time').defaultTo(false)
      table.boolean('is_remote').defaultTo(false)
      table.json('coordinates').nullable()
      table
        .enu('contract_type', [
          'permanent_contract',
          'contract_of_mandate',
          'b2b_contract',
          'contract_for_specific_task',
          'internship',
        ])
        .notNullable()
      table.text('description').nullable()
      table.text('photo').nullable()
      table
        .integer('company_profile_id')
        .unsigned()
        .references('id')
        .inTable('company_profiles')
        .onDelete('CASCADE')
      table.timestamp('created_at', { useTz: true }).defaultTo(this.now())
      table.timestamp('updated_at', { useTz: true }).defaultTo(this.now())
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
