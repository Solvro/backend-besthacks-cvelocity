import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'company_profiles'

  async up() {
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
