import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import User from '#models/user'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Offer from '#models/offers/offer'

export default class Swipe extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare isPositive: boolean

  @column()
  declare isFromCompany: boolean

  @belongsTo(() => User)
  declare jobSeeker: BelongsTo<typeof User>

  @belongsTo(() => Offer)
  declare offer: BelongsTo<typeof Offer>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
