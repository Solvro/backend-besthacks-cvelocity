import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, manyToMany } from '@adonisjs/lucid/orm'
import Tag from '#models/offers/tag'
import type { BelongsTo, ManyToMany } from '@adonisjs/lucid/types/relations'
import Skill from '#models/offers/skill'
import User from '#models/user'

export default class Offer extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare title: string

  @column()
  declare contact: {
    phoneNumber: string
    email: string
  }

  @column()
  declare experience: Array<{
    position: string
    duration: string
  }>

  @column()
  declare salary: {
    minSalary: number
    maxSalary: number
  }

  @column()
  declare isFullTime: boolean

  @column()
  declare isRemote: boolean

  @column()
  declare coordinates: {
    latitude: string
    longitude: string
  }

  @column()
  declare contractType:
    | 'permanent_contract'
    | 'contract_of_mandate'
    | 'b2b_contract'
    | 'contract_for_specific_task'
    | 'internship'

  @column()
  declare description: string

  @column()
  declare photo: string

  @manyToMany(() => Tag, {
    pivotTable: 'offer_tags',
  })
  declare tags: ManyToMany<typeof Tag>

  @manyToMany(() => Skill, {
    pivotTable: 'offer_skills',
  })
  declare skills: ManyToMany<typeof Skill>

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
