import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import Message from '#models/message'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import User from '#models/user'
import CompanyProfile from '#models/company_profile'

export default class Chat extends BaseModel {
  @column({ isPrimary: true })
  @belongsTo(() => User)
  declare jobSeeker: BelongsTo<typeof User>

  @belongsTo(() => CompanyProfile)
  declare company: BelongsTo<typeof CompanyProfile>

  @hasMany(() => Message)
  declare messages: HasMany<typeof Message>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
