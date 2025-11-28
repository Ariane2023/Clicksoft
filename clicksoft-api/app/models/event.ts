import { BaseModel, column, hasMany, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import Organizer from './organizer.js'
import Enrollment from './enrollment.js'

export default class Event extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare date: Date

  @column()
  declare location: string

  @column()
  declare capacity: number

  @column()
  declare organizerId: number

  @belongsTo(() => Organizer)
  declare organizer: BelongsTo<typeof Organizer>

  @hasMany(() => Enrollment)
  declare enrollments: HasMany<typeof Enrollment>
}
