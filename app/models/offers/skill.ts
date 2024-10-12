import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import Cv from '#models/offers/cv'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Offer from '#models/offers/offer'

export default class Skill extends BaseModel {
  @column({ isPrimary: true })
  declare skill: string

  @belongsTo(() => Cv)
  declare cv: BelongsTo<typeof Cv>

  @belongsTo(() => Offer)
  declare offer: BelongsTo<typeof Offer>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
