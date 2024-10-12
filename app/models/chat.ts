import { DateTime } from 'luxon'
import { BaseModel, column, hasMany, hasOne } from '@adonisjs/lucid/orm'
import Message from '#models/message'
import type { HasMany, HasOne } from '@adonisjs/lucid/types/relations'
import User from '#models/user'
import CompanyProfile from '#models/company_profile'

export default class Chat extends BaseModel {
  @column({ isPrimary: true })
  @hasOne(() => User)
  declare jobSeeker: HasOne<typeof User>

  @hasOne(() => CompanyProfile)
  declare company: HasOne<typeof CompanyProfile>

  @hasMany(() => Message)
  declare messages: HasMany<typeof Message>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
