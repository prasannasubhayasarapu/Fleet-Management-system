#vehicles

##Table
`vehicles`

##columns
|Column   |Type   |Constraints      |
|--------|-------|---------------|
|id      |UUID    |PRIMARY KEY      |
|name    |TEXT     |NOT NULL         |
|email    |TEXT    |NOT NULL         |
|role    |TEXT    |NOT NULL,CHECK IN(customer,driver,owner)|
|created_at  |TIMESTAMPTZ |DEFAULT NOW()
|updated_at  |TIMESTAMPTZ  |DEFAULT NOW()


##Constraints 
-`license_plate`unique
-`owner_id `reference values

##Relationships
-**Belongs to**:`users`(via `owner_id`)
-**Has many**:`trips`(via `vehicle_id` in `trips` table)