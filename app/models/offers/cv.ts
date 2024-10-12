import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import Tag from '#models/offers/tag'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Skill from '#models/offers/skill'
import User from '#models/user'

export default class Cv extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare phoneNumber: string

  @hasMany(() => Tag)
  declare tags: HasMany<typeof Tag>

  @hasMany(() => Skill)
  declare skills: HasMany<typeof Skill>

  @column()
  declare experience: Array<{
    company: string
    position: string
    duration: string
  }>

  @column()
  declare education: Array<{
    institution: string
    degree: string
    year: string
  }>

  @column()
  declare description: string

  //TODO: photo

  @column()
  declare isRemote: boolean

  @column()
  declare searchRange: number

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
