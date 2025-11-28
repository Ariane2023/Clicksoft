import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'events'

  public async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table.string('name').notNullable()
      table.dateTime('date').notNullable()
      table.string('location').notNullable()
      table.integer('capacity').notNullable()

      table
        .integer('organizer_id')
        .unsigned()
        .references('id')
        .inTable('organizers')
        .onDelete('CASCADE')

      table.timestamps(true)
    })
  }

  public async down() {
    this.schema.dropTable(this.tableName)
  }
}
