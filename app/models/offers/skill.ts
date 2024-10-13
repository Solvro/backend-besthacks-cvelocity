import { DateTime } from 'luxon'
import { BaseModel, column, manyToMany } from '@adonisjs/lucid/orm'
import Cv from '#models/offers/cv'
import type { ManyToMany } from '@adonisjs/lucid/types/relations'
import Offer from '#models/offers/offer'

export default class Skill extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare skill: string

  @manyToMany(() => Cv, {
    pivotTable: 'cv_skills',
  })
  declare cv: ManyToMany<typeof Cv>

  @manyToMany(() => Offer, {
    pivotTable: 'offer_skills',
  })
  declare offer: ManyToMany<typeof Offer>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
