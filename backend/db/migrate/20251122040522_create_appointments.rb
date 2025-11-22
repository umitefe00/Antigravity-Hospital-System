class CreateAppointments < ActiveRecord::Migration[8.0]
  def change
    create_table :appointments do |t|
      t.references :doctor, null: false, foreign_key: true
      t.string :patient_name
      t.datetime :date

      t.timestamps
    end
  end
end
