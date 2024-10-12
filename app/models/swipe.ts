import { DateTime } from 'luxon'
import { BaseModel, column, hasOne } from '@adonisjs/lucid/orm'
import User from '#models/user'
import type { HasOne } from '@adonisjs/lucid/types/relations'

export default class Swipe extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare isPositive: boolean

  @column()
  declare isFromCompany: boolean

  @hasOne(() => User)
  declare jobSeeker: HasOne<typeof User>

  @hasOne(() => User)
  declare company: HasOne<typeof User>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
