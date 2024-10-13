import { DateTime } from 'luxon'
import { BaseModel, column, manyToMany } from '@adonisjs/lucid/orm'
import Cv from '#models/offers/cv'
import type { ManyToMany } from '@adonisjs/lucid/types/relations'
import Offer from '#models/offers/offer'

export default class Tag extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare tag: string

  @manyToMany(() => Cv, {
    pivotTable: 'cv_tags',
  })
  declare cv: ManyToMany<typeof Cv>

  @manyToMany(() => Offer, {
    pivotTable: 'offer_tags',
  })
  declare offer: ManyToMany<typeof Offer>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
