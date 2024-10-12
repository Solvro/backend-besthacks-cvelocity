import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, hasMany } from '@adonisjs/lucid/orm'
import Tag from '#models/offers/tag'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Skill from '#models/offers/skill'
import CompanyProfile from '#models/company_profile'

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
    latitude: number
    longitude: number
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

  //TODO: photo

  @hasMany(() => Tag)
  declare tags: HasMany<typeof Tag>

  @hasMany(() => Skill)
  declare skills: HasMany<typeof Skill>

  @belongsTo(() => CompanyProfile)
  declare user: BelongsTo<typeof CompanyProfile>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}
