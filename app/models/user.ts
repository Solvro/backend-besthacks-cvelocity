import { DateTime } from 'luxon'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { BaseModel, belongsTo, column, hasOne } from '@adonisjs/lucid/orm'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import { DbAccessTokensProvider } from '@adonisjs/auth/access_tokens'
import CompanyProfile from '#models/company_profile'
import type { BelongsTo, HasOne } from '@adonisjs/lucid/types/relations'
import Cv from '#models/offers/cv'
import Swipe from '#models/swipe'

const AuthFinder = withAuthFinder(() => hash.use('scrypt'), {
  uids: ['email'],
  passwordColumnName: 'password',
})

export default class User extends compose(BaseModel, AuthFinder) {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare fullName: string | null

  @column()
  declare email: string

  @column({ serializeAs: null })
  declare password: string

  @column()
  declare isCompany: boolean

  @hasOne(() => CompanyProfile)
  declare companyProfile: HasOne<typeof CompanyProfile>

  @hasOne(() => Cv)
  declare cv: HasOne<typeof Cv>

  @belongsTo(() => Swipe)
  declare swipes: BelongsTo<typeof Swipe>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null

  static accessTokens = DbAccessTokensProvider.forModel(User)
}
