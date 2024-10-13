import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, computed, manyToMany } from '@adonisjs/lucid/orm'
import Tag from '#models/offers/tag'
import type { BelongsTo, ManyToMany } from '@adonisjs/lucid/types/relations'
import Skill from '#models/offers/skill'
import User from '#models/user'

export default class Cv extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare title: string

  @column()
  declare phoneNumber: string

  @manyToMany(() => Tag, {
    pivotTable: 'cv_tags',
  })
  declare tags: ManyToMany<typeof Tag>

  @manyToMany(() => Skill, {
    pivotTable: 'cv_skills',
  })
  declare skills: ManyToMany<typeof Skill>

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

  @column()
  declare photo: string

  @column()
  declare isRemote: boolean

  @column()
  declare searchRange: number

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @computed()
  get fullName(): string {
    return this.user?.fullName ? this.user.fullName : ''
  }

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
